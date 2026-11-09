'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { useLang } from '@/lib/i18n';

const SPINNER_FRAMES = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
const BOOT_LOGS = [
  'KERNEL: VINTLGVARD_CORE_v3',
  'GRAPHICS: KINETIC_ASCII_HUD',
  'SHADERS: CHROMATIC_ABERRATION',
  'TELEMETRY: MSK_TIME_SYNCED',
  'PIPELINE: STREAMING_RENDER',
];

export default function Loading() {
  const { t } = useLang();
  const [frame, setFrame] = useState(0);
  const [progress, setProgress] = useState(18);

  useEffect(() => {
    const spinnerTimer = setInterval(() => {
      setFrame((prev) => (prev + 1) % SPINNER_FRAMES.length);
    }, 70);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev < 92 ? prev + Math.floor(Math.random() * 8 + 3) : 95));
    }, 180);

    return () => {
      clearInterval(spinnerTimer);
      clearInterval(progressTimer);
    };
  }, []);

  const totalBars = 20;
  const filledBars = Math.round((progress / 100) * totalBars);
  const progressBar = '▓'.repeat(filledBars) + '░'.repeat(totalBars - filledBars);

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 text-foreground sm:px-6">
      {/* Background Cyber Glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(255,45,111,0.06),rgba(255,255,255,0))]"
        aria-hidden="true"
      />

      {/* Cyber Scan Lines */}
      <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:left-12 sm:block">
        <div
          className="h-24 w-full bg-gradient-to-b from-transparent via-accent-olive to-transparent motion-safe:animate-scan"
          style={{ animationDelay: '-3s' }}
        />
      </div>
      <div className="pointer-events-none absolute right-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:right-12 sm:block">
        <div className="h-24 w-full bg-gradient-to-b from-transparent via-accent-pink to-transparent motion-safe:animate-scan" />
      </div>

      {/* Main HUD Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md border-2 border-foreground/15 bg-paper-2 p-6 font-mono text-xs sm:p-8"
      >
        {/* Corner Brackets */}
        <div className="pointer-events-none absolute -top-[2px] -left-[2px] h-3 w-3 border-t-2 border-l-2 border-accent-pink" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-[2px] -right-[2px] h-3 w-3 border-t-2 border-r-2 border-accent-olive" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-3 w-3 border-b-2 border-l-2 border-accent-olive" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-3 w-3 border-b-2 border-r-2 border-accent-pink" aria-hidden="true" />

        {/* HUD Top Bar */}
        <div className="mb-5 flex items-center justify-between border-b border-foreground/10 pb-3 text-[11px] text-muted">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent-olive motion-safe:animate-pulse" />
            <span className="font-semibold text-foreground">BOOT_SEQUENCE</span>
            <span className="text-foreground/20">|</span>
            <span className="text-accent-pink">[0x7F]</span>
          </div>
          <span className="font-mono text-accent-pink/80">{SPINNER_FRAMES[frame]}</span>
        </div>

        {/* ASCII Radar View */}
        <div className="my-4 flex flex-col items-center justify-center py-2 text-center">
          <div className="relative mb-3 flex h-16 w-16 items-center justify-center border border-accent-pink/30 bg-accent-pink/[0.04]">
            <div className="absolute inset-1 border border-accent-olive/30 border-dashed motion-safe:animate-[spin_6s_linear_infinite]" />
            <span className="font-mono text-2xl text-accent-pink drop-shadow-[0_0_12px_rgba(255,45,111,0.5)]">
              {SPINNER_FRAMES[frame]}
            </span>
          </div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/90">
            {t.loading.text}
            <span className="text-accent-pink motion-safe:animate-pulse">_</span>
          </p>
        </div>

        {/* Cyber Progress Bar */}
        <div className="my-4 space-y-1.5">
          <div className="flex items-center justify-between text-[10px] text-muted">
            <span className="text-accent-olive">SYSTEM_HYDRATION</span>
            <span className="font-bold text-foreground">{progress}%</span>
          </div>
          <div className="relative overflow-hidden border border-foreground/15 bg-background p-1 text-[11px] tracking-widest text-accent-pink">
            <div className="truncate">{progressBar}</div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-accent-pink/20 to-transparent motion-safe:animate-scan" />
          </div>
        </div>

        {/* Live Boot Stream */}
        <div className="mt-4 border-t border-foreground/10 pt-3 text-[10px] text-muted/60">
          <div className="space-y-1">
            <p>
              <span className="text-accent-olive">&gt;</span> {BOOT_LOGS[frame % BOOT_LOGS.length]}
            </p>
            <p className="text-muted/40">
              <span className="text-accent-pink">&gt;</span> MEM_MAP: 0x0000 - 0x7FFF [OK]
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
