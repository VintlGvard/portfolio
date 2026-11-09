'use client';

import { useLang } from '@/lib/i18n';

export default function Loading() {
  const { t } = useLang();

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 text-foreground sm:px-6">
      <div className="pointer-events-none absolute right-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:right-12 sm:block">
        <div className="h-24 w-full bg-gradient-to-b from-transparent via-accent-pink to-transparent motion-safe:animate-scan" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center">
        <div className="mb-8 flex items-center gap-2">
          <div
            className="h-2 w-2 motion-safe:animate-pulse bg-accent-pink"
            style={{ borderRadius: '0', animationDelay: '0ms' }}
          />
          <div
            className="h-2 w-2 motion-safe:animate-pulse bg-accent-olive"
            style={{ borderRadius: '0', animationDelay: '200ms' }}
          />
          <div
            className="h-2 w-2 motion-safe:animate-pulse bg-accent-pink/60"
            style={{ borderRadius: '0', animationDelay: '400ms' }}
          />
        </div>

        <div className="font-mono text-xs text-muted/60">
          <span className="text-accent-pink/60">$</span> {t.loading.text}
          <span className="motion-safe:animate-pulse">_</span>
        </div>
      </div>
    </section>
  );
}
