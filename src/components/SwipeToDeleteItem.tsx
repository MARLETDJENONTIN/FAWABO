import { Trash2 } from 'lucide-react';
import React, { useRef, useState } from 'react';

interface SwipeToDeleteItemProps {
  children: React.ReactNode;
  onDelete: () => void;
  deleteLabel?: string;
  className?: string;
}

/**
 * Swipe-to-delete row using Pointer Events (mouse + touch).
 * - Reveals red "Supprimer" background underneath while sliding left.
 * - Applies rubber-band damping past 45% width.
 * - Releases past 40% width dismiss to the left and trigger onDelete.
 * - Otherwise springs back with subtle elastic rebound.
 */
export function SwipeToDeleteItem({
  children,
  onDelete,
  deleteLabel = 'Supprimer',
  className = '',
}: SwipeToDeleteItemProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);
  const isHorizontalRef = useRef(false);
  const widthRef = useRef(300);

  const [offsetX, setOffsetX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [dismissing, setDismissing] = useState(false);

  const applyRubberBand = (rawDeltaX: number, width: number): number => {
    if (rawDeltaX >= 0) {
      // Gentle resistance if pulling right
      return rawDeltaX * 0.12;
    }
    const maxPull = width * 0.48;
    const abs = Math.abs(rawDeltaX);
    if (abs <= maxPull) {
      return rawDeltaX;
    }
    const overshoot = abs - maxPull;
    return -(maxPull + overshoot * 0.28);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow buttons/inputs inside the row to handle clicks normally
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, select, textarea')) return;

    if (containerRef.current) {
      widthRef.current = containerRef.current.offsetWidth || 300;
    }
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    isHorizontalRef.current = false;
    setDragging(false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null || startYRef.current === null || dismissing) {
      return;
    }

    const dx = e.clientX - startXRef.current;
    const dy = e.clientY - startYRef.current;

    if (!isHorizontalRef.current) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dx) > Math.abs(dy)) {
        isHorizontalRef.current = true;
        setDragging(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        // Vertical scroll intent: abort swipe
        startXRef.current = null;
        startYRef.current = null;
        return;
      }
    }

    setOffsetX(applyRubberBand(dx, widthRef.current));
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null || dismissing) return;

    if (isHorizontalRef.current) {
      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore if capture already released
      }

      const threshold = widthRef.current * 0.4;
      if (offsetX < -threshold) {
        setDismissing(true);
        setDragging(false);
        setOffsetX(-widthRef.current * 1.15);
        window.setTimeout(() => {
          onDelete();
        }, 220);
      } else {
        setDragging(false);
        setOffsetX(0);
      }
    }

    startXRef.current = null;
    startYRef.current = null;
    isHorizontalRef.current = false;
  };

  const revealProgress = Math.min(1, Math.max(0, -offsetX / 88));

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden rounded-xl ${className}`}
    >
      {/* Background violet profond révélé lors du glisser vers la gauche */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#3B0764] text-white flex items-center justify-end pr-5 gap-2 rounded-xl transition-opacity duration-150"
        style={{ opacity: offsetX < -4 ? Math.max(0.25, revealProgress) : 0 }}
      >
        <Trash2 className="w-4 h-4 shrink-0" />
        <span className="text-xs font-bold uppercase tracking-wider">
          {deleteLabel}
        </span>
      </div>

      {/* Ligne glissable */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        className="relative z-10 touch-pan-y select-none cursor-grab active:cursor-grabbing"
        style={{
          transform: `translate3d(${offsetX}px, 0, 0)`,
          transition: dragging
            ? 'none'
            : dismissing
              ? 'transform 0.22s cubic-bezier(0.32, 0, 0.67, 0)'
              : 'transform 0.36s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
