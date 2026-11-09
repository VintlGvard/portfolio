'use client';

import Link from 'next/link';
import ErrorCard from '@/components/ui/ErrorCard';
import { useLang } from '@/lib/i18n';

export default function NotFoundView() {
  const { t } = useLang();

  return (
    <ErrorCard
      code="404"
      title={t.error.notFoundTitle}
      description={<>{t.error.notFoundDesc}</>}
      terminal={
        <>
          <p>
            <span className="text-accent-pink">$</span> navigate --to requested_route
          </p>
          <p className="text-accent-pink">
            &gt; [ERROR_ENOENT]: Route signature does not resolve in index
          </p>
          <p>
            <span className="text-accent-olive">&gt;</span> Fallback: Return to primary root node
            <span className="text-accent-pink motion-safe:animate-pulse"> _</span>
          </p>
        </>
      }
      action={
        <Link
          href="/"
          className="group relative inline-flex items-center gap-2 border border-accent-pink bg-accent-pink/10 px-6 py-2.5 font-mono text-xs font-semibold text-accent-pink transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-accent-pink hover:bg-accent-pink hover:text-paper hover:shadow-glow-pink-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink active:scale-95"
          style={{ borderRadius: '0' }}
        >
          <span className="transition-transform duration-200 group-hover:-translate-x-1">
            ←
          </span>
          <span>{t.error.notFoundAction}</span>
        </Link>
      }
    />
  );
}
