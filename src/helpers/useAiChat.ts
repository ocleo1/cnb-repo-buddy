import { useCallback, useRef, useState } from 'react';
import { fetch as tauriFetch } from '@tauri-apps/plugin-http';

import { baseURL, createHeaders } from '@/request';

import type { ChatMessagesData } from '@tdesign-react/chat';
import type { ChatCompletionChunk } from 'openai/resources/chat/completions';

export type AiChatStatus = 'idle' | 'streaming' | 'error';

interface UseAiChatOptions {
  repoPath: string | null;
  token: string | null;
  initialMessages?: ChatMessagesData[];
}

interface UseAiChatReturn {
  messages: ChatMessagesData[];
  status: AiChatStatus;
  send: (prompt: string) => Promise<void>;
  abort: () => void;
}

function parseSseLine(line: string): ChatCompletionChunk | null {
  if (!line.startsWith('data:')) return null;
  const raw = line.slice(5).trim();
  if (!raw || raw === '[DONE]') return null;
  try {
    return JSON.parse(raw) as ChatCompletionChunk;
  } catch {
    return null;
  }
}

function makeId() {
  return `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export function useAiChat({ repoPath, token, initialMessages = [] }: UseAiChatOptions): UseAiChatReturn {
  const [messages, setMessages] = useState<ChatMessagesData[]>(initialMessages);
  const [status, setStatus] = useState<AiChatStatus>('idle');
  const abortRef = useRef<AbortController | null>(null);

  const abort = useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    setStatus('idle');
    setMessages((prev) => {
      if (prev.at(-1)?.status !== 'streaming') return prev;
      return [...prev.slice(0, -1), { ...prev[prev.length - 1], status: 'stop' as const }];
    });
  }, []);

  const send = useCallback(
    async (prompt: string) => {
      if (!repoPath || !token) return;

      const endpoint = `${baseURL}/${repoPath}/-/ai/chat/completions`;
      const userMsg: ChatMessagesData = {
        id: makeId(),
        role: 'user',
        status: 'complete',
        content: [{ type: 'text', data: prompt }]
      };
      const aiMsg: ChatMessagesData = {
        id: makeId(),
        role: 'assistant',
        status: 'streaming',
        content: [{ type: 'markdown', data: '' }]
      };

      setMessages((prev) => [...prev, userMsg, aiMsg]);
      setStatus('streaming');

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const response = await tauriFetch(endpoint, {
          method: 'POST',
          headers: {
            ...createHeaders(token),
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache'
          },
          body: JSON.stringify({
            messages: [{ role: 'user', content: prompt }],
            stream: true
          }),
          signal: controller.signal
        });

        if (!response.ok || !response.body) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += value;
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const data = parseSseLine(line.replace(/\r$/, ''));
            if (!data) continue;

            const chunk = data?.choices?.[0]?.delta?.content;
            if (!chunk) continue;

            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (last?.role !== 'assistant') return prev;
              const prevContent = (last.content?.[0] as { data?: string })?.data ?? '';
              return [
                ...prev.slice(0, -1),
                {
                  ...last,
                  content: [{ type: 'markdown', data: prevContent + chunk }]
                }
              ];
            });
          }
        }

        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.role !== 'assistant') return prev;
          return [...prev.slice(0, -1), { ...last, status: 'complete' as const }];
        });
        setStatus('idle');
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        console.error('[useAiChat] error:', err);
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last?.role !== 'assistant') return prev;
          return [...prev.slice(0, -1), { ...last, status: 'error' as const }];
        });
        setStatus('error');
      } finally {
        abortRef.current = null;
      }
    },
    [repoPath, token]
  );

  return { messages, status, send, abort };
}
