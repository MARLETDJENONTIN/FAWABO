import { IMG_LOGO, PAGE_CONFIG } from '../data/catalog';
import { getPagePath } from '../lib/seo';
import type { PageId } from '../types';
import { CopyButton } from './CopyButton';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface FooterProps {
  onNavigatePage: (page: PageId) => void;
  isAdmin?: boolean;
  onAdminLogin?: () => void;
  onAdminLogout?: () => void;
  adminNotice?: string | null;
}

const DOMAIN_LINKS: PageId[] = [
  'boutique',
  'coffrets',
  'savons-parfums',
  'pharmacopee',
  'amour',
  'fa-bo',
];

const INFO_LINKS: PageId[] = [
  'accueil',
  'methode',
  'temoignages',
  'blog',
  'faq',
  'contact',
];

export function Footer({
  onNavigatePage,
  isAdmin = false,
  onAdminLogin,
  onAdminLogout,
  adminNotice,
}: FooterProps) {
  const handleLink = (e: React.MouseEvent, page: PageId) => {
    e.preventDefault();
    onNavigatePage(page);
  };

  return (
    <footer className="bg-ak-obsidian text-white/75 pt-12 sm:pt-16 pb-36 md:pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 space-y-8 sm:space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-white/10">
          {/* Colonne marque */}
          <div className="lg:col-span-4 space-y-3.5 text-center sm:text-left">
            <a
              href={getPagePath('accueil')}
              onClick={(e) => handleLink(e, 'accueil')}
              className="inline-flex items-center gap-3 justify-center sm:justify-start"
            >
              <img
                src={IMG_LOGO}
                alt="Logo FAWABO"
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover border border-white/25 shrink-0"
              />
              <div className="flex flex-col text-left">
                <span className="font-display font-black text-xl tracking-tight text-white leading-none uppercase">
                  FA<span className="text-[#C4B5FD]">WABO</span>
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-white/65 uppercase mt-1">
                  Spiritualiste · Fa &amp; BO
                </span>
              </div>
            </a>
            <p className="text-sm text-white/70 leading-relaxed max-w-md mx-auto sm:mx-0">
              FAWABO unit le <strong className="text-white">Fa</strong> (16
              signes majeurs, 256 signes associés) et le{' '}
              <strong className="text-white">BO</strong> (piment de Guinée,
              plantes et signes de Fa) pour renforcer les médicaments
              traditionnels.
            </p>
            <p className="text-xs font-mono text-[#C4B5FD] tabular-nums font-bold">
              Consultations 7j/7 · 07h00 — 19h00
            </p>
          </div>

          {/* Navigation 2 colonnes côte à côte sur mobile */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 sm:gap-8 pt-2 lg:pt-0">
            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
                Spécialités
              </p>
              <ul className="space-y-2.5 text-sm text-white/75">
                {DOMAIN_LINKS.map((pageId) => (
                  <li key={pageId}>
                    <a
                      href={getPagePath(pageId)}
                      onClick={(e) => handleLink(e, pageId)}
                      className="inline-block py-0.5 hover:text-white transition-colors"
                    >
                      {PAGE_CONFIG[pageId].navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
                Sanctuaire
              </p>
              <ul className="space-y-2.5 text-sm text-white/75">
                {INFO_LINKS.map((pageId) => (
                  <li key={pageId}>
                    <a
                      href={getPagePath(pageId)}
                      onClick={(e) => handleLink(e, pageId)}
                      className="inline-block py-0.5 hover:text-white transition-colors"
                    >
                      {PAGE_CONFIG[pageId].navLabel}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Colonne Contact */}
          <div className="lg:col-span-3 space-y-4 rounded-xl bg-white/5 border border-white/10 p-5 lg:bg-transparent lg:border-0 lg:p-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
              Contact &amp; Rendez-vous
            </p>
            <div className="space-y-2.5">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-mono text-sm font-bold text-white hover:text-[#22C55E] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#22C55E] shrink-0" />
                <span>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
              <p className="font-mono text-xs text-white/80 break-all">
                contact@fawabo.com
              </p>
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 pt-1">
                <CopyButton
                  text={WHATSAPP_NUMBER_DISPLAY}
                  label="Copier n°"
                  copiedLabel="Copié"
                  showText
                  className="justify-center px-3 py-2 rounded-lg border border-white/25 text-xs font-semibold text-white hover:border-[#C4B5FD] hover:text-[#C4B5FD]"
                />
                <CopyButton
                  text="contact@fawabo.com"
                  label="Copier e-mail"
                  copiedLabel="Copié"
                  showText
                  className="justify-center px-3 py-2 rounded-lg border border-white/25 text-xs font-semibold text-white hover:border-[#C4B5FD] hover:text-[#C4B5FD]"
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('consultation')}
              className="w-full py-3.5 px-6 rounded-lg bg-white text-[#1B0F3A] hover:bg-[#EDE9FE] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>

        {/* Barre légale épurée sans doublon sur mobile */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-center sm:text-left">
          <span className="font-bold text-white">
            © 2027 FAWABO — www.fawabo.com
          </span>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-4 gap-y-2">
            <span className="hidden sm:inline font-mono text-white/65 tabular-nums">
              {WHATSAPP_NUMBER_DISPLAY} · contact@fawabo.com
            </span>
            {adminNotice && (
              <span className="text-[#C4B5FD] font-semibold">
                {adminNotice}
              </span>
            )}
            {isAdmin ? (
              <button
                type="button"
                onClick={onAdminLogout}
                className="text-white hover:text-[#C4B5FD] hover:underline underline-offset-4 cursor-pointer"
              >
                Déconnexion admin
              </button>
            ) : (
              onAdminLogin && (
                <button
                  type="button"
                  onClick={onAdminLogin}
                  className="text-white/70 hover:text-[#C4B5FD] hover:underline underline-offset-4 cursor-pointer"
                >
                  Accès Maître
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
