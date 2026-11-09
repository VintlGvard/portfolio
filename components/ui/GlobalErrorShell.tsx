import type { ReactNode } from 'react';

export const GLOBAL_ERROR_STYLES = `
  :root {
    --background: #0a0f0a;
    --foreground: #f0ebe3;
    --paper-2: #101610;
    --accent-pink: #ff2d6f;
    --accent-olive: #4e824e;
    --muted: #8b9b8b;
    --rule: rgba(240, 235, 227, 0.1);
    --rule-strong: rgba(240, 235, 227, 0.15);
    --watermark: rgba(240, 235, 227, 0.018);
    --laser: rgba(255, 45, 111, 0.5);
    --grid-line: rgba(255, 255, 255, 0.03);
    --text-dim: rgba(240, 235, 227, 0.8);
    --text-dimmer: rgba(240, 235, 227, 0.2);
    --rule-subtle: rgba(240, 235, 227, 0.06);
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    overflow-x: clip;
    background: var(--background);
    color: var(--foreground);
    font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  }
  @keyframes scanline {
    0% { transform: translateY(-100%); }
    100% { transform: translateY(1000%); }
  }
  .cyber-grid {
    background-image: 
      linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
      linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
    background-size: 80px 80px;
  }
`;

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
      className="cyber-grid"
      style={{
        position: 'relative',
        display: 'flex',
        minHeight: '100dvh',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        padding: '24px',
        backgroundColor: 'var(--background)',
        color: 'var(--foreground)',
      }}
    >
      {/* Background Watermark Code */}
      <div
        style={{
          position: 'absolute',
          userSelect: 'none',
          pointerEvents: 'none',
          fontSize: '24vw',
          fontWeight: 900,
          color: 'var(--watermark)',
          fontFamily: 'monospace',
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        {code}
      </div>

      {/* Laser scan line */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          height: 2,
          width: '100%',
          background: 'linear-gradient(to right, transparent, var(--laser), transparent)',
          pointerEvents: 'none',
          animation: 'scanline 8s linear infinite',
        }}
        aria-hidden="true"
      />

      {/* Main HUD Card */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: 520,
          border: '2px solid var(--rule-strong)',
          background: 'var(--paper-2)',
          padding: 32,
          fontFamily: 'monospace',
        }}
      >
        {/* Tactical Corner Brackets */}
        <div style={{ position: 'absolute', top: -2, left: -2, width: 14, height: 14, borderTop: '2px solid var(--accent-pink)', borderLeft: '2px solid var(--accent-pink)' }} />
        <div style={{ position: 'absolute', top: -2, right: -2, width: 14, height: 14, borderTop: '2px solid var(--accent-olive)', borderRight: '2px solid var(--accent-olive)' }} />
        <div style={{ position: 'absolute', bottom: -2, left: -2, width: 14, height: 14, borderBottom: '2px solid var(--accent-olive)', borderLeft: '2px solid var(--accent-olive)' }} />
        <div style={{ position: 'absolute', bottom: -2, right: -2, width: 14, height: 14, borderBottom: '2px solid var(--accent-pink)', borderRight: '2px solid var(--accent-pink)' }} />

        {/* HUD Header Bar */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid var(--rule)',
            paddingBottom: 12,
            marginBottom: 20,
            fontSize: 11,
            color: 'var(--muted)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ display: 'inline-block', width: 6, height: 6, background: 'var(--accent-pink)' }} />
            <span style={{ fontWeight: 600, color: 'var(--foreground)' }}>CRITICAL_FAULT</span>
            <span style={{ color: 'var(--text-dimmer)' }}>|</span>
            <span style={{ color: 'var(--accent-pink)' }}>[0x{code}_PANIC]</span>
          </div>
          <span style={{ color: 'var(--accent-olive)' }}>[EMERGENCY_SHELL]</span>
        </div>

        {/* Title & Description */}
        <div style={{ textAlign: 'left', marginBottom: 20 }}>
          <div style={{ fontSize: 12, color: 'var(--accent-pink)', marginBottom: 8 }}>
            STATUS_CODE: <span style={{ fontWeight: 'bold' }}>{code}</span>
          </div>
          <h1
            style={{
              fontSize: 22,
              fontWeight: 700,
              textTransform: 'uppercase',
              color: 'var(--foreground)',
              marginBottom: 12,
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {title}
          </h1>
          <div
            style={{
              fontSize: 14,
              fontWeight: 300,
              lineHeight: 1.6,
              color: 'var(--muted)',
              fontFamily: 'system-ui, sans-serif',
            }}
          >
            {description}
          </div>
        </div>

        {/* Terminal Box */}
        <div
          style={{
            border: '1px solid var(--rule-strong)',
            background: 'var(--background)',
            padding: 16,
            fontSize: 12,
            lineHeight: 1.6,
            color: 'var(--text-dim)',
            marginBottom: 24,
            textAlign: 'left',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              borderBottom: '1px solid var(--rule)',
              paddingBottom: 8,
              marginBottom: 10,
              fontSize: 10,
              color: 'var(--muted)',
            }}
          >
            <span>tty0 // core_dump</span>
            <span>SIG_FAULT</span>
          </div>
          {terminal}
          {digest && (
            <div style={{ marginTop: 8, paddingTop: 6, borderTop: '1px solid var(--rule-subtle)', fontSize: 10, color: 'var(--muted)' }}>
              digest: <code style={{ color: 'var(--accent-olive)' }}>{digest}</code>
            </div>
          )}
        </div>

        <div>{action}</div>
      </div>
    </section>
  );
}
