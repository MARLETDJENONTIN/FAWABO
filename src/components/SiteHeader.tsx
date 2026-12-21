import { Calendar, Menu, ShoppingBag, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { IMG_LOGO, PAGE_CONFIG } from '../data/catalog';
import type { PageId } from '../types';
import { NumberTicker } from './NumberTicker';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const CENTER_LINKS: PageId[] = [
  'savons-parfums',
  'pharmacopee',
  'amour',
  'temoignages',
  'blog',
];

const ALL_PAGES: PageId[] = [
  'accueil',
  'savons-parfums',
  'pharmacopee',
  'amour',
  'consultation',
  'temoignages',
  'blog',
];

export function SiteHeader({
  activePage,
  onNavigatePage,
  cartCount,
  onOpenCart,
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const go = (page: PageId) => {
    setDrawerOpen(false);
    onNavigatePage(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 px-3 sm:px-6 lg:px-8 pt-2.5 sm:pt-3.5 pb-2 pointer-events-none">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6 pointer-events-auto">
          {/* Zone 1 : Menu mobile + Emblème & Marque */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu"
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full orv-nav-shell text-[var(--light)] hover:text-[var(--gold-soft)] transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => go('accueil')}
              className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full orv-nav-shell group whitespace-nowrap shrink-0 cursor-pointer"
            >
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-7 h-7 rounded-full object-cover border border-[var(--hairline-strong)]"
              />
              <span className="font-display font-bold text-lg sm:text-xl tracking-wide text-[var(--light)] group-hover:text-[var(--gold-soft)] transition-colors">
                FAWABO
              </span>
            </button>
          </div>

          {/* Zone 2 : Barre flottante en pilule avec indicateur coulissant bordeaux */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:inline-flex items-center p-1 rounded-full orv-nav-shell"
          >
            {CENTER_LINKS.map((pageId) => {
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative px-4 xl:px-5 h-9 rounded-full text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#f6efe4]'
                      : 'text-[var(--muted)] hover:text-[var(--light)]'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">
                    {PAGE_CONFIG[pageId].shortLabel}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Zone 3 : Sélection & Action Principale */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir ma sélection (${cartCount} articles)`}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 h-10 rounded-full orv-nav-shell text-xs font-semibold text-[var(--light)] hover:text-[var(--gold-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[var(--gold-soft)]" />
              <span className="hidden sm:inline">Sélection</span>
              <span className="font-mono text-[var(--gold-soft)] tabular-nums inline-flex items-baseline">
                (<NumberTicker value={cartCount} />)
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('consultation')}
              className={`px-4 sm:px-5 h-10 rounded-full text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                activePage === 'consultation'
                  ? 'bg-[var(--gold)] text-[#1a1114]'
                  : 'bg-[var(--accent)] text-[#f6efe4] hover:bg-[var(--accent-hover)] shadow-lg shadow-[#000000]/30'
              }`}
            >
              <span className="sm:hidden">Rendez-vous</span>
              <span className="hidden sm:inline">Consultation</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran éditorial */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--black)] flex flex-col justify-between p-5 sm:p-8 text-[var(--light)] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation FAWABO"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[var(--hairline)]">
            <div className="inline-flex items-center gap-3">
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-10 h-10 rounded-full object-cover border border-[var(--hairline-strong)]"
              />
              <div>
                <span className="font-display font-bold text-2xl tracking-wide text-[var(--light)] block leading-none">
                  FAWABO
                </span>
                <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--gold-soft)] font-semibold">
                  Spiritualiste
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-full border border-[var(--hairline-strong)] text-[var(--light)] flex items-center justify-center hover:border-[var(--gold)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[var(--hairline)] my-4 flex-1 justify-center">
            {ALL_PAGES.map((pageId, index) => {
              const item = PAGE_CONFIG[pageId];
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  className="py-4 min-h-[56px] text-left flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5">
                    <span className="font-mono text-xs font-semibold text-[var(--gold)] tabular-nums">
                      0{index + 1}.
                    </span>
                    <span
                      className={`font-display text-2xl sm:text-3xl font-semibold transition-colors ${
                        isCurrent
                          ? 'text-[var(--gold-soft)]'
                          : 'text-[var(--light)] group-hover:text-[var(--gold-soft)]'
                      }`}
                    >
                      {item.navLabel}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[var(--muted)] shrink-0">
                    {isCurrent ? 'Active' : 'Voir →'}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[var(--hairline)] space-y-3">
            <button
              type="button"
              onClick={() => go('consultation')}
              className="w-full py-3.5 px-5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#f6efe4] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Calendar className="w-4 h-4" />
              <span>Prendre rendez-vous en ligne</span>
            </button>

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-[var(--muted)]">
                Confidentialité absolue · 7j/7 (07h–19h)
              </p>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCart();
                }}
                className="text-xs font-semibold px-4 py-2 rounded-full bg-[var(--surface-2)] border border-[var(--hairline-strong)] text-[var(--light)] cursor-pointer"
              >
                Ma Sélection ({cartCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
