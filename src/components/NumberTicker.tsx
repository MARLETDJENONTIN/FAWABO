import { useMemo } from 'react';

interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

/**
 * Rolling vertical digit ticker.
 * Formats numbers with French locale spaces (tabular-nums).
 * Only changed digit columns animate vertically; static separators remain steady.
 */
export function NumberTicker({
  value,
  prefix = '',
  suffix = '',
  className = '',
}: NumberTickerProps) {
  const formatted = useMemo(
    () => new Intl.NumberFormat('fr-FR').format(Math.max(0, Math.round(value))),
    [value],
  );

  // Build stable position keys from the RIGHT so units, tens, hundreds stay aligned when digits change
  const chars = formatted.split('');
  const total = chars.length;

  return (
    <span
      className={`inline-flex items-baseline tabular-nums ${className}`}
      aria-label={`${prefix}${formatted}${suffix}`}
    >
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <span className="inline-flex items-baseline" aria-hidden="true">
        {chars.map((char, idx) => {
          const rightPos = total - 1 - idx;
          if (/^\d$/.test(char)) {
            const digit = Number(char);
            return (
              <span
                key={`d-${rightPos}`}
                className="relative inline-block overflow-hidden h-[1.15em] leading-[1.15em] align-bottom"
              >
                <span
                  className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none will-change-transform"
                  style={{ transform: `translate3d(0, -${digit * 10}%, 0)` }}
                >
                  {DIGITS.map((d) => (
                    <span
                      key={d}
                      className="h-[1.15em] leading-[1.15em] inline-flex items-center justify-center"
                    >
                      {d}
                    </span>
                  ))}
                </span>
              </span>
            );
          }

          return (
            <span
              key={`s-${rightPos}-${char}`}
              className="inline-block h-[1.15em] leading-[1.15em]"
            >
              {char === ' ' || char === '\u202f' || char === '\u00a0'
                ? '\u00a0'
                : char}
            </span>
          );
        })}
      </span>
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
}
