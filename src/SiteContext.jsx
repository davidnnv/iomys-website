import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './i18n';
import { PAGES, langPath, langFromPath } from './seo.config';

const SiteContext = createContext(null);

function readStored(key, fallback) {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable (private mode) — ignore */
  }
}

export function SiteProvider({ children }) {
  const [theme, setTheme] = useState(() => readStored('iomys-theme', 'dark'));
  // Each language has its own address: / English (default), /mk/ Macedonian.
  // On the plain / address, a visitor who earlier picked Macedonian is moved to /mk/.
  const [lang, setLang] = useState(() => {
    const fromPath = langFromPath(window.location.pathname);
    if (fromPath === 'mk') return 'mk';
    if (readStored('iomys-lang-choice', 'en') === 'mk') {
      window.history.replaceState(null, '', langPath('mk') + window.location.hash);
      return 'mk';
    }
    return 'en';
  });

  // Back/forward between /mk/ and / switches the language too.
  useEffect(() => {
    const back = () => setLang(langFromPath(window.location.pathname));
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store('iomys-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = PAGES[lang].title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', PAGES[lang].desc);
  }, [lang]);

  const value = useMemo(
    () => ({
      theme,
      lang,
      t: translations[lang],
      toggleTheme: () => setTheme((v) => (v === 'dark' ? 'light' : 'dark')),
      toggleLang: () =>
        setLang((v) => {
          const next = v === 'mk' ? 'en' : 'mk';
          store('iomys-lang-choice', next);
          window.history.pushState(null, '', langPath(next) + window.location.hash);
          return next;
        }),
    }),
    [theme, lang]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}
