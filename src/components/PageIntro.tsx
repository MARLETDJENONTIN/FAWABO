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
    <section className="bg-[#F7F9FB] border-b border-slate-200 pt-6 pb-8 sm:pt-8 sm:pb-12 lg:pt-12 lg:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-6">
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-slate-500 min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-[#091145] font-medium transition-colors shrink-0 cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="text-[#9B6F14] font-semibold truncate">
              {meta.shortLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#091145] transition-colors shrink-0 cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour à l’accueil</span>
            <span className="sm:hidden">Accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 items-center">
          <div className="lg:col-span-8 space-y-2.5 sm:space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
              {meta.kicker}
            </p>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#091145] tracking-tight leading-[1.1] text-balance">
              <TextScramble text={meta.title} durationMs={900} />
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 divide-y divide-slate-100">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                >
                  <span className="text-xs text-slate-500">{metric.label}</span>
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#091145] tabular-nums text-right">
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
    <section className="bg-[#F7F9FB] border-t border-slate-200 py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-6">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 sm:px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843] transition-colors cursor-pointer min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#9B6F14] shrink-0" />
              <span className="truncate">{PAGE_CONFIG[prevPage].shortLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="inline-flex items-center justify-center sm:justify-start gap-2 px-3.5 sm:px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843] transition-colors cursor-pointer min-h-[44px]"
            >
              <span className="truncate">{PAGE_CONFIG[nextPage].shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9B6F14] shrink-0" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="w-full md:w-auto px-6 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-xs sm:text-sm font-semibold hover:bg-[#C2932B] transition-colors text-center cursor-pointer min-h-[46px]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
