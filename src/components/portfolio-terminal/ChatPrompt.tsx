'use client';

import React, {
  useRef,
  useEffect,
  useState,
  KeyboardEvent,
} from 'react';
import { useTranslations } from 'next-intl';
import { commandSuggestions } from '@/src/lib/chat/command-parser';

interface ChatPromptProps {
  inputValue: string;
  setInputValue: (val: string) => void;
  onSubmit: (text: string) => void;
  status: 'submitted' | 'streaming' | 'ready' | 'error';
  onStop: () => void;
}

export function ChatPrompt({
  inputValue,
  setInputValue,
  onSubmit,
  status,
  onStop,
}: ChatPromptProps) {
  const t = useTranslations('chat');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(0);

  const isBusy = status !== 'ready' && status !== 'error';

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [inputValue]);

  useEffect(() => {
    if (!isBusy && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isBusy]);

  const filteredSuggestions = commandSuggestions.filter(
    (cmd) =>
      cmd.startsWith(inputValue.toLowerCase()) &&
      inputValue.startsWith('/'),
  );

  useEffect(() => {
    if (inputValue.startsWith('/') && filteredSuggestions.length > 0) {
      setShowSuggestions(true);
      setActiveSuggestionIndex(0);
    } else {
      setShowSuggestions(false);
    }
  }, [inputValue, filteredSuggestions.length]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (showSuggestions) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveSuggestionIndex(
          (prev) => (prev + 1) % filteredSuggestions.length,
        );
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveSuggestionIndex(
          (prev) =>
            (prev - 1 + filteredSuggestions.length) %
            filteredSuggestions.length,
        );
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        setInputValue(filteredSuggestions[activeSuggestionIndex]);
        setShowSuggestions(false);
        return;
      }
    }

    if (e.key === 'Escape') {
      setShowSuggestions(false);
      return;
    }

    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!isBusy && inputValue.trim()) {
        onSubmit(inputValue);
        setInputValue('');
        setShowSuggestions(false);
      }
    }
  };

  return (
    <div className="relative flex flex-col p-4 md:px-6 w-full font-mono bg-[#0E1013]">
      {showSuggestions && (
        <div className="absolute bottom-full left-4 md:left-6 mb-2 bg-[#0C0E11] border border-white/10 rounded-sm overflow-hidden max-h-48 overflow-y-auto flex flex-col shadow-lg z-50">
          {filteredSuggestions.map((cmd, idx) => (
            <button
              key={cmd}
              className={`text-left px-3 py-1.5 text-[11px] uppercase tracking-wider transition-colors ${
                idx === activeSuggestionIndex
                  ? 'bg-white/10 text-[#38BDF8] font-bold'
                  : 'text-gray-400 hover:bg-white/5 hover:text-[#38BDF8]'
              }`}
              onClick={() => {
                setInputValue(cmd);
                setShowSuggestions(false);
                textareaRef.current?.focus();
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3 relative w-full">
        <span className="text-[#10B981] font-bold shrink-0">$</span>
        <div className="flex-1 relative flex items-center">
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={isBusy}
            placeholder={isBusy ? '...' : t('placeholder')}
            className="w-full bg-transparent text-gray-300 placeholder:text-gray-600 resize-none outline-none py-1.5 min-h-[24px] overflow-hidden leading-relaxed disabled:opacity-50 text-sm caret-[#10B981]"
            rows={1}
            aria-label="Terminal input"
          />
        </div>
        <div className="flex items-center gap-4 shrink-0">
          {isBusy && (
            <>
              <div className="hidden sm:flex items-center gap-2 opacity-70">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest">
                  Stream
                </span>
                <div className="w-10 h-3 border border-white/20 rounded-full flex items-center px-1">
                  <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                </div>
              </div>
              <button
                onClick={onStop}
                className="px-3 py-1 bg-red-500/10 border border-red-500/30 text-[10px] uppercase font-bold text-red-400 hover:bg-red-500/20 transition-colors"
              >
                Stop
              </button>
            </>
          )}
          {!isBusy && (
            <button
              onClick={() =>
                inputValue.trim() && onSubmit(inputValue)
              }
              className="px-3 py-1 bg-white/5 border border-white/20 text-[10px] uppercase font-bold text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
            >
              Enter
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
