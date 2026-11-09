import type { ReactNode } from 'react';

export const GLOBAL_ERROR_STYLES = `
  :root {
    --background: #0a0f0a;
    --foreground: #f0ebe3;
    --accent-pink: #ff2d6f;
    --accent-olive: #4e824e;
    --muted: #8b9b8b;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { overflow-x: clip; }
  body {
    background: var(--background);
    color: var(--foreground);
    font-family: system-ui, -apple-system, sans-serif;
  }
  @keyframes scanline {
    0% { top: 0%; opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { top: 100%; opacity: 0; }
  }
`;

const COLORS = {
  background: 'var(--background)',
  foreground: 'var(--foreground)',
  accent: 'var(--accent-pink)',
  muted: 'var(--muted)',
  border: 'rgba(240,235,227,0.1)',
  cardBg: 'rgba(240,235,227,0.02)',
};

interface GlobalErrorShellProps {
  code: '404' | '500';
  title: string;
  description: ReactNode;
  terminal: ReactNode;
  action: ReactNode;
  digest?: string;
}

export default function GlobalErrorShell({
  code,
  title,
  description,
  terminal,
  action,
  digest,
}: GlobalErrorShellProps) {
  return (
    <section
      style={{
        position: 'relative',
        display: 'flex',
        minHeight: '100dvh',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '16px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          height: 2,
          width: '100%',
          background: 'rgba(255,45,111,0.1)',
          pointerEvents: 'none',
          animation: 'scanline 8s linear infinite',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 10,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          maxWidth: 512,
          width: '100%',
        }}
      >
        <h1
          style={{
            marginBottom: 8,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '-0.02em',
            color: COLORS.foreground,
            textTransform: 'uppercase',
          }}
        >
          {title}
        </h1>

        <div
          style={{
            marginBottom: 16,
            fontFamily: 'monospace',
            fontSize: 12,
            color: COLORS.accent,
          }}
        >
          [{code}]
        </div>

        <p
          style={{
            marginBottom: 32,
            maxWidth: 320,
            fontSize: 14,
            fontWeight: 300,
            lineHeight: 1.6,
            color: COLORS.muted,
          }}
        >
          {description}
        </p>

        <div
          style={{
            marginBottom: 32,
            width: '100%',
            maxWidth: 320,
            border: `2px solid ${COLORS.border}`,
            background: COLORS.cardBg,
            padding: 16,
            fontFamily: 'monospace',
            textAlign: 'left',
            fontSize: 12,
            borderRadius: 0,
          }}
        >
          <div style={{ color: COLORS.muted, lineHeight: 1.6 }}>
            {terminal}
            {digest && (
              <p style={{ opacity: 0.6 }}>
                digest: {digest}
              </p>
            )}
          </div>
        </div>

        {action}
      </div>
    </section>
  );
}
