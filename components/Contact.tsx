'use client';

import { useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import ScrambleText from '@/components/ui/ScrambleText';
import { useLang } from '@/lib/i18n';
import { useMskTime } from '@/lib/time';

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function Contact() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] },
    },
  };

  const mskTime = useMskTime();

  const copyEmail = async () => {
    const ok = await copyToClipboard('me@vintlgvard.com');
    if (!ok) {
      setCopyFailed(true);
      window.location.href = 'mailto:me@vintlgvard.com';
      return;
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2000);
  };

  const copyLabel = copied
    ? 'COPIED // 200_OK'
    : copyFailed
      ? 'MAILTO_TRIGGER'
      : t.contact.copy;

  return (
    <SectionContainer id="contact" className="relative overflow-hidden font-sans">
      {/* Background Watermark 04 */}
      <div
        className="pointer-events-none absolute right-[3%] bottom-[5%] select-none"
        aria-hidden="true"
      >
        <span className="font-mono text-[20vw] font-bold leading-none text-foreground/[0.012]">
          04
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeader index="04" label={t.contact.header} />

        {/* Section Masthead */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-10 sm:mb-12"
        >
          <div className="mb-3 flex items-center gap-2 text-xs text-muted/70">
            <span className="h-1.5 w-1.5 bg-accent-pink motion-safe:animate-pulse" aria-hidden="true" />
            <span className="font-mono text-accent-pink">[CHANNEL_MATRIX]</span>
            <span className="text-foreground/20">/</span>
            <span>{t.contact.badge}</span>
          </div>

          <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] uppercase sm:text-5xl">
            {t.contact.titleA}{' '}
            <span className="font-mono font-medium text-accent-pink">
              <ScrambleText text={t.contact.titleB} />
            </span>
          </h2>

          <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-muted sm:text-lg">
            {t.contact.desc}
          </p>
        </motion.div>

        {/* Tactical 2x2 Comms Switchboard */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
        >
          {/* Card 01: Primary Inbox (SMTP) */}
          <motion.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between border-2 border-foreground/15 bg-paper-2 p-5 transition-colors duration-200 hover:border-accent-pink motion-safe:transition-[transform,border-color,background-color] motion-safe:hover:-translate-y-1.5 sm:p-6"
          >
            <span className="pointer-events-none absolute top-0 left-0 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute top-0 right-0 flex h-3 w-3 translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 left-0 flex h-3 w-3 -translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 right-0 flex h-3 w-3 translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink" aria-hidden="true">+</span>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-muted/60">
                <span className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-accent-pink">[01]</span>
                  <span className="font-semibold text-foreground/80">{t.contact.primaryContact}</span>
                </span>
                <span className="text-[11px] text-muted/50">Port: <code className="font-mono">25/SMTP</code></span>
              </div>

              <div className="my-2">
                <a
                  href="mailto:me@vintlgvard.com"
                  className="font-mono text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-pink group-hover:[text-shadow:-1px_0_var(--accent-pink),1px_0_var(--accent-olive)] sm:text-2xl focus-visible:outline-2 focus-visible:outline-accent-pink"
                >
                  me@vintlgvard.com
                </a>
                <p className="mt-1.5 text-xs font-light text-muted">
                  Direct inbox for contracts, engineering, and architecture discussions.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={copyEmail}
                  className="cursor-pointer whitespace-nowrap border border-accent-pink bg-accent-pink/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-accent-pink transition-colors hover:border-accent-pink hover:bg-accent-pink hover:text-paper focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {copyLabel}
                </button>
                <a
                  href="mailto:me@vintlgvard.com"
                  className="cursor-pointer whitespace-nowrap border border-foreground/20 bg-background px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground/80 transition-colors hover:border-accent-pink hover:bg-accent-pink/10 hover:text-accent-pink focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80"
                >
                  {t.contact.openMail}
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-foreground/10 pt-2.5 text-[11px] text-muted/50">
                <span>{t.contact.location} <code className="font-mono text-foreground/70">{t.contact.locationValue}</code></span>
                <span>Time: <code className="font-mono text-foreground/70">{mskTime} MSK</code></span>
              </div>
            </div>
          </motion.div>

          {/* Card 02: Telegram (Fast Messenger) */}
          <motion.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between border-2 border-foreground/15 bg-paper-2 p-5 transition-colors duration-200 hover:border-accent-pink motion-safe:transition-[transform,border-color,background-color] motion-safe:hover:-translate-y-1.5 sm:p-6"
          >
            <span className="pointer-events-none absolute top-0 left-0 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute top-0 right-0 flex h-3 w-3 translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 left-0 flex h-3 w-3 -translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 right-0 flex h-3 w-3 translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink" aria-hidden="true">+</span>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-muted/60">
                <span className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-accent-pink">[02]</span>
                  <span className="font-semibold text-foreground/80">Telegram</span>
                </span>
                <span className="flex items-center gap-1.5 text-[11px] text-accent-pink">
                  <span className="h-1.5 w-1.5 bg-accent-pink motion-safe:animate-pulse" aria-hidden="true" />
                  <code className="font-mono text-accent-pink">FAST_REPLY</code>
                </span>
              </div>

              <div className="my-2">
                <a
                  href="https://t.me/VintlGvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-pink group-hover:[text-shadow:-1px_0_var(--accent-pink),1px_0_var(--accent-olive)] sm:text-2xl focus-visible:outline-2 focus-visible:outline-accent-pink"
                >
                  @VintlGvard
                </a>
                <p className="mt-1.5 text-xs font-light text-muted">
                  Preferred channel for rapid sync, technical exchange, and immediate replies.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <a
                  href="https://t.me/VintlGvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-accent-pink bg-accent-pink/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-accent-pink transition-colors hover:border-accent-pink hover:bg-accent-pink hover:text-paper focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80"
                >
                  Telegram
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-foreground/10 pt-2.5 text-[11px] text-muted/50">
                <span>Network: <code className="font-mono text-foreground/70">t.me</code></span>
                <span>Status: <code className="font-mono text-accent-pink/80">ONLINE</code></span>
              </div>
            </div>
          </motion.div>

          {/* Card 03: GitHub (Public Repos) */}
          <motion.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between border-2 border-foreground/15 bg-paper-2 p-5 transition-colors duration-200 hover:border-accent-olive motion-safe:transition-[transform,border-color,background-color] motion-safe:hover:-translate-y-1.5 sm:p-6"
          >
            <span className="pointer-events-none absolute top-0 left-0 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute top-0 right-0 flex h-3 w-3 translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 left-0 flex h-3 w-3 -translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-foreground/20 transition-colors group-hover:text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 right-0 flex h-3 w-3 translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-foreground/20 transition-colors group-hover:text-accent-olive" aria-hidden="true">+</span>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-muted/60">
                <span className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-accent-olive">[03]</span>
                  <span className="font-semibold text-foreground/80">GitHub</span>
                </span>
                <span className="text-[11px] text-muted/50">Channel: <code className="font-mono text-accent-olive">PUBLIC_REPOS</code></span>
              </div>

              <div className="my-2">
                <a
                  href="https://github.com/VintlGvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-olive sm:text-2xl focus-visible:outline-2 focus-visible:outline-accent-pink"
                >
                  github.com/VintlGvard
                </a>
                <p className="mt-1.5 text-xs font-light text-muted">
                  Open-source tools, terminal frameworks, benchmarks, and active codebases.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/VintlGvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-foreground/20 bg-background px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground/80 transition-colors hover:border-accent-olive hover:bg-accent-olive hover:text-paper focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80"
                >
                  GitHub
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-foreground/10 pt-2.5 text-[11px] text-muted/50">
                <span>Network: <code className="font-mono text-foreground/70">github.com</code></span>
                <span>Sync: <code className="font-mono text-accent-olive">ACTIVE</code></span>
              </div>
            </div>
          </motion.div>

          {/* Card 04: GitLab (Mirror & Infra) */}
          <motion.div
            variants={cardVariants}
            className="group relative flex flex-col justify-between border-2 border-foreground/15 bg-paper-2 p-5 transition-colors duration-200 hover:border-accent-olive motion-safe:transition-[transform,border-color,background-color] motion-safe:hover:-translate-y-1.5 sm:p-6"
          >
            <span className="pointer-events-none absolute top-0 left-0 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute top-0 right-0 flex h-3 w-3 translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 left-0 flex h-3 w-3 -translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-foreground/20 transition-colors group-hover:text-accent-olive" aria-hidden="true">+</span>
            <span className="pointer-events-none absolute bottom-0 right-0 flex h-3 w-3 translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-foreground/20 transition-colors group-hover:text-accent-olive" aria-hidden="true">+</span>

            <div>
              <div className="mb-3 flex items-center justify-between text-xs text-muted/60">
                <span className="flex items-center gap-2">
                  <span className="font-mono font-semibold text-accent-olive">[04]</span>
                  <span className="font-semibold text-foreground/80">GitLab</span>
                </span>
                <span className="text-[11px] text-muted/50">Channel: <code className="font-mono">HOST_MIRROR</code></span>
              </div>

              <div className="my-2">
                <a
                  href="https://gitlab.com/vintlgvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent-olive sm:text-2xl focus-visible:outline-2 focus-visible:outline-accent-pink"
                >
                  gitlab.com/vintlgvard
                </a>
                <p className="mt-1.5 text-xs font-light text-muted">
                  Secondary mirror, self-hosted services, and infrastructure pipelines.
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex items-center gap-3">
                <a
                  href="https://gitlab.com/vintlgvard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center border border-foreground/20 bg-background px-3.5 py-1.5 font-mono text-xs font-semibold text-foreground/80 transition-colors hover:border-accent-olive hover:bg-accent-olive/10 hover:text-accent-olive focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80"
                >
                  GitLab
                </a>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-foreground/10 pt-2.5 text-[11px] text-muted/50">
                <span>Network: <code className="font-mono text-foreground/70">gitlab.com</code></span>
                <span>Status: <code className="font-mono text-accent-olive">STANDBY</code></span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
