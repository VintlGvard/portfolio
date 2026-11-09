'use client';

import { useSyncExternalStore } from 'react';

let currentMskSnapshot = '';

function formatMsk(): string {
  return new Date().toLocaleTimeString('en-GB', {
    timeZone: 'Europe/Moscow',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

const subscribers = new Set<() => void>();
let timerId: ReturnType<typeof setInterval> | null = null;

function subscribeMskClock(callback: () => void): () => void {
  subscribers.add(callback);

  if (timerId === null) {
    currentMskSnapshot = formatMsk();
    timerId = setInterval(() => {
      currentMskSnapshot = formatMsk();
      for (const notify of subscribers) {
        notify();
      }
    }, 1000);
  }

  return () => {
    subscribers.delete(callback);
    if (subscribers.size === 0 && timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  };
}

function getMskSnapshot(): string {
  if (!currentMskSnapshot) {
    currentMskSnapshot = formatMsk();
  }
  return currentMskSnapshot;
}

// ponytail: single shared MSK external store. Upgrade to Intl config if multi-timezone needed.
export function useMskTime(fallback = '--:--:--'): string {
  return useSyncExternalStore(
    subscribeMskClock,
    getMskSnapshot,
    () => fallback,
  );
}
