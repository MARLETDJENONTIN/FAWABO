import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = '',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[var(--surface-2)] border border-[var(--hairline)] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-11 h-11 text-[var(--gold-soft)] mb-3"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="32"
            cy="32"
            r="24"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <polygon
            points="32,12 49,42 15,42"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
          />
          <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        {title && (
          <span className="font-display text-sm font-bold text-[var(--light)] max-w-[22ch]">
            {title}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
