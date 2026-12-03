'use client';

import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage, Language } from '@/lib/language-context';

interface LanguageSwitcherProps {
  variant?: 'header' | 'mobile' | 'footer';
  onAfterSwitch?: () => void;
}

export default function LanguageSwitcher({
  variant = 'header',
  onAfterSwitch,
}: LanguageSwitcherProps) {
  const { language, switchLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    if (lang !== language) {
      switchLanguage(lang);
    }
    if (onAfterSwitch) onAfterSwitch();
  };

  if (variant === 'mobile') {
    return (
      <div className="flex items-center justify-between py-2.5 px-3 bg-zinc-50 border border-zinc-200 rounded-lg">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-black uppercase tracking-wider">
          <Globe className="w-3.5 h-3.5 text-black" />
          <span>{language === 'es' ? 'Idioma' : 'Language'}</span>
        </span>
        <div
          role="group"
          aria-label="Language selector"
          className="inline-flex items-center border border-black rounded-md overflow-hidden text-xs font-bold"
        >
          <button
            type="button"
            onClick={() => handleSelect('en')}
            aria-pressed={language === 'en'}
            className={`px-3 py-1 transition-colors cursor-pointer ${
              language === 'en'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-zinc-100'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => handleSelect('es')}
            aria-pressed={language === 'es'}
            className={`px-3 py-1 transition-colors border-l border-black cursor-pointer ${
              language === 'es'
                ? 'bg-black text-white'
                : 'bg-white text-black hover:bg-zinc-100'
            }`}
          >
            Español
          </button>
        </div>
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div className="inline-flex items-center gap-2 text-xs">
        <Globe className="w-3.5 h-3.5 text-zinc-400" />
        <span className="text-zinc-500 font-semibold uppercase tracking-wider text-[10px]">
          {language === 'es' ? 'Idioma:' : 'Language:'}
        </span>
        <button
          type="button"
          onClick={() => handleSelect('en')}
          aria-pressed={language === 'en'}
          className={`transition-colors cursor-pointer ${
            language === 'en'
              ? 'text-white font-bold underline underline-offset-4'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          English
        </button>
        <span className="text-zinc-600" aria-hidden="true">·</span>
        <button
          type="button"
          onClick={() => handleSelect('es')}
          aria-pressed={language === 'es'}
          className={`transition-colors cursor-pointer ${
            language === 'es'
              ? 'text-white font-bold underline underline-offset-4'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          Español
        </button>
      </div>
    );
  }

  // Default desktop header variant
  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center border border-zinc-300 rounded-md bg-zinc-50 overflow-hidden text-[11px] font-bold"
      title={language === 'es' ? 'Cambiar idioma (Inglés / Español)' : 'Switch language (English / Spanish)'}
    >
      <span className="px-2 py-1.5 text-zinc-600 hidden xl:inline-flex items-center">
        <Globe className="w-3.5 h-3.5" />
      </span>
      <button
        type="button"
        id="lang-switch-en"
        onClick={() => handleSelect('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1.5 tracking-wider uppercase transition-colors cursor-pointer ${
          language === 'en'
            ? 'bg-black text-white'
            : 'text-zinc-700 hover:text-black hover:bg-zinc-200/70'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        id="lang-switch-es"
        onClick={() => handleSelect('es')}
        aria-pressed={language === 'es'}
        className={`px-2.5 py-1.5 tracking-wider uppercase transition-colors border-l border-zinc-300 cursor-pointer ${
          language === 'es'
            ? 'bg-black text-white'
            : 'text-zinc-700 hover:text-black hover:bg-zinc-200/70'
        }`}
      >
        ES
      </button>
    </div>
  );
}
