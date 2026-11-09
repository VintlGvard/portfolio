'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ClientCursorWrapper from '@/components/ui/ClientCursorWrapper';
import type { ReactNode } from 'react';

const PREVIEW_LINKS = [
  { href: '/preview/loading', label: 'LOADER' },
  { href: '/preview/404', label: '404' },
  { href: '/preview/500', label: '500' },
];

export default function PreviewLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <LanguageSwitcher />
      <ClientCursorWrapper />

      {/* Floating Preview Switcher Bar */}
      <aside
        aria-label="Preview navigation"
        className="fixed bottom-4 left-1/2 z-[9999] -translate-x-1/2 flex items-center gap-1 border-2 border-foreground/15 bg-background/95 px-2 py-1.5 font-sans text-xs shadow-glow-pink-md backdrop-blur-md"
      >
        <span className="px-2 text-[10px] text-muted">
          Preview:
        </span>
        {PREVIEW_LINKS.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1 font-semibold transition-colors ${
                isActive
                  ? 'border border-accent-pink bg-accent-pink text-paper'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <span className="text-foreground/20">|</span>
        <Link
          href="/"
          className="px-2 py-1 text-muted transition-colors hover:text-accent-pink"
        >
          ← Main
        </Link>
      </aside>

      {children}
    </>
  );
}
