'use client';

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { dictionaries, type Dictionary } from './dictionaries';

export type { Dictionary };
export type Lang = 'en' | 'ru';

const STORAGE_KEY = 'portfolio-lang';
export const DEFAULT_LANG: Lang = 'en';

let currentLang: Lang = DEFAULT_LANG;
const langListeners = new Set<() => void>();

function readStoredLang(): Lang | null {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ru') return saved;
  } catch {
    void 0;
  }
  return null;
}

function setStoredLang(l: Lang) {
  currentLang = l;
  try {
    window.localStorage.setItem(STORAGE_KEY, l);
  } catch {
    void 0;
  }
  langListeners.forEach((listener) => listener());
}

let storageListening = false;

function ensureStorageListener() {
  if (storageListening) return;
  storageListening = true;
  window.addEventListener('storage', (e) => {
    if (e.key !== STORAGE_KEY) return;
    if (e.newValue === 'en' || e.newValue === 'ru') {
      currentLang = e.newValue;
      langListeners.forEach((listener) => listener());
    }
  });
}

function subscribeLang(listener: () => void) {
  langListeners.add(listener);
  ensureStorageListener();
  return () => {
    langListeners.delete(listener);
  };
}

function getLangSnapshot(): Lang {
  return currentLang;
}

function getLangServerSnapshot(): Lang {
  return DEFAULT_LANG;
}

interface LangContextValue {
  lang: Lang;
  t: Dictionary;
  setLang: (l: Lang) => void;
}

const LangContext = createContext<LangContextValue>({
  lang: DEFAULT_LANG,
  t: dictionaries.en,
  setLang: () => {},
});

// ponytail: in-memory pub-sub synced to localStorage. Upgrade to URL-prefix routing (/en, /ru) if SEO multilingual routes required.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribeLang,
    getLangSnapshot,
    getLangServerSnapshot,
  );

  useEffect(() => {
    const stored = readStoredLang();
    if (stored && stored !== currentLang) setStoredLang(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({ lang, t: dictionaries[lang], setLang: setStoredLang }),
    [lang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
