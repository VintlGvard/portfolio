'use client';

interface AsciiTickerProps {
  className?: string;
  variant?: 'primary' | 'subtle' | 'olive';
}

const STREAM = [
  '0x7F_READY',
  'SYS:RUNNING',
  'MEM:14.4MB',
  'LAT:45.3µs',
  'NET:SOCKET_IPC',
  '░▒▓█',
  'ARCH:X86_64',
  'DIFF:2.66ms',
  'CGO:0',
  'AST:ZERO_ALLOC',
  'RING_BUF:450K/S',
  '▓▒░',
  'SCHED:LOCK_FREE',
  'ROOT:VERIFIED',
  'PKG:GO.DEV',
  '0xDEADBEEF',
];

export default function AsciiTicker({
  className = '',
  variant = 'subtle',
}: AsciiTickerProps) {
  const content = STREAM.join('  //  ');
  const loopItem = `${content}  //  `;

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden select-none border-y border-foreground/10 py-1.5 font-mono text-[10px] sm:text-xs ${
        variant === 'primary'
          ? 'bg-accent-pink/[0.04] text-accent-pink'
          : variant === 'olive'
            ? 'bg-accent-olive/[0.08] text-accent-olive'
            : 'bg-paper-2 text-muted/60'
      } ${className}`}
    >
      <div className="flex w-max motion-safe:animate-marquee whitespace-nowrap hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]">
        <span className="mr-8">{loopItem}</span>
        <span>{loopItem}</span>
      </div>
    </div>
  );
}
