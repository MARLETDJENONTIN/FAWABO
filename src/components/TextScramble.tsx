import { useEffect, useRef, useState } from 'react';

const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*%&+';

interface TextScrambleProps {
  text: string;
  durationMs?: number;
  className?: string;
}

/**
 * Scrambles characters (A-Z, 0-9, symbols) and resolves left-to-right once
 * when entering the viewport via IntersectionObserver.
 * Uses a CSS grid overlay with an invisible real-text sizer so title width never jumps,
 * and exposes the real text to screen readers via aria-label.
 */
export function TextScramble({
  text,
  durationMs = 950,
  className = '',
}: TextScrambleProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const hasPlayedRef = useRef(false);
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    setDisplay(text);
    hasPlayedRef.current = false;

    const el = containerRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplay(text);
      return;
    }

    let rafId = 0;

    const play = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      const start = performance.now();
      const length = text.length;

      const tick = (now: number) => {
        const elapsed = now - start;
        const progress = Math.min(1, elapsed / durationMs);
        const settledCount = Math.floor(progress * length);

        let next = '';
        for (let i = 0; i < length; i += 1) {
          const ch = text[i];
          if (i < settledCount || ch === ' ' || ch === '\n' || /[.,;:!?’'"()—–·-]/.test(ch)) {
            next += ch;
          } else {
            next +=
              SCRAMBLE_CHARS[
                Math.floor(Math.random() * SCRAMBLE_CHARS.length)
              ];
          }
        }

        setDisplay(next);

        if (progress < 1) {
          rafId = window.requestAnimationFrame(tick);
        } else {
          setDisplay(text);
        }
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          play();
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [text, durationMs]);

  return (
    <span
      ref={containerRef}
      aria-label={text}
      className={`inline-grid align-baseline ${className}`}
    >
      {/* Sizer invisible qui verrouille exactement la largeur et le retour à la ligne */}
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible">
        {text}
      </span>
      <span aria-hidden="true" className="col-start-1 row-start-1">
        {display}
      </span>
    </span>
  );
}
