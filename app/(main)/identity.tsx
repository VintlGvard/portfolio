'use client';

import { useLang } from '@/lib/i18n';
import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

export function useInteractive() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}

export function Language() {
  const { lang, setLang } = useLang();
  const ru = lang === 'ru';
  return useInteractive() ? (
    <button
      onClick={() => setLang(ru ? 'en' : 'ru')}
      aria-label={ru ? 'Switch to English' : 'EN / RU: Switch to Russian'}
    >
      <span className={!ru ? 'current' : ''}>EN</span> /{' '}
      <span className={ru ? 'current' : ''}>RU</span>
    </button>
  ) : null;
}

const fold = [
  'M0 0L43 0L78.0517241 59.5024390L56.5517241 96Z',
  'M90.1839435 46L130.7241025 46L101.2700795 96L60.7299205 96Z',
  'M58.6724138 99.6L80.6724138 99.6L89.9109018 115.2828968L78.9109018 133.9560675Z',
  'M134.9022989 46L177.9022989 46L102.5 174L81 137.5024390Z',
  'M162 0L205 0L180.0229885 42.4L137.0229885 42.4Z',
];

export const emblem = fold.join(' ');

export function Mark() {
  return (
    <svg width="40" height="34" viewBox="0 0 205 174" aria-hidden="true">
      {fold.map((part) => (
        <path key={part} fill="#F6F0E6" d={part} />
      ))}
    </svg>
  );
}

const paths = {
  external: 'M5 15 15 5M6 5h9v9',
  down: 'M10 2v15m-6-6 6 6 6-6',
  up: 'M10 18V3m-6 6 6-6 6 6',
  reset: 'M3 4v5h5M3 9a7 7 0 1 1 2 6',
  swap: 'M2 6h15l-4-4M18 14H3l4 4',
};

export function Arrow({ kind }: { kind: keyof typeof paths }) {
  return (
    <svg
      className={`arrow arrow-${kind}`}
      width="1em"
      height="1em"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      aria-hidden="true"
    >
      <path d={paths[kind]} />
    </svg>
  );
}
