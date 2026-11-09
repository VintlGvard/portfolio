'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import DividerVertical from '@/components/ui/DividerVertical';
import ScrambleText from '@/components/ui/ScrambleText';
import { useLang } from '@/lib/i18n';

const COLORS = [
  {
    color: 'text-accent-pink',
    hoverColor: 'group-hover:text-accent-pink',
    indexColor: 'text-accent-pink/60',
    borderColor: 'hover:border-accent-pink',
    crossColor: 'text-accent-pink',
  },
  {
    color: 'text-accent-olive',
    hoverColor: 'group-hover:text-accent-olive',
    indexColor: 'text-accent-olive',
    borderColor: 'hover:border-accent-olive',
    crossColor: 'text-accent-olive',
  },
  {
    color: 'text-accent-pink/90',
    hoverColor: 'group-hover:text-accent-pink',
    indexColor: 'text-accent-pink/60',
    borderColor: 'hover:border-accent-pink',
    crossColor: 'text-accent-pink',
  },
  {
    color: 'text-accent-olive/90',
    hoverColor: 'group-hover:text-accent-olive',
    indexColor: 'text-accent-olive',
    borderColor: 'hover:border-accent-olive',
    crossColor: 'text-accent-olive',
  },
] as const;

export default function Info() {
  const { t } = useLang();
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

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <SectionContainer id="info" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute left-[3%] bottom-[6%] select-none"
        aria-hidden="true"
      >
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="block font-mono text-[18vw] font-bold leading-none text-foreground/[0.012]"
        >
          03
        </motion.span>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <SectionHeader index="03" label={t.info.header} />

        <div className="grid gap-8 md:grid-cols-[1fr_auto_1fr] md:gap-16">
          {/* Left Column: Manifesto & Bio */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-[11px] text-muted/60">
              <span className="h-1.5 w-1.5 motion-safe:animate-pulse bg-accent-pink" />
              <span className="font-mono">[0x7F]</span>
              <span className="text-foreground/20">|</span>
              <span className="text-accent-pink/80">Clearance: Root</span>
            </div>

            <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] uppercase sm:text-4xl">
              {t.info.titleA}{' '}
              <span className="font-mono text-accent-pink">
                <ScrambleText text={t.info.titleB} />
              </span>
            </h2>

            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              <div className="group border-l-2 border-accent-pink/30 pl-4 transition-colors duration-200 hover:border-accent-pink motion-safe:transition-transform motion-safe:hover:translate-x-1.5">
                <span className="font-mono text-xs text-accent-pink/70 transition-colors group-hover:text-accent-pink">
                  &gt; [SYS_NOTE_01]:
                </span>
                <p className="mt-1 font-light transition-colors group-hover:text-foreground/90">{t.info.p1}</p>
              </div>

              <div className="group border-l-2 border-accent-olive/40 pl-4 transition-colors duration-200 hover:border-accent-olive motion-safe:transition-transform motion-safe:hover:translate-x-1.5">
                <span className="font-mono text-xs text-accent-olive transition-colors group-hover:text-accent-olive">
                  &gt; [SYS_NOTE_02]:
                </span>
                <p className="mt-1 font-light transition-colors group-hover:text-foreground/90">{t.info.p2}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-muted/60">
              <span className="border border-foreground/10 bg-paper-2 px-2 py-0.5 transition-transform duration-150 motion-safe:hover:-translate-y-0.5">
                OS: <code className="font-mono text-accent-olive">Arch Linux</code>
              </span>
              <span className="border border-foreground/10 bg-paper-2 px-2 py-0.5 transition-transform duration-150 motion-safe:hover:-translate-y-0.5">
                IPC: <code className="font-mono text-accent-pink/80">UNIX Domain</code>
              </span>
              <span className="font-mono text-accent-olive/70">░▒▓█</span>
            </div>
          </motion.div>

          <DividerVertical />

          {/* Right Column: Protocols */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={containerVariants}
            className="flex flex-col justify-center space-y-6 md:space-y-8"
          >
            <div className="text-[11px] text-muted/50">
              {'//'} Operational protocols
            </div>

            {t.info.points.map((point, index) => {
              const meta = COLORS[index % COLORS.length];
              return (
                <motion.div
                  key={point.title}
                  variants={itemVariants}
                  className={`group relative border-l-2 border-foreground/10 pl-4 transition-colors duration-200 ${meta.borderColor} motion-safe:transition-transform motion-safe:hover:translate-x-2`}
                >
                  <span
                    className={`pointer-events-none absolute top-0 -left-[1px] flex h-2 w-2 -translate-x-1/2 -translate-y-1/2 items-center justify-center font-mono text-[9px] leading-none select-none ${meta.crossColor} opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-hover:scale-125 motion-safe:transition-transform`}
                    aria-hidden="true"
                  >
                    +
                  </span>

                  <h3 className="mb-1.5 flex items-center gap-2 font-mono text-sm font-semibold">
                    <span className={meta.indexColor}>
                      [0{index + 1}]
                    </span>
                    <span className={`${meta.color} ${meta.hoverColor} transition-colors`}>
                      {point.title}
                    </span>
                  </h3>
                  <p className="text-sm font-light leading-relaxed text-muted transition-colors group-hover:text-foreground/90">
                    {point.text}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Transmission Note / Core Directive */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="relative mt-12 border-2 border-foreground/10 bg-paper-2 p-6 font-mono transition-all duration-300 hover:border-accent-pink/40 hover:shadow-[0_0_24px_rgba(255,45,111,0.08)] sm:mt-16 sm:p-8"
        >
          <div className="pointer-events-none absolute -top-[2px] -left-[2px] h-2.5 w-2.5 border-t-2 border-l-2 border-accent-pink" aria-hidden="true" />
          <div className="pointer-events-none absolute -top-[2px] -right-[2px] h-2.5 w-2.5 border-t-2 border-r-2 border-accent-olive" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-2.5 w-2.5 border-b-2 border-l-2 border-accent-olive" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-2.5 w-2.5 border-b-2 border-r-2 border-accent-pink" aria-hidden="true" />

          <div className="mb-2 flex items-center justify-between text-[11px] text-muted/50">
            <span>{'//'} Transmission record</span>
            <span className="text-accent-olive">[0x7F_DIRECTIVE]</span>
          </div>
          <p className="font-sans text-sm font-light text-foreground/80 sm:text-base">
            &ldquo;{t.info.quote}&rdquo;
          </p>
        </motion.div>
      </div>
    </SectionContainer>
  );
}
