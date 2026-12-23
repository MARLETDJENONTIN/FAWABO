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
    <section className="bg-[#2F1C6A] text-white pt-10 pb-12 sm:pt-14 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-white/75 min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-white font-semibold transition-colors shrink-0 cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/45 shrink-0" />
            <span className="text-white font-semibold truncate">
              {meta.shortLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/25 text-xs font-semibold text-white hover:bg-[#673DE6] hover:border-[#673DE6] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour à l’accueil</span>
            <span className="sm:hidden">Accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3">
            <p className="inline-flex items-center px-3 py-1 rounded-full bg-[#673DE6] text-white text-[11px] font-bold uppercase tracking-wider">
              {meta.kicker}
            </p>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] text-balance">
              <TextScramble text={meta.title} durationMs={850} />
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 rounded-2xl bg-white/[0.08] border border-white/15 p-5 divide-y divide-white/15">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                >
                  <span className="text-xs text-white/75">{metric.label}</span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-white tabular-nums text-right">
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
    <section className="bg-[#673DE6]/[0.04] border-t border-[#673DE6]/15 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-lg bg-white border border-[#673DE6]/25 text-xs font-bold text-[#2F1C6A] hover:border-[#673DE6] hover:text-[#673DE6] transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{PAGE_CONFIG[prevPage].shortLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-lg bg-white border border-[#673DE6]/25 text-xs font-bold text-[#2F1C6A] hover:border-[#673DE6] hover:text-[#673DE6] transition-colors cursor-pointer min-h-[44px]"
            >
              <span className="truncate">{PAGE_CONFIG[nextPage].shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="w-full md:w-auto px-7 py-3.5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-xs sm:text-sm font-bold transition-colors text-center cursor-pointer min-h-[46px]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
