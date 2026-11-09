'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { useLang } from '@/lib/i18n';
import AsciiSculpture from '@/components/ui/AsciiSculpture';
import ScrambleText from '@/components/ui/ScrambleText';

export default function Hero() {
  const { t } = useLang();
  const words = t.hero.words;
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(timer);
  }, [prefersReducedMotion, words.length]);

  const duration = prefersReducedMotion ? 0 : 0.6;
  const ease = [0.23, 1, 0.32, 1] as const;
  const current = words[index % words.length] ?? '';

  return (
    <section
      id="hero"
      className="relative flex min-h-dvh flex-col overflow-hidden p-4 pt-[10dvh] text-foreground sm:p-6 sm:pt-[12dvh]"
    >
      {/* Top telemetry status line */}
      <div className="mx-auto mb-6 flex w-full max-w-[1600px] flex-wrap items-center justify-between border-b border-foreground/10 pb-3 text-[11px] text-muted sm:text-xs">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-accent-olive motion-safe:animate-pulse" />
          <span className="font-semibold text-foreground">System: <span className="text-accent-olive">Online</span></span>
          <span className="text-foreground/20">|</span>
          <span className="text-muted/70">Protocol: Kinetic ASCII</span>
        </div>
        <div className="hidden text-muted/60 md:block">
          <code>arch-linux x86_64</code> <span className="text-foreground/20">/</span> <code>nextjs-app</code>
        </div>
        <div className="font-mono text-accent-olive">
          <ScrambleText text="[0x7F_READY]" />
        </div>
      </div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1600px]"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Main Title & Bio Column */}
          <div className="flex min-w-0 flex-col items-center sm:items-start lg:col-span-7">
            <motion.div
              className="mb-3 text-center font-mono text-xs text-accent-pink sm:text-left"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration, ease }}
            >
              <ScrambleText text={t.hero.name} />
            </motion.div>

            <h1 className="max-w-full text-center text-[clamp(2rem,11vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.04em] uppercase sm:text-left">
              <motion.span
                className="mr-[0.3em] inline-block"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration,
                  ease,
                  delay: prefersReducedMotion ? 0 : 0.08,
                }}
              >
                {t.hero.i}
              </motion.span>
              <span className="text-muted not-italic">{t.hero.build}</span>{' '}
              <br />
              <span className="relative flex h-[1.3em] w-full max-w-full items-center justify-center overflow-hidden text-foreground not-italic sm:justify-start">
                <span className="sr-only" aria-live="polite" aria-atomic="true">
                  {current}
                </span>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    aria-hidden="true"
                    key={current}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }
                        : { y: 40, opacity: 0, rotate: 3, filter: 'blur(8px)' }
                    }
                    animate={{
                      y: 0,
                      opacity: 1,
                      rotate: 0,
                      filter: 'blur(0px)',
                    }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0, rotate: 0, filter: 'blur(0px)' }
                        : { y: -40, opacity: 0, rotate: -3, filter: 'blur(8px)' }
                    }
                    transition={{ duration, ease }}
                    className="absolute left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0"
                  >
                    <span className="text-accent-pink">
                      {current}
                    </span>
                  </motion.span>
                </AnimatePresence>
                <span className="opacity-0 tracking-tighter" aria-hidden="true">
                  {t.hero.spacer}
                </span>
              </span>
            </h1>

            <motion.p
              className="mt-2 min-w-0 self-center text-[clamp(2rem,11vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.04em] uppercase sm:self-start"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                ease,
                delay: prefersReducedMotion ? 0 : 0.16,
              }}
            >
              {t.hero.from} <span className="text-accent-pink">{t.hero.scratch}</span>
            </motion.p>

            <motion.div
              className="mt-8 max-w-xl min-w-0 text-center sm:border-l-2 sm:border-accent-pink/30 sm:pl-6 sm:text-left"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.6,
                ease,
                delay: prefersReducedMotion ? 0 : 0.28,
              }}
            >
              <p className="text-base font-light leading-relaxed text-muted sm:text-lg">
                {t.hero.subtitle1} <br />
                <span className="font-medium text-foreground">
                  {t.hero.subtitle2}
                </span>
              </p>
              <nav
                className="mt-6 flex flex-wrap items-center justify-center gap-3.5 sm:justify-start"
                aria-label={t.hero.sectionsNavAria}
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center whitespace-nowrap border border-accent-pink bg-accent-pink/10 px-5 py-2.5 font-mono text-xs font-semibold text-accent-pink transition-colors hover:border-accent-pink hover:bg-accent-pink hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink active:opacity-80"
                >
                  <ScrambleText text={t.hero.projectsCta} />
                </a>
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center whitespace-nowrap border border-accent-olive bg-accent-olive/10 px-5 py-2.5 font-mono text-xs font-semibold text-accent-olive transition-colors hover:border-accent-olive hover:bg-accent-olive hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-olive active:scale-95 motion-safe:transition-transform active:opacity-80"
                >
                  <ScrambleText text={t.hero.contactCta} />
                </a>
              </nav>
            </motion.div>
          </div>

          {/* Right column: Powerful Interactive ASCII Wireframe Viewport */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <AsciiSculpture />
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute right-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:right-12 sm:block">
        <div className="h-24 w-full bg-gradient-to-b from-transparent via-accent-pink to-transparent motion-safe:animate-scan" />
      </div>

      <div className="pointer-events-none absolute left-4 top-0 hidden h-full w-[2px] overflow-hidden bg-foreground/5 sm:left-12 sm:block">
        <div
          className="h-24 w-full bg-gradient-to-b from-transparent via-accent-olive to-transparent motion-safe:animate-scan"
          style={{ animationDelay: '-4s' }}
        />
      </div>
    </section>
  );
}
