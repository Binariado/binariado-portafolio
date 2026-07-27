'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Language } from '@/src/lib/i18n/translations';
import { Terminal, Menu } from 'lucide-react';

interface TerminalHeaderProps {
  setLanguage: (lang: Language) => void;
  agentStatus: string;
  toggleMobilePanel: () => void;
}

export function TerminalHeader({
  setLanguage,
  agentStatus,
  toggleMobilePanel,
}: TerminalHeaderProps) {
  const locale = useLocale() as Language;
  const t = useTranslations('status');

  const statusColors: Record<string, string> = {
    online: 'text-[#10B981]',
    offline: 'text-red-400',
    processing: 'text-[#38BDF8]',
    retrieving: 'text-[#38BDF8]',
    generating: 'text-[#38BDF8]',
    error: 'text-red-400',
  };

  const currentStatusText =
    t(agentStatus as keyof typeof statusColors) || agentStatus;
  const statusColor = statusColors[agentStatus] || 'text-[#10B981]';

  return (
    <header className="flex items-center justify-between px-6 h-10 border-b border-white/10 shrink-0 bg-[#0E1013] text-[10px] font-mono relative z-10 uppercase tracking-widest">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={toggleMobilePanel}
            className="md:hidden text-gray-500 hover:text-white transition-colors"
            aria-label="Toggle profile menu"
          >
            <Menu size={16} />
          </button>
          <div className="hidden sm:flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40"></div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-gray-500 font-bold">
          <span className="hidden sm:inline">agent@brayan_salgado:~</span>
          <span className="sm:hidden">brayan:~</span>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 text-gray-400">
          <span
            className={`w-1.5 h-1.5 rounded-full ${statusColor === 'text-[#10B981]' || statusColor === 'text-[#38BDF8]' ? 'bg-current shadow-[0_0_8px_currentColor] animate-pulse' : 'bg-current'}`}
            style={{
              color: statusColor.replace('text-[', '').replace(']', ''),
            }}
          ></span>
          <span className={`${statusColor} hidden sm:inline-block`}>
            {currentStatusText}
          </span>
        </div>

        <div className="hidden md:block text-gray-500">
          SESSION: <span className="text-gray-300">AKT-4492</span>
        </div>

        <div className="flex gap-3 text-gray-600">
          <button
            className={`hover:text-white transition-colors ${locale === 'es' ? 'text-white underline underline-offset-4' : ''}`}
            onClick={() => setLanguage('es')}
          >
            ES
          </button>
          <button
            className={`hover:text-white transition-colors ${locale === 'en' ? 'text-white underline underline-offset-4' : ''}`}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
}
