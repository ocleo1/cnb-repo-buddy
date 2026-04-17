import 'tdesign-web-components/lib/style/index.css';
import 'tdesign-web-components';
import './index.less';

import { useCallback, useEffect, useRef } from 'react';
import { ChatList, ChatMessage, ChatSender } from '@tdesign-react/chat';

import { useAiChat } from '@/helpers/useAiChat';

const WELCOME_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant' as const,
    content: [
      {
        type: 'text' as const,
        status: 'complete' as const,
        data: '你好！我是 CNB Repo Buddy，可以帮你管理和分析仓库。请问有什么需要帮助的？'
      },
      {
        type: 'suggestion' as const,
        status: 'complete' as const,
        data: [
          {
            title: 'CNB 是什么？',
            prompt: '请介绍一下 CNB 体系'
          },
          {
            title: '如何快速上手？',
            prompt: 'CNB 如何快速开始使用？'
          },
          {
            title: '有哪些特色功能？',
            prompt: 'CNB 提供了哪些特色功能？'
          }
        ]
      }
    ]
  }
];

interface AiChatProps {
  repoPath: string | null;
  token: string | null;
}

function AiChat({ repoPath, token }: AiChatProps) {
  const senderRef = useRef<HTMLElement & { pValue: { value: string } }>(null);
  const chatListRef = useRef<HTMLElement & { scrollList: (opt: { to: string }) => void }>(null);
  const { messages, status, send, abort } = useAiChat({
    repoPath,
    token,
    initialMessages: WELCOME_MESSAGES
  });

  const handleSend = useCallback(
    (e: CustomEvent<{ value: string }>) => {
      const prompt = (e.detail?.value ?? e.detail)?.toString().trim();
      if (!prompt) return;
      void send(prompt);
    },
    [send]
  );

  const handleSuggestionClick = useCallback((data: { content: { prompt: string } }) => {
    if (senderRef.current) {
      senderRef.current.pValue.value = data.content.prompt;
    }
  }, []);

  const handleStop = useCallback(() => {
    abort();
  }, [abort]);

  useEffect(() => {
    chatListRef.current?.scrollList({ to: 'bottom' });
  }, [messages]);

  const loading = status === 'streaming';

  return (
    <div className="ai-chat">
      <div className="ai-chat__list">
        <ChatList ref={chatListRef}>
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              id={msg.id}
              role={msg.role}
              content={msg.content}
              status={msg.status}
              variant={msg.role === 'user' ? 'base' : 'text'}
              placement={msg.role === 'user' ? 'right' : 'left'}
              actions={msg.role === 'assistant' ? ['copy'] : false}
              handleActions={{ suggestion: handleSuggestionClick }}
            />
          ))}
        </ChatList>
      </div>
      <div className="ai-chat__sender">
        {!repoPath && <p className="ai-chat__no-repo">请先选择一个仓库</p>}
        <ChatSender
          ref={senderRef}
          loading={loading}
          disabled={!repoPath}
          placeholder={repoPath ? '输入消息，Enter 发送' : '请先选择仓库'}
          onSend={handleSend}
          onStop={handleStop}
        />
      </div>
    </div>
  );
}

export default AiChat;
