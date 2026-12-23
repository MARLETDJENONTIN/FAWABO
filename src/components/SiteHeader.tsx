import { Calendar, ShoppingBag, X } from 'lucide-react';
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
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#5B21B6]/15 px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1 : Marque FAWABO® épurée */}
        <button
          type="button"
          onClick={() => go('accueil')}
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          <img
            src={IMG_LOGO}
            alt="Emblème FAWABO Spiritualiste"
            className="w-8 h-8 rounded-full object-cover border border-[#5B21B6]/25"
          />
          <span className="font-display font-bold text-[21px] sm:text-[24px] tracking-tight text-[#5B21B6]">
            FAWABO<sup className="text-[11px] font-medium ml-0.5">®</sup>
          </span>
        </button>

        {/* Zone 2 : Navigation typographique épurée façon marlet-two.vercel.app */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center gap-7 text-[15px] font-medium text-[#4C1D95]"
        >
          {CENTER_LINKS.map((pageId) => {
            const isCurrent = activePage === pageId;
            return (
              <button
                key={pageId}
                type="button"
                onClick={() => go(pageId)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 transition-opacity cursor-pointer ${
                  isCurrent
                    ? 'text-[#5B21B6] font-semibold underline underline-offset-[6px] decoration-2'
                    : 'text-[#4C1D95]/75 hover:opacity-60'
                }`}
              >
                {PAGE_CONFIG[pageId].shortLabel}
              </button>
            );
          })}
        </nav>

        {/* Zone 3 : Sélection + CTA principal + Menu mobile 2 lignes */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Ouvrir ma sélection (${cartCount} articles)`}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#4C1D95] hover:opacity-65 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4 text-[#5B21B6]" />
            <span className="hidden sm:inline">Sélection</span>
            <span className="font-mono text-[#5B21B6] tabular-nums inline-flex items-baseline">
              (<NumberTicker value={cartCount} />)
            </span>
          </button>

          <button
            type="button"
            onClick={() => go('consultation')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-[#5B21B6] text-white text-xs sm:text-sm font-semibold hover:bg-[#4C1D95] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Consultation
          </button>

          {/* Hamburger minimaliste 2 lignes façon marlet-two.vercel.app */}
          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-label={drawerOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={drawerOpen}
            className="lg:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 cursor-pointer"
          >
            <span
              className={`w-6 h-[2px] bg-[#5B21B6] transition-transform duration-300 ${
                drawerOpen ? 'translate-y-[4px] rotate-45' : ''
              }`}
            />
            <span
              className={`w-6 h-[2px] bg-[#5B21B6] transition-transform duration-300 ${
                drawerOpen ? '-translate-y-[4px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Menu mobile plein écran violet & blanc */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#5B21B6] text-white flex flex-col justify-between px-6 py-6 sm:px-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation FAWABO"
        >
          <div className="flex items-center justify-between pb-5 border-b border-white/20">
            <span className="font-display font-bold text-2xl tracking-tight text-white">
              FAWABO<sup className="text-xs font-medium ml-0.5">®</sup>
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-full border border-white/30 text-white flex items-center justify-center hover:bg-white/10 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto py-8">
            {ALL_PAGES.map((pageId) => {
              const item = PAGE_CONFIG[pageId];
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  className={`text-left text-[28px] sm:text-[32px] font-medium text-white transition-opacity cursor-pointer ${
                    isCurrent
                      ? 'underline underline-offset-8 decoration-2'
                      : 'hover:opacity-65'
                  }`}
                >
                  {item.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="pt-5 border-t border-white/20 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => go('consultation')}
              className="px-6 py-3.5 rounded-full bg-white text-[#5B21B6] text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-white/90 transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Prendre rendez-vous</span>
            </button>
            <p className="text-xs text-white/80 text-center sm:text-right">
              7j/7 · 07h00 — 19h00 · contact@fawabo.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
