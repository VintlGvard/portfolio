import type { Metadata } from 'next';
import GlobalErrorShell, {
  GLOBAL_ERROR_STYLES,
} from '@/components/ui/GlobalErrorShell';

export const metadata: Metadata = {
  metadataBase: new URL('https://vintlgvard.com'),
  title: '404 — Page Not Found | VintlGvard',
};

const LINK: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 0,
  border: '2px solid rgba(240,235,227,0.1)',
  background: 'rgba(240,235,227,0.03)',
  padding: '10px 20px',
  fontFamily: 'system-ui, sans-serif',
  fontSize: 13,
  color: 'var(--muted)',
  textDecoration: 'none',
};

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <head>
        <style>{GLOBAL_ERROR_STYLES}</style>
      </head>
      <body>
        <GlobalErrorShell
          code="404"
          title="Page not found"
          description={
            <>
              The requested route does not exist or has been moved.
              <br />
              Try going back home.
              <br />
              <span style={{ color: 'var(--muted)' }}>
                Маршрут не найден. Вернитесь на главную.
              </span>
            </>
          }
          terminal={
            <>
              <p>
                <span style={{ color: 'var(--accent-pink)' }}>$</span>{' '}
                navigate --to requested_page
              </p>
              <p style={{ color: 'var(--accent-pink)', opacity: 0.8 }}>
                {'>'} Error: ENOENT — route not found
              </p>
              <p>
                <span style={{ color: 'var(--accent-pink)' }}>$</span>{' '}
                navigate --to _
              </p>
            </>
          }
          action={
            <a href="/" style={LINK}>
              <span>←</span>
              <span>Home / На главную</span>
            </a>
          }
        />
      </body>
    </html>
  );
}
