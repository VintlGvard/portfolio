'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import ScrambleText from '@/components/ui/ScrambleText';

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
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-background px-4 py-12 text-foreground sm:px-6 md:py-16">
      {/* Background Cyber Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:80px_80px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_40%,rgba(255,45,111,0.08),rgba(255,255,255,0))]"
        aria-hidden="true"
      />

      {/* Background Watermark Code */}
      <div
        className="pointer-events-none absolute select-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[26vw] font-black leading-none text-foreground/[0.018]">
          {code}
        </span>
      </div>

      {/* Cyber Scan Lasers */}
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
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-lg border-2 border-foreground/15 bg-paper-2 p-6 font-mono sm:p-8"
      >
        {/* Tactical Corner Brackets */}
        <div className="pointer-events-none absolute -top-[2px] -left-[2px] h-3.5 w-3.5 border-t-2 border-l-2 border-accent-pink" aria-hidden="true" />
        <div className="pointer-events-none absolute -top-[2px] -right-[2px] h-3.5 w-3.5 border-t-2 border-r-2 border-accent-olive" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-3.5 w-3.5 border-b-2 border-l-2 border-accent-olive" aria-hidden="true" />
        <div className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-3.5 w-3.5 border-b-2 border-r-2 border-accent-pink" aria-hidden="true" />

        {/* HUD Header Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-foreground/10 pb-3 text-[11px] text-muted">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-accent-pink motion-safe:animate-pulse" />
            <span className="font-semibold text-foreground">FAULT_RECOVERY</span>
            <span className="text-foreground/20">|</span>
            <span className="text-accent-pink">[0x{code}_SECTOR]</span>
          </div>
          <span className="font-mono text-accent-olive">
            <ScrambleText text={`[ERR_${code}]`} />
          </span>
        </div>

        {/* Title & Description */}
        <div className="text-center sm:text-left">
          <div className="mb-2 font-mono text-xs text-accent-pink">
            STATUS_CODE: <span className="font-bold underline">{code}</span>
          </div>
          <h1 className="mb-3 font-sans text-2xl font-bold tracking-tight uppercase text-foreground sm:text-3xl">
            {title}
          </h1>
          <p className="font-sans text-sm font-light leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </div>

        {/* Cyber Terminal Output */}
        <div className="my-6 border border-foreground/15 bg-background/90 p-4 font-mono text-xs shadow-inner">
          <div className="mb-2.5 flex items-center justify-between border-b border-foreground/10 pb-2 text-[10px] text-muted/60">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-pink/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-accent-olive/80" />
              <span className="h-1.5 w-1.5 rounded-full bg-foreground/30" />
              <span className="ml-1">tty1 // fault_dump</span>
            </div>
            <span>SIG_ABRT</span>
          </div>

          <div className="space-y-1.5 text-muted/80 leading-relaxed">
            {terminal}
            {digest && (
              <p className="pt-1 text-[10px] text-muted/50 border-t border-foreground/5">
                digest: <code className="font-mono text-accent-olive">{digest}</code>
              </p>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="flex justify-center sm:justify-start">
          {action}
        </div>
      </motion.div>
    </section>
  );
}
