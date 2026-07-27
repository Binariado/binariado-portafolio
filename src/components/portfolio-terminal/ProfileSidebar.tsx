'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { profileData } from '@/src/lib/portfolio/profile-data';
import { Language } from '@/src/lib/i18n/translations';

interface ProfileSidebarProps {
  onCommandClick: (cmd: string) => void;
}

export function ProfileSidebar({ onCommandClick }: ProfileSidebarProps) {
  const locale = useLocale() as Language;
  const t = useTranslations('sidebar');

  return (
    <div className="flex flex-col h-full bg-[#0C0E11] p-6 overflow-y-auto text-sm font-mono scroll-smooth">
      <div className="mb-10">
        <h1 className="text-white font-bold text-lg leading-tight mb-1">
          {profileData.name.toUpperCase()}
        </h1>
        <p className="text-[10px] text-[#10B981] font-bold tracking-widest">
          {profileData.titles.en.split('·')[0].trim().toUpperCase()}
        </p>
      </div>

      <div className="space-y-6">
        <section>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter mb-2">
            {t('status')}
          </p>
          <div className="text-[11px] text-gray-300 uppercase">
            {profileData.status[locale]}
          </div>
        </section>

        <section>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter mb-2">
            {t('location')}
          </p>
          <div className="text-[11px] text-gray-300 uppercase">
            {profileData.location}
          </div>
        </section>

        <section>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter mb-2">
            {t('coreStack')}
          </p>
          <div className="flex flex-wrap gap-1.5 text-[10px]">
            {profileData.coreStack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="px-1.5 py-0.5 bg-white/5 border border-white/10 rounded-sm text-gray-400 uppercase"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section>
          <p className="text-[9px] text-gray-600 uppercase font-bold tracking-tighter mb-2">
            {t('commands')}
          </p>
          <div className="space-y-1">
            {['/about', '/experience', '/projects', '/skills', '/contact'].map(
              (cmd) => (
                <div
                  key={cmd}
                  onClick={() => onCommandClick(cmd)}
                  className="text-[11px] text-[#38BDF8] cursor-pointer hover:bg-white/5 px-2 py-1 -mx-2 rounded transition-colors"
                >
                  {cmd}
                </div>
              )
            )}
          </div>
        </section>
      </div>

      <div className="mt-auto pt-8">
        <div className="flex gap-4 text-gray-500 text-[10px] font-bold uppercase tracking-widest">
          <span
            className="hover:text-white cursor-pointer transition-colors"
            onClick={() => onCommandClick('/github')}
          >
            GITHUB
          </span>
          <span
            className="hover:text-white cursor-pointer transition-colors"
            onClick={() => onCommandClick('/linkedin')}
          >
            LINKEDIN
          </span>
        </div>
      </div>
    </div>
  );
}
