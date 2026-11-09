import type { ReactNode } from 'react';

interface SectionContainerProps {
  id?: string;
  className?: string;
  children: ReactNode;
}

export default function SectionContainer({
  id,
  className = '',
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={`relative min-h-[80dvh] bg-background px-4 py-16 text-foreground sm:px-8 sm:py-20 md:min-h-dvh md:py-24 ${className}`}
    >
      {/* Background cyber grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.025]" aria-hidden="true">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      {/* Industrial corner crosshairs */}
      <div
        className="pointer-events-none absolute top-3 left-3 select-none font-mono text-[10px] text-foreground/20 sm:top-5 sm:left-5"
        aria-hidden="true"
      >
        + [0x{id?.slice(0, 2).toUpperCase() || 'FF'}]
      </div>
      <div
        className="pointer-events-none absolute top-3 right-3 select-none font-mono text-[10px] text-foreground/20 sm:top-5 sm:right-5"
        aria-hidden="true"
      >
        +
      </div>
      <div
        className="pointer-events-none absolute bottom-3 left-3 select-none font-mono text-[10px] text-foreground/20 sm:bottom-5 sm:left-5"
        aria-hidden="true"
      >
        +
      </div>
      <div
        className="pointer-events-none absolute bottom-3 right-3 select-none font-mono text-[10px] text-foreground/20 sm:bottom-5 sm:right-5"
        aria-hidden="true"
      >
        +
      </div>

      {children}
    </section>
  );
}
