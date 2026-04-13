import type { ChatServiceConfig, AIMessageContent, SSEChunkData, ChatRequestParams } from '@tdesign-react/chat';

import { baseURL, createHeaders } from '@/request';

export function getChatServiceConfig(token: string | null, repoPath?: string | null): ChatServiceConfig {
  const endpoint = repoPath ? `${baseURL}/${repoPath}/-/ai` : '';
  console.log('[chatServiceConfig] factory called, endpoint:', endpoint, 'hasToken:', !!token);

  return {
    endpoint,
    stream: true,
    onRequest: (params: ChatRequestParams): RequestInit => {
      console.log('[chatServiceConfig] onRequest params:', params);
      const init: RequestInit = {
        headers: token ? createHeaders(token) : {},
        body: JSON.stringify({ messages: [{ role: 'user', content: params.prompt }] })
      };
      console.log('[chatServiceConfig] onRequest init:', init);
      return init;
    },
    onStart: (chunk: string) => {
      console.log('[chatServiceConfig] onStart first chunk:', chunk);
    },
    onMessage: (chunk: SSEChunkData): AIMessageContent | null => {
      console.log('[chatServiceConfig] onMessage chunk:', chunk);
      const content = chunk.data?.choices?.[0]?.delta?.content;
      if (!content) return null;
      return { type: 'markdown', data: content };
    },
    onComplete: (isAborted: boolean, params?: ChatRequestParams) => {
      console.log('[chatServiceConfig] onComplete isAborted:', isAborted, 'params:', params);
    },
    onError: (err: Error | Response) => {
      console.error('[chatServiceConfig] onError:', err);
    }
  };
}
