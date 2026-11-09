'use client';

import { useEffect, useRef, useState } from 'react';
import { useMskTime } from '@/lib/time';

type ShapeType = 'torus' | 'tesseract' | 'wave' | 'helix';

const DENSITY = ' .:-=+*#%@';

export default function AsciiSculpture() {
  const preRef = useRef<HTMLPreElement>(null);
  const [shape, setShape] = useState<ShapeType>('tesseract');
  const [fps, setFps] = useState<number>(60);
  const [angles, setAngles] = useState({ ax: 0, ay: 0 });
  const mskTime = useMskTime();

  const rotRef = useRef({
    A: 0.4,
    B: 0.6,
    speedA: 0.018,
    speedB: 0.024,
    targetSpeedA: 0.018,
    targetSpeedB: 0.024,
  });

  useEffect(() => {
    const pre = preRef.current;
    if (!pre) return;

    let animId = 0;
    const rot = rotRef.current;

    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = mql.matches;

    const W = 52;
    const H = 26;

    let frameCount = 0;
    let lastFpsTime = performance.now();

    // Helper: draw line in ASCII buffer using Bresenham
    const drawLine = (
      buf: string[],
      zBuf: number[],
      x0: number,
      y0: number,
      z0: number,
      x1: number,
      y1: number,
      z1: number,
      char: string
    ) => {
      const dx = Math.abs(x1 - x0);
      const dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1;
      const sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;

      const totalDist = Math.hypot(x1 - x0, y1 - y0) || 1;
      let curDist = 0;

      while (true) {
        if (x0 >= 0 && x0 < W && y0 >= 0 && y0 < H) {
          const idx = x0 + y0 * W;
          const interpZ = z0 + (z1 - z0) * (curDist / totalDist);
          if (interpZ > zBuf[idx]) {
            zBuf[idx] = interpZ;
            buf[idx] = char;
          }
        }

        if (x0 === x1 && y0 === y1) break;
        const e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          x0 += sx;
        }
        if (e2 < dx) {
          err += dx;
          y0 += sy;
        }
        curDist++;
      }
    };

    // 1. Torus projection (donut.c)
    const renderTorus = (): string => {
      const b: string[] = new Array(W * H).fill(' ');
      const z: number[] = new Array(W * H).fill(0);

      const R1 = 1;
      const R2 = 2.2;
      const K2 = 5;
      const K1 = (W * K2 * 2.8) / (8 * (R1 + R2));

      const sinA = Math.sin(rot.A);
      const cosA = Math.cos(rot.A);
      const sinB = Math.sin(rot.B);
      const cosB = Math.cos(rot.B);

      for (let theta = 0; theta < 6.28; theta += 0.09) {
        const costheta = Math.cos(theta);
        const sintheta = Math.sin(theta);

        for (let phi = 0; phi < 6.28; phi += 0.04) {
          const cosphi = Math.cos(phi);
          const sinphi = Math.sin(phi);

          const circlex = R2 + R1 * costheta;
          const circley = R1 * sintheta;

          const x =
            circlex * (cosB * cosphi + sinA * sinB * sinphi) -
            circley * cosA * sinB;
          const y =
            circlex * (sinB * cosphi - sinA * cosB * sinphi) +
            circley * cosA * cosB;
          const zCoord = K2 + cosA * circlex * sinphi + circley * sinA;
          const ooz = 1 / zCoord;

          const xp = Math.floor(W / 2 + K1 * ooz * x);
          const yp = Math.floor(H / 2 - K1 * ooz * y * 0.52);

          const L =
            cosphi * costheta * sinB -
            cosA * costheta * sinphi -
            sinA * sintheta +
            cosB * (cosA * sintheta - costheta * sinA * sinphi);

          if (L > 0 && xp >= 0 && xp < W && yp >= 0 && yp < H) {
            const idx = xp + yp * W;
            if (ooz > z[idx]) {
              z[idx] = ooz;
              const lumIdx = Math.floor(L * 8);
              const charIdx = Math.max(0, Math.min(DENSITY.length - 1, lumIdx));
              b[idx] = DENSITY[charIdx];
            }
          }
        }
      }

      let res = '';
      for (let r = 0; r < H; r++) {
        res += b.slice(r * W, (r + 1) * W).join('') + '\n';
      }
      return res;
    };

    // 2. 4D Hypercube (Tesseract) Wireframe
    const renderTesseract = (): string => {
      const b: string[] = new Array(W * H).fill(' ');
      const z: number[] = new Array(W * H).fill(-999);

      // 16 4D vertices
      const verts4D: number[][] = [];
      for (let i = 0; i < 16; i++) {
        verts4D.push([
          (i & 1 ? 1 : -1) * 1.3,
          (i & 2 ? 1 : -1) * 1.3,
          (i & 4 ? 1 : -1) * 1.3,
          (i & 8 ? 1 : -1) * 1.3,
        ]);
      }

      // Rotate in 4D: planes XW and YZ
      const theta = rot.A * 0.7;
      const phi = rot.B * 0.7;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);

      const proj3D: { x: number; y: number; z: number }[] = [];
      const d4 = 3.2; // 4D camera distance

      for (const [x, y, zCoord, w] of verts4D) {
        // Rotate XW
        const x1 = x * cosT - w * sinT;
        const w1 = x * sinT + w * cosT;
        // Rotate YZ
        const y1 = y * cosP - zCoord * sinP;
        const z1 = y * sinP + zCoord * cosP;

        // 4D to 3D perspective projection
        const factor = 1 / (d4 - w1);
        proj3D.push({
          x: x1 * factor,
          y: y1 * factor,
          z: z1 * factor,
        });
      }

      // 3D rotation with rot.A, rot.B
      const sinA = Math.sin(rot.A * 0.5);
      const cosA = Math.cos(rot.A * 0.5);
      const sinB = Math.sin(rot.B * 0.5);
      const cosB = Math.cos(rot.B * 0.5);

      const proj2D: { x: number; y: number; z: number }[] = [];
      const K2 = 3.8;
      const K1 = W * 1.6;

      for (const p of proj3D) {
        const xRot = p.x * cosB + p.z * sinB;
        const yRot = p.x * sinA * sinB + p.y * cosA - p.z * sinA * cosB;
        const zRot = -p.x * cosA * sinB + p.y * sinA + p.z * cosA * cosB + K2;
        const ooz = 1 / zRot;

        proj2D.push({
          x: Math.floor(W / 2 + K1 * ooz * xRot),
          y: Math.floor(H / 2 - K1 * ooz * yRot * 0.52),
          z: ooz,
        });
      }

      // Draw 32 hypercube edges (connecting vertices differing by 1 bit)
      for (let i = 0; i < 16; i++) {
        for (let bit = 1; bit < 16; bit <<= 1) {
          const j = i ^ bit;
          if (i < j) {
            const p1 = proj2D[i];
            const p2 = proj2D[j];
            const isHyper = bit === 8;
            drawLine(
              b,
              z,
              p1.x,
              p1.y,
              p1.z,
              p2.x,
              p2.y,
              p2.z,
              isHyper ? ':' : '#'
            );
          }
        }
      }

      // Mark vertices
      for (const p of proj2D) {
        if (p.x >= 0 && p.x < W && p.y >= 0 && p.y < H) {
          const idx = p.x + p.y * W;
          b[idx] = '@';
        }
      }

      let res = '';
      for (let r = 0; r < H; r++) {
        res += b.slice(r * W, (r + 1) * W).join('') + '\n';
      }
      return res;
    };

    // 3. 3D Wavefield (Parametric ripple surface)
    const renderWave = (): string => {
      const b: string[] = new Array(W * H).fill(' ');
      const z: number[] = new Array(W * H).fill(-999);

      const sinA = Math.sin(0.65);
      const cosA = Math.cos(0.65);
      const sinB = Math.sin(rot.B * 0.4);
      const cosB = Math.cos(rot.B * 0.4);
      const t = rot.A * 1.2;

      const size = 3.2;
      const step = 0.28;
      const K2 = 5.2;
      const K1 = W * 1.8;

      for (let gx = -size; gx <= size; gx += step) {
        for (let gy = -size; gy <= size; gy += step) {
          const dist = Math.hypot(gx, gy);
          const gz = Math.sin(dist * 2.2 - t) * 0.6 / (1 + dist * 0.4);

          const x = gx * cosB + gy * sinB;
          const y = gx * sinA * sinB + gz * cosA - gy * sinA * cosB;
          const zCoord = -gx * cosA * sinB + gz * sinA + gy * cosA * cosB + K2;
          const ooz = 1 / zCoord;

          const xp = Math.floor(W / 2 + K1 * ooz * x);
          const yp = Math.floor(H / 2 - K1 * ooz * y * 0.52);

          if (xp >= 0 && xp < W && yp >= 0 && yp < H) {
            const idx = xp + yp * W;
            if (ooz > z[idx]) {
              z[idx] = ooz;
              const lum = (gz + 0.6) / 1.2;
              const charIdx = Math.max(
                0,
                Math.min(DENSITY.length - 1, Math.floor(lum * DENSITY.length))
              );
              b[idx] = DENSITY[charIdx];
            }
          }
        }
      }

      let res = '';
      for (let r = 0; r < H; r++) {
        res += b.slice(r * W, (r + 1) * W).join('') + '\n';
      }
      return res;
    };

    // 4. DNA Double Helix
    const renderHelix = (): string => {
      const b: string[] = new Array(W * H).fill(' ');
      const z: number[] = new Array(W * H).fill(-999);

      const sinA = Math.sin(rot.A * 0.4);
      const cosA = Math.cos(rot.A * 0.4);
      const sinB = Math.sin(rot.B * 0.6);
      const cosB = Math.cos(rot.B * 0.6);

      const K2 = 4.5;
      const K1 = W * 1.7;
      const len = 3.6;

      for (let u = -len; u <= len; u += 0.12) {
        const angle = u * 2.2 + rot.A;
        const r = 1.1;

        // Strand 1
        const x1 = Math.cos(angle) * r;
        const y1 = u;
        const z1 = Math.sin(angle) * r;

        // Strand 2
        const x2 = Math.cos(angle + Math.PI) * r;
        const y2 = u;
        const z2 = Math.sin(angle + Math.PI) * r;

        const project = (px: number, py: number, pz: number) => {
          const rx = px * cosB + pz * sinB;
          const ry = px * sinA * sinB + py * cosA - pz * sinA * cosB;
          const rz = -px * cosA * sinB + py * sinA + pz * cosA * cosB + K2;
          const ooz = 1 / rz;
          return {
            xp: Math.floor(W / 2 + K1 * ooz * rx),
            yp: Math.floor(H / 2 - K1 * ooz * ry * 0.52),
            ooz,
          };
        };

        const pt1 = project(x1, y1, z1);
        const pt2 = project(x2, y2, z2);

        // Draw nucleotide bridge every few steps
        if (Math.abs(Math.round(u * 10) % 4) === 0) {
          drawLine(b, z, pt1.xp, pt1.yp, pt1.ooz, pt2.xp, pt2.yp, pt2.ooz, '=');
        }

        if (pt1.xp >= 0 && pt1.xp < W && pt1.yp >= 0 && pt1.yp < H) {
          const idx = pt1.xp + pt1.yp * W;
          if (pt1.ooz > z[idx]) {
            z[idx] = pt1.ooz;
            b[idx] = '@';
          }
        }
        if (pt2.xp >= 0 && pt2.xp < W && pt2.yp >= 0 && pt2.yp < H) {
          const idx = pt2.xp + pt2.yp * W;
          if (pt2.ooz > z[idx]) {
            z[idx] = pt2.ooz;
            b[idx] = '%';
          }
        }
      }

      let res = '';
      for (let r = 0; r < H; r++) {
        res += b.slice(r * W, (r + 1) * W).join('') + '\n';
      }
      return res;
    };

    const loop = (now: number) => {
      // FPS counter
      frameCount++;
      if (now - lastFpsTime >= 500) {
        setFps(Math.round((frameCount * 1000) / (now - lastFpsTime)));
        frameCount = 0;
        lastFpsTime = now;
      }

      rot.speedA += (rot.targetSpeedA - rot.speedA) * 0.05;
      rot.speedB += (rot.targetSpeedB - rot.speedB) * 0.05;

      rot.A += rot.speedA;
      rot.B += rot.speedB;

      // Update telemetry state throttled
      if (frameCount % 6 === 0) {
        setAngles({
          ax: Math.round(((rot.A % (Math.PI * 2)) * 180) / Math.PI),
          ay: Math.round(((rot.B % (Math.PI * 2)) * 180) / Math.PI),
        });
      }

      let output = '';
      if (shape === 'torus') output = renderTorus();
      else if (shape === 'tesseract') output = renderTesseract();
      else if (shape === 'wave') output = renderWave();
      else if (shape === 'helix') output = renderHelix();

      pre.textContent = output;

      if (!isReduced) {
        animId = requestAnimationFrame(loop);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = pre.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (window.innerWidth / 2);
      const dy = (e.clientY - cy) / (window.innerHeight / 2);

      rot.targetSpeedA = 0.012 + dy * 0.035;
      rot.targetSpeedB = 0.018 + dx * 0.045;
    };

    const handleMouseLeave = () => {
      rot.targetSpeedA = 0.018;
      rot.targetSpeedB = 0.024;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    if (isReduced) {
      pre.textContent = renderTorus();
    } else {
      animId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [shape]);

  const shapes: { key: ShapeType; label: string }[] = [
    { key: 'tesseract', label: 'TESSERACT' },
    { key: 'torus', label: 'TORUS' },
    { key: 'wave', label: 'WAVE' },
    { key: 'helix', label: 'HELIX' },
  ];

  return (
    <div className="relative flex w-full flex-col overflow-hidden border-2 border-foreground/10 bg-paper-2 p-3 font-mono select-none sm:p-5">
      {/* Corner crosshairs */}
      <div className="pointer-events-none absolute -top-[2px] -left-[2px] h-3 w-3 border-t-2 border-l-2 border-accent-pink" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-[2px] -right-[2px] h-3 w-3 border-t-2 border-r-2 border-accent-olive" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-[2px] -left-[2px] h-3 w-3 border-b-2 border-l-2 border-accent-olive" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-[2px] -right-[2px] h-3 w-3 border-b-2 border-r-2 border-accent-pink" aria-hidden="true" />

      {/* Top HUD: Title + Mode Selectors */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-foreground/10 pb-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 motion-safe:animate-pulse bg-accent-pink" />
          <span className="text-[11px] text-muted">ASCII Wireframe</span>
        </div>

        <div className="flex items-center gap-1.5">
          {shapes.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setShape(s.key)}
              className={`cursor-pointer px-2.5 py-1 text-xs font-medium transition-[color,background-color,border-color,box-shadow,transform] duration-200 focus-visible:outline-2 focus-visible:outline-accent-pink active:scale-95 disabled:opacity-50 ${
                shape === s.key
                  ? 'border border-accent-pink bg-accent-pink text-paper shadow-glow-pink-nav'
                  : 'border border-foreground/15 bg-paper-2 text-muted hover:border-accent-pink/60 hover:text-foreground'
              }`}
              aria-label={`Switch shape to ${s.label}`}
            >
              <code>{s.label}</code>
            </button>
          ))}
        </div>
      </div>

      {/* 3D ASCII Canvas Viewport */}
      <div className="flex items-center justify-center py-2">
        <pre
          ref={preRef}
          aria-hidden="true"
          suppressHydrationWarning
          className="max-w-full overflow-hidden text-center font-mono text-[9px] leading-[10px] tracking-[0.03em] text-accent-pink/90 sm:text-[11px] sm:leading-[12px] md:text-[12px] md:leading-[13px]"
        />
      </div>

      {/* Bottom HUD: Live Telemetry telemetry */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-foreground/10 pt-2 text-[10px] text-muted/60">
        <div className="flex items-center gap-3">
          <span className="text-accent-olive">
            θ: [{angles.ax}°, {angles.ay}°]
          </span>
          <span className="text-foreground/20">|</span>
          <span>FPS: {fps}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-accent-olive">LAT: 28µs</span>
          <span className="text-foreground/20">|</span>
          <span className="text-foreground/80">{mskTime} MSK</span>
        </div>
      </div>
    </div>
  );
}
