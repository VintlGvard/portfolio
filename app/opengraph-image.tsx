import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const COLORS = {
  background: '#0a0f0a',
  foreground: '#f0ebe3',
  accent: '#ff2d6f',
  muted: '#8b9b8b',
};

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          width: '100%',
          height: '100%',
          backgroundColor: COLORS.background,
          color: COLORS.foreground,
          fontFamily: 'system-ui, sans-serif',
          padding: '80px',
        }}
      >
        <div
          style={{
            fontFamily: 'monospace',
            fontSize: 28,
            letterSpacing: '0.1em',
            color: COLORS.accent,
            marginBottom: 24,
          }}
        >
          VINTLGVARD
        </div>
        <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1 }}>
          Vitaliy Smirnov
        </div>
        <div style={{ fontSize: 62, fontWeight: 800, lineHeight: 1.3 }}>
          Fullstack product engineer
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 26,
            color: COLORS.muted,
          }}
        >
          Web apps and developer tools with TypeScript and Go
        </div>
      </div>
    ),
    { ...size },
  );
}
