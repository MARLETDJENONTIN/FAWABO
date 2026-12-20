import { flushSync } from 'react-dom';

type DocumentWithVT = Document & {
  startViewTransition?: (callback: () => void) => {
    finished: Promise<void>;
    ready: Promise<void>;
  };
};

export function runViewTransition(update: () => void): void {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const doc = typeof document !== 'undefined' ? (document as DocumentWithVT) : null;

  if (doc && typeof doc.startViewTransition === 'function' && !prefersReduced) {
    doc.startViewTransition(() => {
      flushSync(update);
    });
    return;
  }

  update();
}
