import React, { useRef } from 'react';

interface SpotlightGridProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Updates --x and --y CSS custom properties on every child [data-spotlight-card]
 * relative to each card's own bounding rect, so adjacent card borders catch the
 * radial glow as the pointer nears them. Disabled on touch devices via CSS media query.
 */
export function SpotlightGrid({
  children,
  className = '',
}: SpotlightGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>('[data-spotlight-card]');
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - rect.left}px`);
      card.style.setProperty('--y', `${e.clientY - rect.top}px`);
    });
  };

  return (
    <div
      ref={gridRef}
      onMouseMove={handleMouseMove}
      className={`spotlight-grid ${className}`}
    >
      {children}
    </div>
  );
}

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = '',
}: SpotlightCardProps) {
  return (
    <div
      data-spotlight-card
      className={`spotlight-card rounded-2xl ${className}`}
    >
      <div className="spotlight-content h-full">{children}</div>
    </div>
  );
}
