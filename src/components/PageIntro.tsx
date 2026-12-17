import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';
import { PAGE_CONFIG } from '../data/catalog';
import type { PageId } from '../types';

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
    <section className="bg-[#F7F9FB] border-b border-slate-200 pt-8 pb-12 lg:pt-12 lg:pb-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-2 text-xs text-slate-500"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-[#091145] font-medium transition-colors cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[#9B6F14] font-semibold">
              {meta.navLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#091145] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour à l’accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
              {meta.kicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#091145] tracking-tight leading-[1.08] text-balance">
              {meta.title}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-5 divide-y divide-slate-100">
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
    <section className="bg-[#F7F9FB] border-t border-slate-200 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-wrap items-center gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#9B6F14]" />
              <span>{PAGE_CONFIG[prevPage].navLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843] transition-colors cursor-pointer"
            >
              <span>{PAGE_CONFIG[nextPage].navLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#9B6F14]" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="px-6 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-xs sm:text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
