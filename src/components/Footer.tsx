import { IMG_LOGO, PAGE_CONFIG } from '../data/catalog';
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
    <footer className="bg-[#091145] text-slate-300 pt-12 pb-24 md:pt-14 md:pb-12 border-t border-[#D4A843]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <a
              href="#/accueil"
              onClick={(e) => handleLink(e, 'accueil')}
              className="inline-flex items-center gap-3.5 group"
            >
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-16 h-12 rounded-xl object-cover border border-[#D4A843]/45"
              />
              <div>
                <span className="font-display font-extrabold text-2xl tracking-tight text-white block">
                  FAWABO
                </span>
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#F3D37A] font-semibold">
                  Spiritualiste
                </span>
              </div>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed max-w-md">
              Sanctuaire spirituel et phytothérapie traditionnelle. Consultations
              individuelles en ligne ou sur place, savons et parfums rituels,
              remèdes ancestraux et travaux d’harmonie affective.
            </p>
            <p className="text-xs font-mono text-[#F3D37A]">
              Consultations 7j/7 · 09h00 — 21h00 · Tarif convenu en privé
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D37A]">
              Pages du Sanctuaire
            </p>
            <ul className="space-y-2 text-sm">
              {FOOTER_PAGES.map((pageId) => (
                <li key={pageId}>
                  <a
                    href={`#/${pageId}`}
                    onClick={(e) => handleLink(e, pageId)}
                    className="text-slate-300 hover:text-[#F3D37A] transition-colors"
                  >
                    {PAGE_CONFIG[pageId].navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D37A]">
              Confidentialité &amp; Accompagnement
            </p>
            <p className="text-sm text-slate-300 leading-relaxed">
              Toutes les consultations sont strictement confidentielles. Les
              préparations traditionnelles sont expédiées sous pli neutre et
              sécurisé.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-xs text-slate-200">
                contact@fawabo.com
              </span>
              <CopyButton
                text="contact@fawabo.com"
                label="Copier"
                copiedLabel="Copié"
                showText
                className="px-2.5 py-1.5 rounded-lg border border-white/15 text-[11px] font-semibold text-[#F3D37A] hover:border-[#F3D37A] hover:bg-white/5"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('consultation')}
              className="mt-2 px-5 py-2.5 rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
            >
              Prendre rendez-vous en ligne
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sanctuaire FAWABO. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <span>
              Tradition spirituelle &amp; guérison ancestrale · Confidentialité
              garantie
            </span>
            {isAdmin && onAdminLogout ? (
              <button
                type="button"
                onClick={onAdminLogout}
                className="text-[#F3D37A] hover:underline cursor-pointer"
              >
                Déconnexion Maître
              </button>
            ) : (
              onAdminLogin && (
                <button
                  type="button"
                  onClick={onAdminLogin}
                  className="text-slate-400 hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Accès Maître
                </button>
              )
            )}
          </div>
        </div>
        {adminNotice && (
          <p className="text-center text-xs text-[#F3D37A]">{adminNotice}</p>
        )}
      </div>
    </footer>
  );
}
