'use client';

import Navbar from '@/components/Navbar';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ClientCursorWrapper from '@/components/ui/ClientCursorWrapper';
import { useLang } from '@/lib/i18n';
import type { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { t } = useLang();

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[10000] focus:rounded focus:bg-[var(--foreground)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--background)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-pink)]"
      >
        {t.skipLink}
      </a>
      <LanguageSwitcher />
      <ClientCursorWrapper />
      <main id="main" className="relative z-10 pb-[80px]">
        {/* Continuous background cyber grid across all sections */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
          aria-hidden="true"
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
              backgroundSize: '80px 80px',
            }}
          />
        </div>
        {children}
      </main>
      <Navbar />
    </>
  );
}
