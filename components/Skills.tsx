'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion, type Variants } from 'motion/react';
import SectionContainer from '@/components/ui/SectionContainer';
import SectionHeader from '@/components/ui/SectionHeader';
import SkillFallbackGrid from '@/components/SkillFallbackGrid';
import ScrambleText from '@/components/ui/ScrambleText';
import { TechCloudErrorBoundary } from '@/components/TechCloudErrorBoundary';
import { useLang } from '@/lib/i18n';

const TechCloud = dynamic(() => import('@/components/TechCloud'), {
  ssr: false,
  loading: () => <SkillFallbackGrid />,
});

const TECH_CATEGORIES_META = [
  {
    color: 'bg-accent-pink',
    labelColor: 'text-accent-pink',
    branchColor: 'text-accent-pink/60',
  },
  {
    color: 'bg-accent-olive',
    labelColor: 'text-accent-olive',
    branchColor: 'text-accent-olive/80',
  },
  {
    color: 'bg-accent-pink/80',
    labelColor: 'text-accent-pink/90',
    branchColor: 'text-accent-pink/60',
  },
  {
    color: 'bg-accent-olive/80',
    labelColor: 'text-accent-olive/90',
    branchColor: 'text-accent-olive/80',
  },
] as const;

export default function Skills() {
  const { t } = useLang();
  const [loadCloud, setLoadCloud] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 28 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const stagger: Variants = {
    visible: { transition: { staggerChildren: 0.1 } },
  };

  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined')
      return;
    const el = boxRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setLoadCloud(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReducedMotion]);

  const showStaticGrid = prefersReducedMotion || !loadCloud;

  return (
    <SectionContainer
      id="skills"
      className="relative flex items-center overflow-hidden font-sans"
    >
      <div
        className="pointer-events-none absolute left-[2%] top-[10%] select-none"
        aria-hidden="true"
      >
        <motion.span
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="block font-mono text-[17vw] font-bold leading-none text-foreground/[0.012]"
        >
          01
        </motion.span>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <SectionHeader index="01" label={t.skills.header} />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Cybernetic Frame Viewport */}
          <motion.div
            ref={boxRef}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="group relative flex min-h-[250px] items-center justify-center overflow-hidden border-2 border-foreground/15 bg-paper-2 transition-all duration-300 hover:border-accent-pink/40 hover:shadow-[0_0_30px_rgba(255,45,111,0.08)] sm:min-h-[380px] md:min-h-[460px] lg:min-h-[520px]"
          >
            {/* Scanning line */}
            <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden [container-type:size]" aria-hidden="true">
              <div className="absolute h-[2px] w-full bg-gradient-to-r from-accent-pink/20 via-accent-olive/15 to-accent-pink/20 motion-safe:animate-scan" />
            </div>

            {/* Corner brackets */}
            <div className="absolute top-0 left-0 z-20 h-4 w-4 border-t-2 border-l-2 border-accent-pink" aria-hidden="true" />
            <div className="absolute top-0 right-0 z-20 h-4 w-4 border-t-2 border-r-2 border-accent-olive" aria-hidden="true" />
            <div className="absolute bottom-0 left-0 z-20 h-4 w-4 border-b-2 border-l-2 border-accent-olive" aria-hidden="true" />
            <div className="absolute bottom-0 right-0 z-20 h-4 w-4 border-b-2 border-r-2 border-accent-pink" aria-hidden="true" />

            {/* Viewport Top Telemetry Bar */}
            <div className="absolute top-2.5 left-3.5 z-20 flex items-center gap-2 text-[10px] text-muted/60" aria-hidden="true">
              <span className="h-1.5 w-1.5 motion-safe:animate-pulse bg-accent-olive" />
              <span>Nodes: <code className="font-mono text-accent-olive">32</code></span>
              <span className="text-foreground/20">|</span>
              <span>Projection: <code className="font-mono text-accent-pink/80">3D_SPHERE</code></span>
            </div>

            <div className="relative z-0 flex h-full w-full items-center justify-center">
              {showStaticGrid ? (
                <SkillFallbackGrid />
              ) : (
                <TechCloudErrorBoundary>
                  <Suspense fallback={<SkillFallbackGrid />}>
                    <TechCloud />
                  </Suspense>
                </TechCloudErrorBoundary>
              )}
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={stagger}
            className="flex flex-col justify-between gap-10 py-2"
          >
            <div className="space-y-8">
              <motion.div variants={fadeUp}>
                <h2 className="text-3xl font-bold leading-tight tracking-[-0.02em] uppercase sm:text-4xl">
                  {t.skills.titleA} <br />
                  <span className="font-mono font-medium text-accent-pink">
                    <ScrambleText text={t.skills.titleB} />
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-base font-light leading-relaxed text-muted sm:text-lg">
                  {t.skills.desc}
                </p>
              </motion.div>

              <div className="space-y-4 font-mono">
                {t.skills.categories.map((item, i) => {
                  const meta = TECH_CATEGORIES_META[i % TECH_CATEGORIES_META.length];
                  const isLast = i === t.skills.categories.length - 1;
                  const branch = isLast ? '└──' : '├──';

                  return (
                    <motion.div
                      key={item.label}
                      variants={fadeUp}
                      className="group flex items-start gap-3 transition-transform duration-200 motion-safe:hover:translate-x-1.5"
                    >
                      <span className={`${meta.branchColor} font-mono text-xs select-none`}>
                        {branch}
                      </span>
                      <div
                        className={`mt-1 h-2 w-2 ${meta.color}`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className={`text-xs ${meta.labelColor}`}>
                          {item.label}
                        </p>
                        <p className="text-sm font-medium tracking-tight text-foreground/80">
                          {item.tech}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            <motion.div
              variants={fadeUp}
              className="mt-4 space-y-3 border-l-2 border-accent-olive/40 bg-accent-olive/[0.05] p-5 font-mono text-xs sm:mt-8"
            >
              <div className="flex justify-between text-accent-olive">
                <span className="font-semibold">{t.skills.fitLabel}</span>
                <span className="text-foreground">{t.skills.fitValue}</span>
              </div>
              <div className="relative h-[2px] w-full overflow-hidden bg-foreground/10">
                <div className="absolute left-0 top-0 h-full w-full bg-gradient-to-r from-accent-pink via-accent-olive to-accent-pink motion-safe:animate-pulse" />
              </div>
              <p className="text-xs leading-tight text-muted/70 normal-case">
                {t.skills.fitNote}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SectionContainer>
  );
}
