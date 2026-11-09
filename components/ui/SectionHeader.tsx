'use client';

import { motion, useReducedMotion } from 'motion/react';

interface SectionHeaderProps {
  index: string;
  label: string;
  className?: string;
}

export default function SectionHeader({
  index,
  label,
  className = '',
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 flex items-center gap-3 sm:mb-16 ${className}`}
    >
      <div className="flex items-center gap-1.5 font-mono text-xs text-accent-pink sm:text-sm">
        <span className="text-muted/40">{'//'}</span>
        <span className="border border-accent-pink/30 bg-accent-pink/[0.05] px-1.5 py-0.5 shadow-[0_0_10px_rgba(255,45,111,0.15)]">
          {index}
        </span>
      </div>
      <div className="relative flex-1">
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          style={{ originX: 0 }}
          className="h-[1px] w-full bg-foreground/15"
        />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 font-mono text-[9px] text-foreground/20">
          +
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs text-muted">
        <span className="font-mono text-muted/40">[</span>
        <span className="font-mono font-medium text-foreground/90">{label}</span>
        <span className="font-mono text-muted/40">]</span>
        <span className="ml-1 hidden font-mono text-[10px] text-accent-pink/50 sm:inline">
          ░▒▓
        </span>
      </div>
    </motion.div>
  );
}
