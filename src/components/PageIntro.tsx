import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { PAGE_CONFIG } from '../data/catalog';
import type { PageId } from '../types';
import { TextScramble } from './TextScramble';

export interface PageMetric {
  label: string;
  value: string;
}

interface PageIntroProps {
  pageId: PageId;
  onNavigatePage: (page: PageId) => void;
  metrics?: PageMetric[];
}

export function PageIntro({
  pageId,
  onNavigatePage,
  metrics = [],
}: PageIntroProps) {
  const meta = PAGE_CONFIG[pageId];

  return (
    <section className="orv-hero-ambient border-b border-[var(--hairline)] pt-8 pb-10 sm:pt-10 sm:pb-14 lg:pt-14 lg:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-[var(--muted)] min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-[var(--light)] font-medium transition-colors shrink-0 cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[var(--grey-stmt)] shrink-0" />
            <span className="text-[var(--gold-soft)] font-semibold truncate">
              {meta.shortLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[var(--hairline)] text-xs font-medium text-[var(--muted)] hover:text-[var(--light)] hover:border-[var(--hairline-strong)] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour à l’accueil</span>
            <span className="sm:hidden">Accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
              {meta.kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[var(--light)] tracking-tight leading-[1.06] text-balance">
              <TextScramble text={meta.title} durationMs={900} />
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 orv-pillar-surface-warm rounded-2xl p-5 divide-y divide-[var(--hairline)]">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                >
                  <span className="text-xs text-[var(--muted)]">
                    {metric.label}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[var(--gold-soft)] tabular-nums text-right">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface PageBottomNavProps {
  prevPage?: PageId;
  nextPage?: PageId;
  onNavigatePage: (page: PageId) => void;
  ctaLabel?: string;
  onPrimaryCta?: () => void;
}

export function PageBottomNav({
  prevPage,
  nextPage,
  onNavigatePage,
  ctaLabel = 'Prendre rendez-vous avec Maître FAWABO',
  onPrimaryCta,
}: PageBottomNavProps) {
  return (
    <section className="bg-[var(--surface-1)] border-t border-[var(--hairline)] py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-6">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-full bg-[var(--surface-2)] border border-[var(--hairline)] text-xs font-semibold text-[var(--light)] hover:border-[var(--hairline-strong)] transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0" />
              <span className="truncate">{PAGE_CONFIG[prevPage].shortLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-full bg-[var(--surface-2)] border border-[var(--hairline)] text-xs font-semibold text-[var(--light)] hover:border-[var(--hairline-strong)] transition-colors cursor-pointer min-h-[44px]"
            >
              <span className="truncate">{PAGE_CONFIG[nextPage].shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="w-full md:w-auto px-6 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#f6efe4] text-xs sm:text-sm font-semibold transition-colors text-center cursor-pointer min-h-[46px]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
