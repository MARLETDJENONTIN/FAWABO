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
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FAF8F4] via-[#F3EFE6] to-[#EAE3D5] border border-stone-200 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          className="w-12 h-12 text-[#8A621E]/70 mb-3"
          viewBox="0 0 64 64"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.2" />
          <polygon
            points="32,12 49,42 15,42"
            stroke="currentColor"
            strokeWidth="1.2"
            fill="none"
          />
          <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        {title && (
          <span className="font-serif text-base text-[#141216] max-w-[20ch]">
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
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
