import { Menu, Moon, ShoppingBag, Sun, X } from 'lucide-react';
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

const CENTER_LINKS: { pageId: PageId; label: string }[] = [
  { pageId: 'boutique', label: 'Préparations' },
  { pageId: 'savons-parfums', label: 'Savons & Parfums' },
  { pageId: 'pharmacopee', label: 'Phytothérapie' },
  { pageId: 'amour', label: 'Amour' },
  { pageId: 'temoignages', label: 'Témoignages' },
  { pageId: 'blog', label: 'Blog' },
];

const ALL_PAGES: PageId[] = [
  'accueil',
  'methode',
  'fa-bo',
  'boutique',
  'coffrets',
  'savons-parfums',
  'pharmacopee',
  'amour',
  'consultation',
  'temoignages',
  'blog',
  'faq',
  'contact',
];

export function SiteHeader({
  activePage,
  onNavigatePage,
  cartCount,
  onOpenCart,
}: SiteHeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('fawabo_theme');
      if (saved === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        setIsDark(true);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      window.localStorage.setItem('fawabo_theme', nextDark ? 'dark' : 'light');
    } catch {
      // Ignore storage access errors
    }
  };

  const go = (page: PageId) => {
    setDrawerOpen(false);
    onNavigatePage(page);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--border)] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[74px] flex items-center justify-between gap-4">
          {/* Marque FAWABO */}
          <button
            type="button"
            onClick={() => go('accueil')}
            className="flex items-center gap-3 shrink-0 cursor-pointer hover:opacity-90 transition-opacity text-left"
          >
            <img
              src={IMG_LOGO}
              alt="Logo FAWABO"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-ak-red/30 shadow-sm shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-display font-black text-base tracking-tight text-[var(--text)] leading-none uppercase">
                FA<span className="text-ak-red">WABO</span>
              </span>
              <span className="text-[10px] font-bold tracking-[0.2em] text-[var(--text-3)] uppercase mt-1 whitespace-nowrap">
                Spiritualiste · Fa &amp; BO
              </span>
            </div>
          </button>

          {/* Navigation principale */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-6 xl:gap-7 text-[12px] font-semibold tracking-[0.06em] uppercase text-[var(--text-2)]"
          >
            {CENTER_LINKS.map(({ pageId, label }) => {
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative whitespace-nowrap transition-colors cursor-pointer py-1 ${
                    isCurrent
                      ? 'text-ak-red font-bold'
                      : 'text-[var(--text-2)] hover:text-ak-red'
                  }`}
                >
                  {label}
                  {isCurrent && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-ak-red rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Actions droites */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Activer le mode clair' : 'Activer le mode sombre'}
              title={isDark ? 'Mode clair' : 'Mode sombre'}
              className="theme-toggle"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Ouvrir ma sélection (${cartCount} articles)`}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-[var(--border-2)] bg-[var(--bg-card)] text-[var(--text)] text-xs font-bold tracking-wider uppercase hover:border-ak-red hover:text-ak-red transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-ak-red shrink-0" />
              <span className="font-mono tabular-nums inline-flex items-baseline">
                (<NumberTicker value={cartCount} />)
              </span>
            </button>

            <button
              type="button"
              onClick={() => go('consultation')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-ak-red hover:bg-ak-red-dark text-white text-xs font-bold tracking-[0.06em] uppercase transition-all shadow-[0_4px_14px_rgba(109,40,217,0.28)] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Rendez-vous
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Menu et contact"
              className="w-10 h-10 rounded-lg border border-[var(--border-2)] bg-[var(--bg-card)] flex items-center justify-center text-[var(--text)] hover:border-ak-red hover:text-ak-red transition-colors cursor-pointer lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile plein écran */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-[var(--bg-card)] text-[var(--text)] flex flex-col justify-between p-6 overflow-y-auto lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navigation FAWABO"
        >
          <div className="flex items-center justify-between pb-4 border-b border-[var(--border)]">
            <div className="inline-flex items-center gap-3">
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover border border-ak-red/30"
              />
              <div className="flex flex-col">
                <span className="font-display font-black text-lg text-[var(--text)] leading-none uppercase">
                  FA<span className="text-ak-red">WABO</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.18em] text-[var(--text-3)] uppercase mt-1">
                  Spiritualiste · Fa &amp; BO
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Fermer le menu"
              className="w-10 h-10 rounded-lg border border-[var(--border-2)] bg-[var(--bg-card2)] text-[var(--text)] flex items-center justify-center hover:border-ak-red cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col divide-y divide-[var(--border)] my-6">
            {ALL_PAGES.map((pageId) => {
              const item = PAGE_CONFIG[pageId];
              const isCurrent = activePage === pageId;
              return (
                <button
                  key={pageId}
                  type="button"
                  onClick={() => go(pageId)}
                  className={`py-4 text-left font-display text-lg font-extrabold tracking-tight transition-colors cursor-pointer ${
                    isCurrent
                      ? 'text-ak-red'
                      : 'text-[var(--text)] hover:text-ak-red'
                  }`}
                >
                  {item.navLabel}
                </button>
              );
            })}
          </nav>

          <div className="space-y-3 pt-4 border-t border-[var(--border)]">
            <button
              type="button"
              onClick={() => go('consultation')}
              className="w-full btn-primary"
            >
              <span>Prendre rendez-vous</span>
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-5 rounded-lg border border-[var(--border-2)] text-[var(--text)] text-xs font-bold tracking-wider inline-flex items-center justify-center gap-2 hover:border-[#16A34A] hover:text-[#16A34A] transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#16A34A] shrink-0" />
              <span className="font-mono tabular-nums">
                WhatsApp : {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </a>
            <p className="text-xs font-mono text-[var(--text-3)] text-center">
              7j/7 · 07h00 — 19h00 · contact@fawabo.com
            </p>
          </div>
        </div>
      )}
    </>
  );
}
