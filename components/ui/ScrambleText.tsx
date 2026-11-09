'use client';

import { useRef, useState, useCallback, useEffect } from 'react';

const GLYPHS = '0123456789ABCDEFλ∇∿_~#*/<>[]{}';

interface ScrambleTextProps {
  text: string;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

export default function ScrambleText({
  text,
  className = '',
  as: Component = 'span',
}: ScrambleTextProps) {
  const [scrambled, setScrambled] = useState<string | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setScrambled(null);
  }, [text]);

  const scramble = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setScrambled(null);
      return;
    }

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    let iteration = 0;
    const maxIterations = text.length;

    intervalRef.current = setInterval(() => {
      setScrambled(
        text
          .split('')
          .map((char, index) => {
            if (char === ' ') return ' ';
            if (index < iteration) {
              return text[index];
            }
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 1 / 2;

      if (iteration >= maxIterations) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        setScrambled(null);
      }
    }, 28);
  }, [text]);

  return (
    <Component
      onMouseEnter={scramble}
      onFocus={scramble}
      className={className}
    >
      {scrambled ?? text}
    </Component>
  );
}
