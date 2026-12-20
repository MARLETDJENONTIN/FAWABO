import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';

interface CopyButtonProps {
  text: string;
  label?: string;
  copiedLabel?: string;
  ariaLabel?: string;
  className?: string;
  showText?: boolean;
}

export function CopyButton({
  text,
  label = 'Copier',
  copiedLabel = 'Copié',
  ariaLabel,
  className = '',
  showText = false,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
      } else {
        const el = document.createElement('textarea');
        el.value = text;
        el.setAttribute('readonly', '');
        el.style.position = 'fixed';
        el.style.opacity = '0';
        document.body.appendChild(el);
        el.select();
        document.execCommand('copy');
        document.body.removeChild(el);
      }

      setCopied(true);
      toast.success('Copié dans le presse-papiers', {
        description: text.length > 60 ? `${text.slice(0, 60)}…` : text,
      });

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1500);
    } catch {
      toast.error('Impossible de copier automatiquement.');
    }
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={ariaLabel ?? (copied ? copiedLabel : `${label} ${text}`)}
      className={`inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${className}`}
    >
      <span className="relative w-4 h-4 shrink-0 inline-flex items-center justify-center">
        {/* Icône deux feuilles (Copy) */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`w-4 h-4 absolute inset-0 transition-all duration-200 ${
            copied
              ? 'opacity-0 scale-50 -rotate-12'
              : 'opacity-100 scale-100 rotate-0'
          }`}
        >
          <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
          <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
        </svg>

        {/* Icône coche dessinée (stroke-dasharray / stroke-dashoffset) */}
        {copied && (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="w-4 h-4 absolute inset-0 text-emerald-600"
          >
            <path className="copy-check-path" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </span>
      {showText && <span>{copied ? copiedLabel : label}</span>}
    </button>
  );
}
