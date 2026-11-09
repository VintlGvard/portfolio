'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];

export default function Loading() {
  const { t } = useLang();
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFrame((prev) => (prev + 1) % SPINNER_FRAMES.length);
    }, 80);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 text-foreground sm:px-6">
      {/* Background Cyber Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-radial-glow"
        aria-hidden="true"
      />

      {/* Centered Square Loader */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-4 text-center font-mono">
        {/* Square Radar Spinner */}
        <div
          className="relative flex h-16 w-16 items-center justify-center border border-accent-pink/40 bg-accent-pink/10 shadow-glow-pink-sm"
          role="progressbar"
          aria-label={t.loading.text}
        >
          {/* Inner Dashed Rotating Square */}
          <div
            className="absolute inset-1.5 border border-dashed border-accent-olive/40 motion-safe:animate-[spin_6s_linear_infinite]"
            aria-hidden="true"
          />
          {/* Central ASCII Glyph */}
          <span
            className="relative z-10 font-mono text-2xl text-accent-pink drop-shadow-glow-pink-sm"
            aria-hidden="true"
          >
            {SPINNER_FRAMES[frame]}
          </span>
        </div>

        {/* Minimal Status Label */}
        <div className="flex items-center gap-2 text-xs">
          <span
            className="h-1.5 w-1.5 bg-accent-olive motion-safe:animate-pulse"
            aria-hidden="true"
          />
          <span className="font-semibold text-foreground">VintlGvard</span>
          <span className="text-foreground/30" aria-hidden="true">
            /
          </span>
          <span className="text-muted">{t.loading.text}</span>
          <span className="text-accent-pink motion-safe:animate-pulse" aria-hidden="true">
            _
          </span>
        </div>
      </div>
    </section>
  );
}
