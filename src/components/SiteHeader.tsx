import { Calendar, Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { IMG_LOGO, PAGE_CONFIG } from '../data/catalog';
import type { PageId } from '../types';
import { NumberTicker } from './NumberTicker';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface SiteHeaderProps {
  activePage: PageId;
  onNavigatePage: (page: PageId) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const CENTER_LINKS: PageId[] = [
  'boutique',
  'savons-parfums',
  'pharmacopee',
  'amour',
  'temoignages',
  'blog',
];

const ALL_PAGES: PageId[] = [
  'accueil',
  'boutique',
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

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const go = (page: PageId) => {
    setDrawerOpen(false);
    onNavigatePage(page);
  };

  return (
    <>
      {/* Bandeau d'annonce style Hostinger */}
      <div className="bg-[#2F1C6A] text-white px-4 py-2 text-center text-xs font-medium">
        <span className="inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
          <span>Consultations 7j/7 de 07h00 à 19h00</span>
          <span aria-hidden="true" className="text-white/45">·</span>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono font-semibold text-white hover:underline underline-offset-2"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{WHATSAPP_NUMBER_DISPLAY}</span>
          </a>
          <span aria-hidden="true" className="hidden sm:inline text-white/45">·</span>
          <button
            type="button"
            onClick={() => go('consultation')}
            className="hidden sm:inline underline underline-offset-2 font-semibold text-white hover:opacity-80 cursor-pointer"
          >
            Réserver
          </button>
        </span>
      </div>

      {/* Navbar blanche sticky style Hostinger */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#673DE6]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          {/* Marque FAWABO */}
          <button
            type="button"
            onClick={() => go('accueil')}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 cursor-pointer hover:opacity-85 transition-opacity"
          >
            <img
              src={IMG_LOGO}
              alt="Emblème FAWABO Spiritualiste"
              className="w-8 h-8 rounded-lg object-cover border border-[#673DE6]/20"
            />
            <span className="font-display font-extrabold text-[20px] sm:text-[22px] tracking-tight text-[#2F1C6A]">
              FAWABO
            </span>
          </button>

          {/* Navigation principale */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 text-[14px] font-semibold text-[#2F1C6A]"
          >
            {CENTER_LINKS.map((pageId) => {
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`whitespace-nowrap transition-colors cursor-pointer py-1 ${
                    isCurrent
                      ? 'text-[#673DE6] border-b-2 border-[#673DE6]'
                      : 'text-[#2F1C6A]/85 hover:text-[#673DE6]'
                  }`}
                >
                  {PAGE_CONFIG[pageId].shortLabel}
                </button>
              );
            })}
          </nav>

          {/* Actions droites style Hostinger */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir ma sélection (${cartCount} articles)`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#2F1C6A] hover:bg-[#673DE6]/[0.06] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-[#673DE6]" />
              <span className="hidden sm:inline">Sélection</span>
              <span className="font-mono text-[#673DE6] tabular-nums inline-flex items-baseline">
                (<NumberTicker value={cartCount} />)
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('consultation')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg border-2 border-[#2F1C6A] text-[#2F1C6A] text-sm font-bold hover:bg-[#673DE6] hover:border-[#673DE6] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Consultation
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Ouvrir le menu"
              className="lg:hidden w-10 h-10 rounded-lg border border-[#673DE6]/20 text-[#2F1C6A] flex items-center justify-center hover:bg-[#673DE6]/[0.06] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran blanc & violet */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-white text-[#2F1C6A] flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation FAWABO"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[#673DE6]/15">
            <div className="inline-flex items-center gap-2.5">
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO"
                className="w-8 h-8 rounded-lg object-cover border border-[#673DE6]/20"
              />
              <span className="font-display font-extrabold text-xl text-[#2F1C6A]">
                FAWABO
              </span>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-lg border border-[#673DE6]/20 text-[#2F1C6A] flex items-center justify-center hover:bg-[#673DE6]/[0.06] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[#673DE6]/10 my-6">
            {ALL_PAGES.map((pageId) => {
              const item = PAGE_CONFIG[pageId];
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  className={`py-4 text-left text-lg font-bold transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-[#673DE6]'
                      : 'text-[#2F1C6A] hover:text-[#673DE6]'
                  }`}
                >
                  {item.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="space-y-3 pt-4 border-t border-[#673DE6]/15">
            <button
              type="button"
              onClick={() => go('consultation')}
              className="w-full py-3.5 px-5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Prendre rendez-vous</span>
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-lg border-2 border-[#673DE6] text-[#673DE6] text-sm font-bold inline-flex items-center justify-center gap-2 hover:bg-[#673DE6]/6 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>WhatsApp : {WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <p className="text-xs font-mono text-[#2F1C6A]/65 text-center">
              7j/7 · 07h00 — 19h00 · contact@fawabo.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
