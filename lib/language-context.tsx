'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';

export type Language = 'en' | 'es';

interface LanguageContextValue {
  language: Language;
  isEs: boolean;
  setLanguage: (lang: Language) => void;
  switchLanguage: (lang: Language) => void;
}

const STORAGE_KEY = 'whiskey_europe_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

const ES_TO_EN_ROUTE_MAP: Record<string, string> = {
  '/es': '/',
  '/es/bourbon': '/shop?category=Bourbon',
  '/es/whisky-japones': '/shop?category=Japanese',
  '/es/macallan': '/shop?category=Macallan',
  '/es/ballantines': "/shop?category=Ballantine's",
  '/es/rare-old-whisky': '/shop?category=Old%20and%20Rare',
  '/es/hennessy': '/shop?category=Hennessy',
  '/es/blog': '/blog',
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  const isEsRoute = Boolean(pathname && (pathname === '/es' || pathname.startsWith('/es/')));
  const [language, setLanguageState] = useState<Language>(isEsRoute ? 'es' : 'en');
  const [hasHydrated, setHasHydrated] = useState(false);

  // Restore saved preference once on client mount (for non-/es routes)
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (isEsRoute) {
          setLanguageState('es');
          localStorage.setItem(STORAGE_KEY, 'es');
        } else {
          const saved = localStorage.getItem(STORAGE_KEY);
          if (saved === 'es' || saved === 'en') {
            setLanguageState(saved);
          }
        }
      } catch {
        // ignore storage errors
      }
      setHasHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, [isEsRoute]);

  // Keep <html lang="..."> synced on the client
  useEffect(() => {
    if (!hasHydrated) return;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language === 'es' ? 'es' : 'en';
    }
  }, [language, hasHydrated]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, []);

  const switchLanguage = useCallback(
    (nextLang: Language) => {
      setLanguage(nextLang);
      const currentPath = (pathname || '/').replace(/\/+$/, '') || '/';

      if (nextLang === 'en' && (currentPath === '/es' || currentPath.startsWith('/es/'))) {
        if (currentPath.startsWith('/es/blog/')) {
          router.push('/blog');
          return;
        }
        const mapped = ES_TO_EN_ROUTE_MAP[currentPath] || '/';
        router.push(mapped);
        return;
      }

      if (nextLang === 'es' && currentPath === '/blog') {
        router.push('/es/blog');
        return;
      }
    },
    [pathname, router, setLanguage]
  );

  return (
    <LanguageContext.Provider
      value={{
        language,
        isEs: language === 'es',
        setLanguage,
        switchLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      language: 'en',
      isEs: false,
      setLanguage: () => {},
      switchLanguage: () => {},
    };
  }
  return ctx;
}
