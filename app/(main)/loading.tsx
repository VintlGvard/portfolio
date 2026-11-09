'use client';

import { useLang } from '@/lib/i18n';

export default function Loading() {
  const { t } = useLang();

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 text-foreground sm:px-6">
      {/* Background Cyber Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-radial-glow"
        aria-hidden="true"
      />

      {/* Minimal Centered HUD */}
      <div className="relative z-10 flex w-full max-w-xs flex-col items-center border border-foreground/15 bg-paper-2 p-6 font-mono text-xs shadow-lg backdrop-blur-sm sm:p-7">
        {/* Corner Accents */}
        <div
          className="pointer-events-none absolute -top-[1px] -left-[1px] h-2.5 w-2.5 border-t-2 border-l-2 border-accent-pink"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-[1px] -right-[1px] h-2.5 w-2.5 border-t-2 border-r-2 border-accent-olive"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-[1px] -left-[1px] h-2.5 w-2.5 border-b-2 border-l-2 border-accent-olive"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-[1px] -right-[1px] h-2.5 w-2.5 border-b-2 border-r-2 border-accent-pink"
          aria-hidden="true"
        />

        {/* Header */}
        <div className="flex items-center gap-2 text-[11px] text-muted">
          <span
            className="h-1.5 w-1.5 bg-accent-olive motion-safe:animate-pulse"
            aria-hidden="true"
          />
          <span className="font-semibold text-foreground">VintlGvard</span>
          <span className="text-foreground/30" aria-hidden="true">/</span>
          <span className="text-accent-pink">sys</span>
        </div>

        {/* Laser Progress Bar */}
        <div
          className="relative my-5 h-[2px] w-full overflow-hidden bg-foreground/10"
          role="progressbar"
          aria-label={t.loading.text}
        >
          <div className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-accent-pink to-transparent motion-safe:animate-scan" />
        </div>

        {/* Status Text */}
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <span className="text-foreground">{t.loading.text}</span>
          <span className="text-accent-pink motion-safe:animate-pulse" aria-hidden="true">
            _
          </span>
        </div>
      </div>
    </section>
  );
}
