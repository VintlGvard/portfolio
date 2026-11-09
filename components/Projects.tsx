'use client';

import { motion, useReducedMotion, type Variants } from 'motion/react';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import ArrowIcon from '@/components/ui/ArrowIcon';
import ScrambleText from '@/components/ui/ScrambleText';
import { PROJECTS, type Project } from '@/lib/projects';
import { useLang } from '@/lib/i18n';

export default function Projects() {
  const { lang, t } = useLang();
  const prefersReducedMotion = useReducedMotion();

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.05,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] },
    },
  };

  return (
    <SectionContainer id="projects" className="relative overflow-hidden">
      <div
        className="pointer-events-none absolute right-[4%] top-[5%] select-none"
        aria-hidden="true"
      >
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="block font-mono text-[21vw] font-bold leading-none text-foreground/[0.012]"
        >
          02
        </motion.span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <SectionHeader index="02" label={t.projects.header} />
        </div>

        <motion.h2
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-3xl font-bold tracking-[-0.03em] uppercase sm:mb-16 sm:text-5xl"
        >
          {t.projects.titleA}{' '}
          <span className="font-mono font-medium text-accent-pink">
            <ScrambleText text={t.projects.titleB} />
          </span>
        </motion.h2>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={containerVariants}
          className="flex flex-col border-t-2 border-foreground/15"
        >
          {PROJECTS.map((p: Project, idx: number) => {
            const isExternal = p.link.startsWith('http');
            const isPlaceholder = p.link === '#';

            return (
              <motion.div
                key={p.id}
                variants={itemVariants}
                className={`group relative border-b-2 border-foreground/15 py-8 transition-all duration-200 motion-safe:hover:translate-x-2 md:py-10 ${
                  !isPlaceholder ? 'cursor-pointer hover:border-accent-pink/50 hover:shadow-[0_0_24px_rgba(255,45,111,0.06)]' : ''
                }`}
              >
                {/* Corner crosshairs on hover */}
                <span
                  className="pointer-events-none absolute top-0 left-0 flex h-3 w-3 -translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  +
                </span>
                <span
                  className="pointer-events-none absolute top-0 right-0 flex h-3 w-3 translate-x-1/2 -translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  +
                </span>
                <span
                  className="pointer-events-none absolute bottom-0 left-0 flex h-3 w-3 -translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-olive opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  +
                </span>
                <span
                  className="pointer-events-none absolute bottom-0 right-0 flex h-3 w-3 translate-x-1/2 translate-y-1/2 items-center justify-center select-none font-mono text-[10px] leading-none text-accent-pink opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                >
                  +
                </span>

                {/* Subtle cyber background fill on hover */}
                <div
                  className="pointer-events-none absolute inset-0 z-0 bg-accent-pink/[0.02] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4 sm:gap-6">
                    <div className="flex flex-col items-center">
                      <span
                        className={`border px-1.5 py-0.5 font-mono text-xs font-semibold transition-colors duration-200 ${
                          idx % 2 === 0
                            ? 'border-accent-pink/30 bg-paper-2 text-accent-pink group-hover:border-accent-pink group-hover:bg-accent-pink group-hover:text-paper'
                            : 'border-accent-olive/40 bg-paper-2 text-accent-olive group-hover:border-accent-olive group-hover:bg-accent-olive group-hover:text-paper'
                        }`}
                      >
                        [{p.id}]
                      </span>
                      <span
                        className={`mt-1 hidden font-mono text-[8px] sm:block ${
                          idx % 2 === 0
                            ? 'text-muted/30 group-hover:text-accent-pink/60'
                            : 'text-muted/30 group-hover:text-accent-olive/70'
                        }`}
                        aria-hidden="true"
                      >
                        ░▒▓
                      </span>
                    </div>

                    <div className="space-y-3">
                      <h3 className="flex flex-wrap items-center gap-3 text-2xl font-medium tracking-[-0.02em] transition-colors duration-200 group-hover:text-accent-pink sm:text-3xl">
                        {isPlaceholder ? (
                          <span>{p.title[lang]}</span>
                        ) : (
                          <a
                            href={p.link}
                            {...(isExternal
                              ? { target: '_blank', rel: 'noopener noreferrer' }
                              : {})}
                            aria-label={`${t.projects.openProject} «${p.title[lang]}»${isExternal ? ` ${t.projects.external}` : ''}`}
                            className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-pink active:opacity-80"
                          >
                            <ScrambleText text={p.title[lang]} />
                          </a>
                        )}
                        {p.status === 'in_progress' ? (
                          <span className="inline-flex items-center gap-1.5 border border-accent-olive/60 bg-accent-olive/15 px-2.5 py-0.5 text-xs text-foreground/90">
                            <span className="h-1.5 w-1.5 bg-accent-olive motion-safe:animate-pulse" aria-hidden="true" />
                            <code className="font-mono text-xs text-accent-olive">{t.projects.inProgressBadge}</code>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 border border-foreground/15 bg-paper-2 px-2.5 py-0.5 text-xs text-foreground/90 transition-colors group-hover:border-accent-pink/40">
                            <span className="h-1.5 w-1.5 bg-accent-pink motion-safe:animate-pulse" aria-hidden="true" />
                            <code className="font-mono text-xs text-accent-pink">LIVE</code>
                          </span>
                        )}
                      </h3>

                      <p className="max-w-xl text-sm font-light leading-relaxed text-muted transition-colors group-hover:text-foreground/90">
                        {p.desc[lang]}
                      </p>

                      {/* Secondary Action Links */}
                      {p.secondaryLinks && p.secondaryLinks.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2.5 pt-1">
                          {p.secondaryLinks.map((s) => (
                            <a
                              key={s.href}
                              href={s.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`group/btn relative z-20 inline-flex items-center border bg-paper-2 px-3 py-1 font-mono text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 motion-safe:transition-transform active:opacity-80 ${
                                idx % 2 === 0
                                  ? 'border-foreground/20 text-foreground/80 hover:border-accent-pink hover:bg-accent-pink hover:text-paper'
                                  : 'border-foreground/20 text-foreground/80 hover:border-accent-olive hover:bg-accent-olive hover:text-paper'
                              }`}
                            >
                              {s.label[lang]}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 self-start md:self-center">
                    <div className="flex flex-col items-start font-mono text-xs md:items-end">
                      <span className="mb-0.5 text-[10px] text-muted/50">
                        {'//'} {t.projects.stack}
                      </span>
                      <span className="text-muted/80 transition-colors group-hover:text-foreground">
                        {p.tech}
                      </span>
                    </div>

                    {!isPlaceholder && (
                      <div
                        aria-hidden="true"
                        className="text-accent-pink opacity-25 motion-safe:transition-transform motion-safe:transition-opacity duration-200 rotate-45 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 group-hover:rotate-0 group-hover:opacity-100"
                      >
                        <ArrowIcon />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </SectionContainer>
  );
}
