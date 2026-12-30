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
    <section className="bg-ak-obsidian text-white pt-10 pb-12 sm:pt-14 sm:pb-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-1.5 text-xs text-white/65 min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigatePage('accueil')}
              className="hover:text-[#C4B5FD] font-semibold transition-colors shrink-0 cursor-pointer"
            >
              Accueil
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-white/40 shrink-0" />
            <span className="text-[#C4B5FD] font-semibold truncate">
              {meta.shortLabel}
            </span>
          </nav>

          <button
            type="button"
            onClick={() => onNavigatePage('accueil')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-white/25 bg-white/10 text-xs font-semibold text-white hover:bg-white hover:text-[#1B0F3A] transition-colors shrink-0 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Retour à l’accueil</span>
            <span className="sm:hidden">Accueil</span>
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-3.5">
            <p className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-[#C4B5FD]">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#C4B5FD]" />
              {meta.kicker}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-white tracking-[-0.03em] leading-[1.05] text-balance">
              <TextScramble text={meta.title} durationMs={850} />
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-2xl">
              {meta.subtitle}
            </p>
          </div>

          {metrics.length > 0 && (
            <div className="lg:col-span-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/15 p-5 divide-y divide-white/15">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-baseline justify-between gap-3"
                >
                  <span className="text-xs text-white/70">{metric.label}</span>
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#C4B5FD] tabular-nums text-right">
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
    <section className="bg-[var(--bg)] border-t border-[var(--border)] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-5">
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3">
          {prevPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(prevPage)}
              className="btn-outline min-h-[44px]"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{PAGE_CONFIG[prevPage].shortLabel}</span>
            </button>
          )}
          {nextPage && (
            <button
              type="button"
              onClick={() => onNavigatePage(nextPage)}
              className="btn-outline min-h-[44px]"
            >
              <span className="truncate">{PAGE_CONFIG[nextPage].shortLabel}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onPrimaryCta ?? (() => onNavigatePage('consultation'))}
          className="w-full md:w-auto btn-primary min-h-[46px]"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  );
}
