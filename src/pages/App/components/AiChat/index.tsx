import 'tdesign-web-components/lib/style/index.css';
import 'tdesign-web-components';
import './index.less';

import { useCallback, useEffect, useRef } from 'react';
import { ChatList, ChatMessage, ChatSender } from '@tdesign-react/chat';

import { useAiChat } from '@/helpers/useAiChat';
import { useTranslation } from 'react-i18next';

interface AiChatProps {
  repoPath: string | null;
  token: string | null;
}

function AiChat({ repoPath, token }: AiChatProps) {
  const { t } = useTranslation();
  const senderRef = useRef<HTMLElement & { pValue: { value: string } }>(null);
  const chatListRef = useRef<HTMLElement & { scrollList: (opt: { to: string }) => void }>(null);

  const { messages, status, send, abort } = useAiChat({ repoPath, token });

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

  const welcomeContent = [
    {
      type: 'text' as const,
      status: 'complete' as const,
      data: t('aiChat.welcome')
    },
    {
      type: 'suggestion' as const,
      status: 'complete' as const,
      data: [
        { title: t('aiChat.suggestion1Title'), prompt: t('aiChat.suggestion1Prompt') },
        { title: t('aiChat.suggestion2Title'), prompt: t('aiChat.suggestion2Prompt') },
        { title: t('aiChat.suggestion3Title'), prompt: t('aiChat.suggestion3Prompt') }
      ]
    }
  ];

  return (
    <div className="ai-chat">
      <div className="ai-chat__list">
        <ChatList ref={chatListRef}>
          <ChatMessage
            id="welcome"
            role="assistant"
            content={welcomeContent}
            status="complete"
            variant="text"
            placement="left"
            actions={['copy']}
            handleActions={{ suggestion: handleSuggestionClick }}
          />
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
        {!repoPath && <p className="ai-chat__no-repo">{t('aiChat.noRepoHint')}</p>}
        <ChatSender
          ref={senderRef}
          loading={loading}
          disabled={!repoPath}
          placeholder={repoPath ? t('aiChat.inputPlaceholder') : t('aiChat.inputPlaceholderNoRepo')}
          onSend={handleSend}
          onStop={handleStop}
        />
      </div>
    </div>
  );
}

export default AiChat;
