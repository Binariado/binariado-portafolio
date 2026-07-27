'use client';

import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { Language } from '@/src/lib/i18n/translations';

interface InitialOverviewProps {
  onCommandClick: (cmd: string) => void;
}

export function InitialOverview({ onCommandClick }: InitialOverviewProps) {
  const locale = useLocale() as Language;
  const t = useTranslations('initial');
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowContent(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col max-w-3xl font-mono">
      <div className="text-[10px] text-gray-600 flex flex-col gap-0.5 mb-8">
        <span className="animate-pulse-once">{t('booting')}</span>
        <span
          className="animate-pulse-once"
          style={{ animationDelay: '100ms' }}
        >
          {t('loading')}
        </span>
        <span
          className="animate-pulse-once"
          style={{ animationDelay: '200ms' }}
        >
          {t('loaded')}
        </span>
      </div>

      <div
        className={`space-y-8 transition-opacity duration-500 ${showContent ? 'opacity-100' : 'opacity-0'}`}
      >
        <div className="border-l-2 border-[#10B981] pl-6">
          <div className="text-xs text-gray-500 uppercase tracking-widest mb-2 font-bold">
            System Overview
          </div>
          <h2 className="text-2xl font-bold text-white mb-4 leading-tight">
            {profileData.titles[locale]}
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed max-w-2xl">
            {profileData.shortBio[locale]}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {profileData.projects
            .filter((p) => p.featured)
            .slice(0, 4)
            .map((p) => (
              <div
                key={p.id}
                className="bg-white/[0.02] border border-white/5 p-4 rounded-sm cursor-pointer hover:bg-white/[0.05] transition-colors"
                onClick={() => onCommandClick(`/project ${p.id}`)}
              >
                <div className="text-[10px] text-[#38BDF8] mb-2 uppercase font-bold tracking-widest">
                  Recent Project: {p.name}
                </div>
                <p className="text-[11px] text-gray-500 line-clamp-2">
                  {p.description[locale]}
                </p>
              </div>
            ))}
        </div>

        <div className="text-[11px] text-gray-600 italic">
          {locale === 'es' ? (
            <>
              Pregúntame sobre mi experiencia o proyectos. Escribe{' '}
              <span
                className="text-[#38BDF8] font-bold cursor-pointer hover:underline"
                onClick={() => onCommandClick('/help')}
              >
                /help
              </span>{' '}
              para más opciones.
            </>
          ) : (
            <>
              Ask me about my experience or projects. Type{' '}
              <span
                className="text-[#38BDF8] font-bold cursor-pointer hover:underline"
                onClick={() => onCommandClick('/help')}
              >
                /help
              </span>{' '}
              for more options.
            </>
          )}
        </div>
      </div>
    </div>
  );
}
