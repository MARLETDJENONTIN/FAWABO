import { IMG_LOGO, PAGE_CONFIG } from '../data/catalog';
import { getPagePath } from '../lib/seo';
import type { PageId } from '../types';
import { CopyButton } from './CopyButton';

interface FooterProps {
  onNavigatePage: (page: PageId) => void;
  isAdmin?: boolean;
  onAdminLogin?: () => void;
  onAdminLogout?: () => void;
  adminNotice?: string | null;
}

const FOOTER_PAGES: PageId[] = [
  'accueil',
  'savons-parfums',
  'pharmacopee',
  'amour',
  'consultation',
  'temoignages',
  'blog',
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
    <footer className="bg-[#5B21B6] text-white pt-16 pb-24 md:pt-20 md:pb-12 border-t border-white/15">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/20">
          <div className="md:col-span-5 space-y-4">
            <a
              href={getPagePath('accueil')}
              onClick={(e) => handleLink(e, 'accueil')}
              className="inline-flex items-center gap-3.5"
            >
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-11 h-11 rounded-full object-cover border border-white/30"
              />
              <span className="font-display font-bold text-3xl tracking-tight text-white">
                FAWABO<sup className="text-xs font-medium ml-0.5">®</sup>
              </span>
            </a>
            <p className="text-sm text-white/85 leading-relaxed max-w-md">
              FAWABO unit le <strong className="font-semibold text-white">Fa</strong>{' '}
              (16 signes majeurs répartis sur 256 signes associés pour lire le
              passé, le présent et le futur) et le{' '}
              <strong className="font-semibold text-white">BO</strong>{' '}
              (piment de Guinée, plantes et signes de Fa) pour renforcer
              l’efficacité des médicaments traditionnels.
            </p>
            <p className="text-xs font-mono text-white/90 tabular-nums">
              Consultations 7j/7 · 07h00 — 19h00 · Tarif convenu en privé
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Pages
            </p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_PAGES.map((pageId) => (
                <li key={pageId}>
                  <a
                    href={getPagePath(pageId)}
                    onClick={(e) => handleLink(e, pageId)}
                    className="text-white/90 hover:underline underline-offset-4 transition-opacity"
                  >
                    {PAGE_CONFIG[pageId].navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-widest text-white/75">
              Contact &amp; Rendez-vous
            </p>
            <p className="text-sm text-white/85 leading-relaxed">
              Toutes les consultations sont strictement confidentielles. Les
              préparations traditionnelles sont expédiées sous pli neutre et
              sécurisé.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs text-white">
                contact@fawabo.com
              </span>
              <CopyButton
                text="contact@fawabo.com"
                label="Copier"
                copiedLabel="Copié"
                showText
                className="px-3 py-1.5 rounded-full border border-white/35 text-[11px] font-semibold text-white hover:bg-white/15"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('consultation')}
              className="mt-1 px-6 py-3 rounded-full bg-white text-[#5B21B6] text-xs font-semibold hover:bg-white/90 transition-colors cursor-pointer"
            >
              Prendre rendez-vous en ligne
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/80">
          <p>© {new Date().getFullYear()} Sanctuaire FAWABO. Tous droits réservés.</p>

          <div className="flex flex-wrap items-center gap-3">
            {adminNotice && <span className="text-white font-medium">{adminNotice}</span>}
            {isAdmin ? (
              <button
                type="button"
                onClick={onAdminLogout}
                className="text-white hover:underline underline-offset-4 cursor-pointer"
              >
                Déconnexion admin
              </button>
            ) : (
              onAdminLogin && (
                <button
                  type="button"
                  onClick={onAdminLogin}
                  className="text-white/85 hover:text-white underline-offset-4 hover:underline cursor-pointer"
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
