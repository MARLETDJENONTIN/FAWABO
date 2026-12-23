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
    <section className="bg-[#5B21B6] text-white border-b border-white/15 pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-white/75 min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-white font-medium transition-colors shrink-0 cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/55 shrink-0" />
            <span className="text-white font-semibold truncate">
              {meta.shortLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-white/30 text-xs font-medium text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour à l’accueil</span>
            <span className="sm:hidden">Accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
              {meta.kicker}
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-semibold text-white tracking-tight leading-[1.06] text-balance">
              <TextScramble text={meta.title} durationMs={900} />
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 bg-white text-[#3B0764] rounded-2xl p-5 divide-y divide-[#5B21B6]/15">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                >
                  <span className="text-xs text-[#4C1D95]/75">
                    {metric.label}
                  </span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#5B21B6] tabular-nums text-right">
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
    <section className="bg-white border-t border-[#5B21B6]/15 py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-full bg-white border border-[#5B21B6]/25 text-xs font-semibold text-[#5B21B6] hover:bg-[#5B21B6]/5 transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{PAGE_CONFIG[prevPage].shortLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-full bg-white border border-[#5B21B6]/25 text-xs font-semibold text-[#5B21B6] hover:bg-[#5B21B6]/5 transition-colors cursor-pointer min-h-[44px]"
            >
              <span className="truncate">{PAGE_CONFIG[nextPage].shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="w-full md:w-auto px-7 py-3.5 rounded-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-xs sm:text-sm font-semibold transition-colors text-center cursor-pointer min-h-[46px]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
