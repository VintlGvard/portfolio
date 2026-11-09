'use client';

import { useEffect } from 'react';
import ErrorCard from '@/components/ui/ErrorCard';
import { useLang } from '@/lib/i18n';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLang();

  useEffect(() => {
    if (error.digest !== '0x7F_CRITICAL_PANIC_PREVIEW') {
      console.error('[App Error]', error);
    }
  }, [error]);

  return (
    <ErrorCard
      code="500"
      title={t.error.crashTitle}
      description={<>{t.error.crashDesc}</>}
      terminal={
        <>
          <p>
            <span className="text-accent-pink">!</span> FatalException: Runtime panic in component pipeline
          </p>
          <p className="text-muted">
            &gt; Core dump captured. State recovery sequence standby.
          </p>
        </>
      }
      digest={error.digest}
      action={
        <button
          type="button"
          onClick={() => reset()}
          className="group relative inline-flex cursor-pointer items-center gap-2 border border-accent-pink bg-accent-pink/10 px-6 py-2.5 font-mono text-xs font-semibold text-accent-pink transition-[color,background-color,border-color,box-shadow] duration-200 hover:border-accent-pink hover:bg-accent-pink hover:text-paper hover:shadow-glow-pink-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-pink active:scale-95"
          style={{ borderRadius: '0' }}
        >
          <span className="transition-transform duration-300 group-hover:rotate-180">
            ↻
          </span>
          <span>{t.error.crashAction}</span>
        </button>
      }
    />
  );
}
