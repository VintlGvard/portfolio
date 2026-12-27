'use client';

import { useEffect, useRef, useState } from 'react';
import { useInteractive } from './identity';

function makeKnot(form: number) {
  const points = [];
  for (let i = 0; i < 720; i++) {
    const t = (i * Math.PI) / 360;
    const x =
      form === 1
        ? 2.65 * Math.sin(t)
        : form === 2
          ? 2.3 * Math.cos(t)
          : Math.sin(t) + 2 * Math.sin(2 * t);
    const y =
      form === 1
        ? 1.65 * Math.sin(2 * t)
        : form === 2
          ? 2.3 * Math.sin(t)
          : Math.cos(t) - 2 * Math.cos(2 * t);
    const z =
      form === 1
        ? 1.7 * Math.cos(t)
        : form === 2
          ? 1.2 * Math.sin(5 * t)
          : -Math.sin(3 * t);
    const angle =
      form === 1
        ? Math.atan2(3.3 * Math.cos(2 * t), 2.65 * Math.cos(t))
        : form === 2
          ? t + Math.PI / 2
          : Math.atan2(
              -Math.sin(t) + 4 * Math.sin(2 * t),
              Math.cos(t) + 4 * Math.cos(2 * t)
            );
    for (let j = 0; j < 60; j++) {
      const a = (j * Math.PI) / 30;
      const nx = -Math.sin(angle) * Math.cos(a);
      const ny = Math.cos(angle) * Math.cos(a);
      const nz = Math.sin(a);
      points.push({
        x: x + 0.57 * nx,
        y: y + 0.57 * ny,
        z: z + 0.57 * nz,
        nx,
        ny,
        nz,
      });
    }
  }
  return points;
}

function setup(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let form = 0;
  const knot = makeKnot(form);
  let target = knot;
  let remaining = 0;
  const size = 1000;
  canvas.width = canvas.height = size;
  const cols = 166;
  const rows = 100;
  const depth = new Float32Array(cols * rows);
  const brightness = new Uint8Array(cols * rows);
  const glyphs = '·.:+*=VX#@';
  const atlas = document.createElement('canvas');
  atlas.width = 100;
  atlas.height = 12;
  const brush = atlas.getContext('2d');
  if (!brush) return;
  brush.font = 'bold 10px monospace';
  for (let i = 0; i < glyphs.length; i++) {
    brush.fillStyle = `hsl(338 100% ${28 + i * 7.5}%)`;
    brush.fillText(glyphs[i], i * 10, 9);
  }
  const duration = 520;
  function draw(
    angle: number,
    tilt: number,
    nextForm: number,
    elapsed: number,
    instant = false
  ) {
    if (form !== nextForm) {
      form = nextForm;
      target = makeKnot(form);
      remaining = duration;
    }
    if (remaining > 0) {
      const step = instant ? 1 : 1 - Math.max(0, 1 - elapsed / remaining) ** 3;
      remaining = instant ? 0 : Math.max(0, remaining - elapsed);
      for (let i = 0; i < knot.length; i++) {
        const p = knot[i],
          end = target[i];
        p.x += (end.x - p.x) * step;
        p.y += (end.y - p.y) * step;
        p.z += (end.z - p.z) * step;
        p.nx += (end.nx - p.nx) * step;
        p.ny += (end.ny - p.ny) * step;
      }
    }
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const b = Math.cos(tilt),
      d = Math.sin(tilt);
    depth.fill(-10);
    for (const p of knot) {
      const x = p.x * c + p.z * s,
        z = p.z * c - p.x * s;
      const y = p.y * b - z * d;
      const k =
        Math.floor((0.5 + x / 7.6) * cols) +
        cols * Math.floor((0.5 + y / 7.6) * rows);
      const distance = z * b + p.y * d;
      if (distance <= depth[k]) continue;
      depth[k] = distance;
      const light =
        (p.nz * c - p.nx * s) * 0.65 - p.ny * 0.7 - (p.nx * c + p.nz * s) * 0.3;
      brightness[k] = Math.max(
        0,
        Math.min(9, Math.round(3 + light * 5 + distance))
      );
    }
    ctx?.clearRect(0, 0, size, size);
    for (let k = 0; k < depth.length; k++) {
      if (depth[k] > -10)
        ctx?.drawImage(
          atlas,
          brightness[k] * 10,
          0,
          8,
          12,
          (k % cols) * 6,
          Math.floor(k / cols) * 10,
          8,
          12
        );
    }
  }
  return draw;
}

export default function Signal({
  ru,
  compact = false,
}: {
  ru: boolean;
  compact?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const update = useRef<(form: number, paused: boolean) => void>(undefined);
  const [paused, setPaused] = useState(false);
  const [form, setForm] = useState(0);
  const ready = useInteractive();
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const render = setup(node);
    if (!render) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let phase = 0.42,
      offset = 0,
      target = 0;
    let shape = 0,
      stopped = false;
    const paint = (elapsed: number, instant = false) =>
      render(
        phase + offset,
        0.53 + 0.22 * Math.sin(phase * 2),
        shape,
        elapsed,
        instant
      );
    let frame = 0,
      last = 0,
      visible = false;
    function tick(now: number) {
      if (now - last >= 32) {
        const elapsed = Math.min(now - last, 65);
        phase += elapsed * 0.00023;
        last = now;
        offset += (target - offset) * (1 - Math.exp(-elapsed / 290));
        paint(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && !document.hidden && !stopped && !reduced.matches) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    function move(e: PointerEvent) {
      if (visible && e.pointerType === 'mouse')
        target = (e.clientX / window.innerWidth - 0.5) * 1.3;
    }
    update.current = (next, pause) => {
      const changed = shape !== next;
      shape = next;
      if (stopped !== pause) {
        stopped = pause;
        sync();
      }
      if (changed && (pause || reduced.matches)) paint(0, true);
    };
    paint(0);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(node);
    reduced.addEventListener('change', sync);
    window.addEventListener('pointermove', move);
    document.addEventListener('visibilitychange', sync);
    return () => {
      update.current = undefined;
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener('change', sync);
      window.removeEventListener('pointermove', move);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);
  useEffect(() => {
    update.current?.(form, paused);
  }, [form, paused]);
  return (
    <>
      {!compact && (
        <div className="field" aria-hidden="true">
          <svg viewBox="0 0 1400 300" preserveAspectRatio="none">
            {Array.from({ length: 32 }, (_, i) => (
              <path
                key={i}
                d={`M0 ${200 + i * 4} C450 ${240 + i * 5} 720 ${-12 + i * 7} 1000 ${70 + i * 6} S1300 ${220 + i} 1450 ${40 + i * 6}`}
              />
            ))}
          </svg>
        </div>
      )}
      <canvas ref={canvas} aria-hidden="true" />
      {ready && (
        <div className="forms">
          {(ru ? ['Узел', 'Петля', 'Волна'] : ['Knot', 'Loop', 'Wave']).map(
            (title, i) => (
              <button
                key={i}
                title={title}
                aria-label={title}
                aria-pressed={form === i}
                onClick={() => setForm(i)}
              >
                <svg
                  aria-hidden="true"
                  width="28"
                  height="28"
                  viewBox="0 0 30 30"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    d={
                      [
                        'M5 24C-3 17 23 9 20 5C11 -7 4 31 24 24C34 19 7 10 5 24Z',
                        'M15 15C-1 -7 -1 37 15 15S31 37 15 15Z',
                        'M1 17Q5 3 9 15T17 15T25 15L29 21',
                      ][i]
                    }
                  />
                </svg>
              </button>
            )
          )}
          <button className="pause" onClick={() => setPaused(!paused)}>
            {paused
              ? ru
                ? '▶ Запустить'
                : '▶ Play'
              : ru
                ? 'Ⅱ Пауза'
                : 'Ⅱ Pause'}
          </button>
        </div>
      )}
    </>
  );
}
