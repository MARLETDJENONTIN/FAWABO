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
    <footer className="bg-[var(--surface-1)] text-[var(--muted)] pt-14 pb-24 md:pt-16 md:pb-12 border-t border-[var(--hairline-strong)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid md:grid-cols-12 gap-8 pb-10 border-b border-[var(--hairline)]">
          <div className="md:col-span-5 space-y-4">
            <a
              href={getPagePath('accueil')}
              onClick={(e) => handleLink(e, 'accueil')}
              className="inline-flex items-center gap-3.5 group"
            >
              <img
                src={IMG_LOGO}
                alt="Emblème FAWABO Spiritualiste"
                className="w-12 h-12 rounded-full object-cover border border-[var(--hairline-strong)]"
              />
              <div>
                <span className="font-display font-bold text-3xl tracking-wide text-[var(--light)] block leading-none">
                  FAWABO
                </span>
                <span className="text-[11px] uppercase tracking-[0.24em] text-[var(--gold-soft)] font-semibold">
                  Spiritualiste
                </span>
              </div>
            </a>
            <p className="text-sm text-[var(--muted)] leading-relaxed max-w-md">
              FAWABO unit le <strong className="text-[var(--light)] font-medium">Fa</strong>{' '}
              (16 signes majeurs répartis sur 256 signes associés pour lire le
              passé, le présent et le futur) et le{' '}
              <strong className="text-[var(--light)] font-medium">BO</strong>{' '}
              (piment de Guinée, plantes et signes de Fa) pour renforcer
              l’efficacité des médicaments traditionnels.
            </p>
            <p className="text-xs font-mono text-[var(--gold-soft)] tabular-nums">
              Consultations 7j/7 · 07h00 — 19h00 · Tarif convenu en privé
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Pages du Sanctuaire
            </p>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_PAGES.map((pageId) => (
                <li key={pageId}>
                  <a
                    href={getPagePath(pageId)}
                    onClick={(e) => handleLink(e, pageId)}
                    className="text-[var(--muted)] hover:text-[var(--gold-soft)] transition-colors"
                  >
                    {PAGE_CONFIG[pageId].navLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Confidentialité &amp; Accompagnement
            </p>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Toutes les consultations sont strictement confidentielles. Les
              préparations traditionnelles sont expédiées sous pli neutre et
              sécurisé.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="font-mono text-xs text-[var(--light)]">
                contact@fawabo.com
              </span>
              <CopyButton
                text="contact@fawabo.com"
                label="Copier"
                copiedLabel="Copié"
                showText
                className="px-3 py-1.5 rounded-full border border-[var(--hairline-strong)] text-[11px] font-semibold text-[var(--gold-soft)] hover:border-[var(--gold)] hover:bg-[var(--surface-2)]"
              />
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('consultation')}
              className="mt-2 px-6 py-2.5 rounded-full bg-[var(--accent)] text-[#f6efe4] text-xs font-semibold hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
            >
              Prendre rendez-vous en ligne
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[var(--muted)]">
          <p>© {new Date().getFullYear()} Sanctuaire FAWABO. Tous droits réservés.</p>

          <div className="flex flex-wrap items-center gap-3">
            {adminNotice && (
              <span className="text-[var(--gold-soft)]">{adminNotice}</span>
            )}
            {isAdmin ? (
              <button
                type="button"
                onClick={onAdminLogout}
                className="text-[var(--gold-soft)] hover:text-[var(--light)] underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                Déconnexion admin
              </button>
            ) : (
              onAdminLogin && (
                <button
                  type="button"
                  onClick={onAdminLogin}
                  className="text-[var(--muted)] hover:text-[var(--gold-soft)] underline-offset-4 hover:underline transition-colors cursor-pointer"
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
