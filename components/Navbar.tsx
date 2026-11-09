'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLang } from '@/lib/i18n';

export default function Navbar() {
  const { t } = useLang();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id) setActiveSection(`#${id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );

    const observed = new WeakSet<Element>();

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>('section[id]').forEach((s) => {
        if (observed.has(s)) return;
        observed.add(s);
        observer.observe(s);
      });
    };
    observeAll();
    const mo = new MutationObserver((entries) => {
      for (const entry of entries) {
        for (const node of entry.addedNodes) {
          if (!(node instanceof HTMLElement)) continue;
          if (node.matches?.('section[id]')) observeAll();
          else if (node.querySelector?.('section[id]')) observeAll();
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-4 left-0 z-[100] flex w-full justify-center px-2 font-sans sm:bottom-10 sm:px-4">
      <motion.nav
        aria-label={t.navAria}
        initial={prefersReducedMotion ? false : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        className="pointer-events-auto relative flex items-center gap-0 border-2 border-foreground/15 bg-background/90 backdrop-blur-md p-1 transition-all duration-300 hover:border-accent-pink/40 hover:shadow-[0_0_24px_rgba(255,45,111,0.12)] sm:gap-0 sm:p-1"
        style={{ borderRadius: '0' }}
      >
        <div className="absolute inset-x-0 -top-[2px] h-[2px] bg-gradient-to-r from-transparent via-accent-pink/50 to-transparent motion-safe:animate-pulse" />

        {t.nav.map((item) => {
          const isActive =
            activeSection === item.href ||
            (activeSection === null && item.href === '#hero');
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? 'location' : undefined}
              className={`group relative px-3 py-2 transition-colors duration-250 sm:px-5 sm:py-2.5 ${
                isActive
                  ? 'text-foreground'
                  : 'text-muted hover:text-foreground'
              }`}
              style={{ borderRadius: '0' }}
            >
              <span className="relative z-10 inline-block font-sans text-xs font-medium">
                {item.label}
              </span>

              {isActive && (
                <motion.div
                  layoutId="nav-active-indicator"
                  className="absolute inset-0.5 z-0 border border-accent-pink/40 bg-accent-pink/[0.12] shadow-[0_0_12px_rgba(255,45,111,0.18)]"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 240, damping: 26, mass: 0.9 }
                  }
                >
                  <div className="absolute inset-x-2 bottom-0 h-[2px] bg-accent-pink shadow-[0_0_6px_#ff2d6f]" />
                </motion.div>
              )}

              <div
                className={`absolute inset-0.5 z-0 bg-accent-pink/10 transition-opacity duration-200 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              />
            </Link>
          );
        })}
      </motion.nav>
    </div>
  );
}
