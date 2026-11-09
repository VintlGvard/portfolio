'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useLang, type Lang } from '@/lib/i18n';

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  const prefersReducedMotion = useReducedMotion();

  const btn = (l: Lang, label: string) => {
    const active = lang === l;
    return (
      <button
        key={l}
        type="button"
        onClick={() => setLang(l)}
        aria-pressed={active}
        aria-label={`${t.switcherAria}: ${label}`}
        className={`group relative cursor-pointer px-3 py-2 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink disabled:opacity-50 sm:px-5 sm:py-2.5 ${
          active ? 'text-foreground font-semibold' : 'text-muted hover:text-foreground'
        }`}
        style={{ borderRadius: '0' }}
      >
        <span className="relative z-10 inline-block font-sans text-xs transition-transform duration-150 motion-safe:group-hover:scale-105 motion-safe:group-active:scale-95">
          {label}
        </span>

        {active && (
          <motion.div
            layoutId="lang-active-indicator"
            className="absolute inset-0 z-0 border border-accent-pink/60 bg-accent-pink/15 shadow-[0_0_15px_rgba(255,45,111,0.3)]"
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 480, damping: 30, mass: 0.8 }
            }
          >
            <div className="absolute inset-x-1.5 bottom-0 h-[2px] bg-accent-pink shadow-[0_0_8px_#ff2d6f]" />
          </motion.div>
        )}

        <div
          className={`absolute inset-0 z-0 bg-accent-pink/10 transition-opacity duration-200 ${
            active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        />
      </button>
    );
  };

  return (
    <div className="pointer-events-none fixed right-3 top-3 z-[200] flex justify-end sm:right-6 sm:top-6">
      <motion.div
        role="group"
        aria-label={t.switcherAria}
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 24 }}
        className="pointer-events-auto relative flex items-center gap-0 border-2 border-foreground/15 bg-background/90 backdrop-blur-md p-1 transition-all duration-300 hover:border-accent-pink/50 hover:shadow-[0_0_25px_rgba(255,45,111,0.18)]"
        style={{ borderRadius: '0' }}
      >
        <div className="absolute inset-x-0 -top-[2px] h-[2px] bg-gradient-to-r from-transparent via-accent-pink/80 to-transparent motion-safe:animate-pulse" />
        {btn('en', 'EN')}
        {btn('ru', 'RU')}
      </motion.div>
    </div>
  );
}
