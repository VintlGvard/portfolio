'use client';

import type { ReactNode } from 'react';

interface ErrorCardProps {
  code: '404' | '500';
  title: string;
  description: ReactNode;
  terminal: ReactNode;
  action: ReactNode;
  digest?: string;
}

export default function ErrorCard({
  code,
  title,
  description,
  terminal,
  action,
  digest,
}: ErrorCardProps) {
  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground sm:px-6 md:py-16">
      <div className="pointer-events-none absolute left-0 top-0 h-[2px] w-full overflow-hidden">
        <div className="h-full w-full bg-accent-pink/10 motion-safe:animate-scan" />
      </div>

      <div className="pointer-events-none absolute right-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:right-12 sm:block">
        <div className="h-24 w-full bg-gradient-to-b from-transparent via-accent-pink to-transparent motion-safe:animate-scan" />
      </div>

      <div className="absolute top-4 left-4 h-4 w-4 border-t-2 border-l-2 border-accent-pink/30 sm:top-8 sm:left-8" />
      <div className="absolute top-4 right-4 h-4 w-4 border-t-2 border-r-2 border-foreground/8 sm:top-8 sm:right-8" />
      <div className="absolute bottom-4 left-4 h-4 w-4 border-b-2 border-l-2 border-foreground/8 sm:bottom-8 sm:left-8" />
      <div className="absolute bottom-4 right-4 h-4 w-4 border-b-2 border-r-2 border-accent-pink/30 sm:bottom-8 sm:right-8" />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <h1 className="mb-3 text-2xl font-bold tracking-[-0.02em] uppercase sm:text-3xl md:text-4xl">
          {title}
        </h1>

        <div className="mb-4 font-mono text-xs text-accent-pink/70">
          [{code}]
        </div>

        <p className="mb-8 max-w-xs text-sm font-light leading-relaxed text-muted sm:mb-10 sm:max-w-md md:text-base">
          {description}
        </p>

        <div
          className="mb-8 w-full max-w-[280px] border-2 border-foreground/5 bg-foreground/[0.02] p-4 text-left text-xs sm:mb-10 sm:max-w-sm"
          style={{ borderRadius: '0' }}
        >
          <div className="space-y-1 text-muted/60">
            {terminal}
            {digest && <p className="text-muted/40">digest: <code className="font-mono">{digest}</code></p>}
          </div>
        </div>

        {action}
      </div>
    </section>
  );
}
