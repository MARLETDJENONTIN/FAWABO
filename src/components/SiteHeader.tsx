import { Calendar, Menu, ShoppingBag, X } from 'lucide-react';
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
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-[#091145]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-6">
          {/* Zone 1 : Menu mobile + Emblème & Marque */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 text-[#091145] hover:border-[#D4A843] transition-colors shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => go('accueil')}
              className="inline-flex items-center gap-2 group whitespace-nowrap shrink-0 cursor-pointer"
            >
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-9 h-7 sm:w-10 sm:h-8 rounded-lg object-cover border border-[#D4A843]/50 shadow-xs"
              />
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-[#091145] group-hover:text-[#9B6F14] transition-colors">
                FAWABO
              </span>
            </button>
          </div>

          {/* Zone 2 : Liens de navigation desktop sur une ligne */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 text-sm font-medium"
          >
            {CENTER_LINKS.map((pageId) => {
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#091145] font-semibold'
                      : 'text-slate-600 hover:text-[#091145]'
                  }`}
                >
                  <span>{PAGE_CONFIG[pageId].shortLabel}</span>
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[2.5px] rounded-full bg-[#D4A843]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3 : Sélection & Action Principale */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir ma sélection (${cartCount} articles)`}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl border border-slate-200 bg-[#F7F9FB] text-xs font-semibold text-[#091145] hover:border-[#D4A843] transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px]"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#9B6F14]" />
              <span className="hidden sm:inline">Sélection</span>
              <span className="font-mono text-[#9B6F14] tabular-nums inline-flex items-baseline">
                (<NumberTicker value={cartCount} />)
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('consultation')}
              className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[38px] ${
                activePage === 'consultation'
                  ? 'bg-[#091145] text-white'
                  : 'bg-[#D4A843] text-[#091145] hover:bg-[#C2932B]'
              }`}
            >
              <span className="sm:hidden">Rendez-vous</span>
              <span className="hidden sm:inline">Consultation</span>
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-white flex flex-col justify-between p-5 sm:p-8 text-[#091145] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation FAWABO"
        >
          <div className="flex items-center justify-between pb-4 border-b border-slate-200">
            <div className="inline-flex items-center gap-2.5">
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-10 h-8 rounded-lg object-cover border border-[#D4A843]/50"
              />
              <div>
                <span className="font-display font-extrabold text-lg tracking-tight text-[#091145] block leading-none">
                  FAWABO
                </span>
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#9B6F14] font-semibold">
                  Spiritualiste
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-xl border border-slate-200 text-[#091145] flex items-center justify-center hover:border-[#D4A843] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-slate-100 my-4 flex-1 justify-center">
            {ALL_PAGES.map((pageId, index) => {
              const item = PAGE_CONFIG[pageId];
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  className="py-3.5 min-h-[52px] text-left flex items-center justify-between gap-4 group cursor-pointer"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#9B6F14]">
                      0{index + 1}.
                    </span>
                    <span
                      className={`text-lg font-bold transition-colors ${
                        isCurrent
                          ? 'text-[#9B6F14]'
                          : 'text-[#091145] group-hover:text-[#9B6F14]'
                      }`}
                    >
                      {item.navLabel}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-slate-400 shrink-0">
                    {isCurrent ? 'Active' : 'Ouvrir →'}
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <button
              type="button"
              onClick={() => go('consultation')}
              className="w-full py-3.5 px-4 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Prendre rendez-vous en ligne</span>
            </button>

            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-slate-500">
                Confidentialité absolue · 7j/7
              </p>
              <button
                type="button"
                onClick={() => {
                  setDrawerOpen(false);
                  onOpenCart();
                }}
                className="text-xs font-semibold px-3.5 py-2 rounded-xl bg-[#F7F9FB] border border-slate-200 text-[#091145] cursor-pointer"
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
