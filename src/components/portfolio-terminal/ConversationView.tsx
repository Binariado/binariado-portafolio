'use client';

import React from 'react';
import { useTranslations } from 'next-intl';
import type { PortfolioUIMessage } from '@/src/lib/ai/types';

interface ConversationViewProps {
  messages: PortfolioUIMessage[];
  status: 'submitted' | 'streaming' | 'ready' | 'error';
  error: Error | undefined;
  onRetry: () => void;
}

export function ConversationView({
  messages,
  status,
  error,
  onRetry,
}: ConversationViewProps) {
  const t = useTranslations('chat');

  return (
    <div className="flex flex-col gap-6 max-w-3xl font-mono">
      {messages.map((msg) => {
        if (msg.metadata?.isCommandResponse) {
          return (
            <div
              key={msg.id}
              className="flex flex-col gap-1 pl-4 border-l-2 border-[#38BDF8]/50 my-2"
            >
              <div className="text-gray-400 whitespace-pre-wrap leading-relaxed text-[13px]">
                {msg.parts.map((part, i) => {
                  if (part.type === 'text') {
                    return <span key={i}>{part.text}</span>;
                  }
                  return null;
                })}
              </div>
            </div>
          );
        }

        if (msg.role === 'user') {
          return (
            <div
              key={msg.id}
              className="flex flex-col gap-1 text-[13px] my-1"
            >
              <div className="text-[#10B981] flex items-start gap-3">
                <span className="font-bold shrink-0">$</span>
                <span className="text-gray-300 pt-[1px]">
                  {msg.parts.map((part, i) => {
                    if (part.type === 'text') {
                      return <span key={i}>{part.text}</span>;
                    }
                    return null;
                  })}
                </span>
              </div>
            </div>
          );
        }

        const lastTextIndex = msg.parts.findLastIndex(
          (p) => p.type === 'text',
        );
        const isLastAssistant =
          msg.id === messages[messages.length - 1]?.id;

        return (
          <div
            key={msg.id}
            className="flex flex-col gap-1 text-[13px] my-2"
          >
            <div className="text-gray-500 text-[10px] uppercase font-bold tracking-widest flex items-center gap-2 mb-1">
              {error && isLastAssistant ? (
                <span className="text-red-400">SYSTEM ERROR</span>
              ) : (
                'AGENT RESPONSE'
              )}
            </div>
            <div
              className={`whitespace-pre-wrap leading-relaxed ${error && isLastAssistant ? 'text-red-400/90' : 'text-gray-300'}`}
            >
              {error && isLastAssistant ? (
                <div>
                  <div>{t('error')}</div>
                  <button
                    onClick={onRetry}
                    className="mt-2 text-[#38BDF8] hover:underline cursor-pointer text-xs uppercase tracking-wider"
                  >
                    {t('retry')}
                  </button>
                </div>
              ) : (
                msg.parts.map((part, i) => {
                  if (part.type === 'text') {
                    const isLastTextPart =
                      isLastAssistant && i === lastTextIndex;
                    const showCursor =
                      isLastTextPart && status === 'streaming';

                    return (
                      <span key={i}>
                        {part.text}
                        {showCursor && (
                          <span className="inline-block w-2 h-4 bg-[#10B981]/60 ml-1 animate-pulse align-middle" />
                        )}
                      </span>
                    );
                  }
                  return null;
                })
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
