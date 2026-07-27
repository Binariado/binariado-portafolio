'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useLocale } from 'next-intl';
import { useRouter, usePathname } from '@/src/i18n/navigation';
import { TerminalHeader } from './TerminalHeader';
import { ProfileSidebar } from './ProfileSidebar';
import { MobileProfilePanel } from './MobileProfilePanel';
import { InitialOverview } from './InitialOverview';
import { ConversationView } from './ConversationView';
import { ChatPrompt } from './ChatPrompt';
import { Language } from '@/src/lib/i18n/translations';
import { parseCommand } from '@/src/lib/chat/command-parser';
import type { PortfolioUIMessage } from '@/src/lib/ai/types';

export function TerminalShell() {
  const locale = useLocale() as Language;
  const router = useRouter();
  const pathname = usePathname();

  const {
    messages,
    sendMessage,
    regenerate,
    stop,
    setMessages,
    status,
    error,
  } = useChat<PortfolioUIMessage>({
    transport: new DefaultChatTransport<PortfolioUIMessage>({
      api: '/api/chat',
      body: () => ({ language: locale }),
    }),
  });

  const [inputValue, setInputValue] = useState('');
  const [hasStartedChat, setHasStartedChat] = useState(false);
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const agentStatus =
    status === 'submitted'
      ? 'processing'
      : status === 'streaming'
        ? 'generating'
        : status === 'error'
          ? 'error'
          : 'online';

  const setLanguage = (lang: Language) => {
    router.replace(pathname, { locale: lang });
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, agentStatus]);

  const handleCommandExecution = (command: string) => {
    const result = parseCommand(command, locale);
    if (!result) return false;

    if (result.shouldClear) {
      setMessages([]);
      setHasStartedChat(false);
      return true;
    }

    if (result.newLanguage) {
      setLanguage(result.newLanguage);
      return true;
    }

    const commandMsg: PortfolioUIMessage = {
      id: crypto.randomUUID(),
      role: 'user' as const,
      parts: [{ type: 'text' as const, text: command }],
      metadata: { isCommand: true },
    };

    const responseMsg: PortfolioUIMessage = {
      id: crypto.randomUUID(),
      role: 'assistant' as const,
      parts: [{ type: 'text' as const, text: result.content }],
      metadata: { isCommandResponse: true },
    };

    setMessages((prev) => [...prev, commandMsg, responseMsg]);
    setHasStartedChat(true);
    return true;
  };

  const handleSubmit = (text: string) => {
    if (
      !text.trim() ||
      (status !== 'ready' && status !== 'error')
    )
      return;

    const trimmed = text.trim();

    if (trimmed.startsWith('/')) {
      handleCommandExecution(trimmed);
      return;
    }

    setHasStartedChat(true);
    sendMessage({ text: trimmed });
  };

  return (
    <div className="flex flex-col h-[100dvh] bg-[#0A0B0D] text-[#D1D5DB] scanlines overflow-hidden relative selection:bg-[#10B981]/30 selection:text-white">
      <TerminalHeader
        setLanguage={setLanguage}
        agentStatus={agentStatus}
        toggleMobilePanel={() => setMobilePanelOpen(!mobilePanelOpen)}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <div className="hidden md:block w-64 border-r border-white/10 shrink-0 bg-[#0C0E11]">
          <ProfileSidebar onCommandClick={(cmd) => setInputValue(cmd)} />
        </div>

        {mobilePanelOpen && (
          <div className="absolute inset-0 z-40 bg-[#0C0E11] md:hidden">
            <MobileProfilePanel
              onCommandClick={(cmd) => {
                setInputValue(cmd);
                setMobilePanelOpen(false);
              }}
              onClose={() => setMobilePanelOpen(false)}
            />
          </div>
        )}

        <div className="flex flex-col flex-1 min-w-0 h-full relative bg-gradient-to-br from-[#0A0B0D] to-[#121418]">
          <div className="flex-1 overflow-y-auto px-6 md:px-8 pt-8 pb-4 scroll-smooth">
            {!hasStartedChat ? (
              <InitialOverview
                onCommandClick={(cmd) => setInputValue(cmd)}
              />
            ) : (
              <ConversationView
                messages={messages}
                status={status}
                error={error}
                onRetry={() => regenerate()}
              />
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>

          <div className="shrink-0 border-t border-white/10 bg-[#0E1013]">
            <ChatPrompt
              inputValue={inputValue}
              setInputValue={setInputValue}
              onSubmit={handleSubmit}
              status={status}
              onStop={() => stop()}
            />
          </div>
        </div>
      </div>

      <div className="h-6 bg-[#10B981] text-black px-6 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest shrink-0 relative z-20">
        <div className="flex gap-6">
          <span>
            {locale === 'es'
              ? 'Ubicación: Colombia'
              : 'Location: Colombia'}
          </span>
          <span className="hidden sm:inline">
            {locale === 'es'
              ? 'Estado: Disponible'
              : 'Status: Available'}
          </span>
        </div>
        <div className="flex gap-6">
          <span className="hidden sm:inline">Version: 2.0.4-STABLE</span>
          <span>Buffer: 1024KB</span>
        </div>
      </div>
    </div>
  );
}
