'use client';

import { useSyncExternalStore } from 'react';

function getMskSnapshot(): string {
  return new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Moscow',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function subscribeMskClock(callback: () => void): () => void {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

// ponytail: single MSK timezone clock. Upgrade to Intl config if multi-timezone needed.
export function useMskTime(fallback = '--:--:--'): string {
  return useSyncExternalStore(
    subscribeMskClock,
    getMskSnapshot,
    () => fallback,
  );
}
