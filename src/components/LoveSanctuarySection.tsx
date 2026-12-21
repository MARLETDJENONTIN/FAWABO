import { Check, Clock, Heart, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import {
  IMG_AMOUR,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type { PageId, RemedyItem } from '../types';
import { AnimatedAccordion } from './AnimatedAccordion';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard, SpotlightGrid } from './SpotlightGrid';

interface LoveSanctuarySectionProps {
  onNavigatePage: (page: PageId) => void;
  onSelectLoveConsultation: () => void;
  onAddToCart: (item: RemedyItem) => void;
  cartIds: Set<string>;
}

const LOVE_STEPS = [
  {
    step: '01.',
    title: 'Lecture Comparée des Liens',
    detail:
      'Maître FAWABO analyse les deux prénoms et l’état énergétique du couple afin d’identifier la cause réelle : malentendu, lassitude, influence familiale ou tiers nuisible.',
  },
  {
    step: '02.',
    title: 'Apaisement & Levée des Blocages',
    detail:
      'Avant tout rapprochement, les colères accumulées et les ombres extérieures sont dissipées par des prières de pacification et des bains purificateurs.',
  },
  {
    step: '03.',
    title: 'Cérémonie de Retour ou d’Union Éternelle',
    detail:
      'Les bougies de concorde, huiles sacrées et scellements nominatifs réveillent l’attachement sincère ou consolident la fidélité durable du foyer.',
  },
  {
    step: '04.',
    title: 'Suivi Discret & Clôture Protectrice',
    detail:
      'Vous recevez des conseils concrets d’attitude et de parole pendant 7 à 14 jours afin que la réconciliation demeure stable et naturelle.',
  },
];

const LOVE_FAQ = [
  {
    q: 'Que faut-il préparer avant une demande de Retour d’affection ?',
    a: 'Les prénoms et noms complets des deux personnes, si possible vos dates de naissance, et un résumé sincère de ce qui a provoqué l’éloignement.',
  },
  {
    q: 'Quelle est la différence entre Retour d’affection et Unions éternelles ?',
    a: 'Le Retour d’affection agit lorsque le lien est rompu, refroidi ou menacé par un silence prolongé. L’Union éternelle protège et scelle un couple déjà réuni ou en voie d’engagement officiel contre l’infidélité et les jalousies.',
  },
  {
    q: 'Ces rituels respectent-ils la liberté et la paix du foyer ?',
    a: 'Oui. La tradition FAWABO travaille uniquement par harmonisation et pacification des cœurs, sans jamais provoquer de malaise ou d’agitation négative.',
  },
];

export function LoveSanctuarySection({
  onNavigatePage,
  onSelectLoveConsultation,
  onAddToCart,
  cartIds,
}: LoveSanctuarySectionProps) {
  const loveItems = REMEDIES_CATALOG.filter((item) => item.category === 'amour');
  const marriagePerfume = REMEDIES_CATALOG.find(
    (item) => item.id === 'parfum-marier-facilement',
  );

  return (
    <div className="bg-[var(--surface-1)] text-[var(--light)]">
      <PageIntro
        pageId="amour"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Travaux Affectifs', value: 'Retour & Union éternelle' },
          { label: 'Durée du travail', value: '7 à 14 jours suivis' },
          { label: 'Discrétion', value: 'Confidentialité absolue' },
        ]}
      />

      {/* Présentation principale */}
      <section className="py-14 lg:py-16 border-b border-[var(--hairline)] bg-[var(--surface-1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div
            className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-2)] aspect-[4/3] lg:aspect-[4/5]"
            style={{ viewTransitionName: 'dir-photo-amour' }}
          >
            <ResilientImage
              src={IMG_AMOUR}
              alt="Autel sacré de Maître FAWABO dédié aux rituels d'amour et d'unions éternelles"
              title="Plan Sentimental · FAWABO"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Philosophie Affective du Sanctuaire
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--light)] tracking-tight leading-tight">
              Apaiser les cœurs, lever les obstacles et sceller le foyer
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Une séparation brutale, un silence inexpliqué ou une suite de
              fiançailles avortées s’accompagnent souvent de blocages invisibles
              ou d’influences extérieures. Maître FAWABO intervient avec mesure
              et précision pour restaurer la confiance et bâtir une entente
              durable.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-[var(--hairline)] text-xs text-[var(--muted)]">
              <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4 space-y-1.5">
                <p className="font-bold text-[var(--light)] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[var(--gold-soft)]" />
                  <span>Secret Professionnel Total</span>
                </p>
                <p>
                  Aucune identité ni situation n’est divulguée. Les échanges et
                  envois restent strictement confidentiels.
                </p>
              </div>
              <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4 space-y-1.5">
                <p className="font-bold text-[var(--light)] flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-[var(--gold-soft)]" />
                  <span>À Distance ou Au Sanctuaire</span>
                </p>
                <p>
                  Les cérémonies nominales s’accomplissent aussi efficacement à
                  distance qu’en présentiel.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1">
              <button
                type="button"
                onClick={onSelectLoveConsultation}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[var(--accent)] text-[#f6efe4] text-xs sm:text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors text-center cursor-pointer min-h-[46px]"
              >
                Demander une étude amoureuse
              </button>
              <span className="text-xs text-[var(--muted)] text-center sm:text-left">
                Étude astrale sur prénoms · Séance de 60 min
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Les 2 Grands Travaux + Parfum Mariage */}
      <section className="py-14 lg:py-16 border-b border-[var(--hairline)] bg-[var(--surface-2)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Protocoles Affectifs Détaillés
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
              Les Rituels &amp; Préparations d’Amour
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {loveItems.map((item, idx) => {
              const inCart = cartIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:shadow-lg hover:shadow-black/30 p-6 sm:p-8 flex flex-col justify-between gap-6 transition-all"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[var(--gold-soft)]">
                        0{idx + 1}. Travail Sacré
                      </span>
                      <span className="font-mono text-[var(--muted)]">
                        {item.format}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold text-[var(--light)]">
                        {item.name}
                      </h3>
                      <p className="text-xs font-medium text-[var(--muted)] mt-1">
                        {item.subtitle}
                      </p>
                    </div>

                    <p className="text-sm text-[var(--light)]/85 leading-relaxed">
                      {item.description}
                    </p>

                    <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4 space-y-2.5 text-xs">
                      <p className="text-[var(--light)]/85">
                        <span className="font-semibold text-[var(--light)]">
                          Éléments consacrés :
                        </span>{' '}
                        {item.ingredients}
                      </p>
                      <p className="text-[var(--light)]/85">
                        <span className="font-semibold text-[var(--light)]">
                          Démarche :
                        </span>{' '}
                        {item.usageRitual}
                      </p>
                      <p className="text-[var(--light)]/85 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0" />
                        <span>
                          <strong className="text-[var(--light)]">Durée :</strong>{' '}
                          {item.durationCure}
                        </span>
                      </p>
                      <p className="text-[var(--muted)]">
                        <span className="font-semibold text-[var(--light)]/85">
                          Précaution :
                        </span>{' '}
                        {item.precautions}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                    <div>
                      <p className="text-sm font-bold text-[var(--light)]">
                        Tarif discuté en privé
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        Convenu avec Maître FAWABO
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[44px] ${
                        inCart
                          ? 'bg-[var(--accent)]/15 text-[var(--gold-soft)] border border-[var(--gold)]'
                          : 'bg-[var(--accent)] text-[#f6efe4] hover:bg-[var(--accent-hover)]'
                      }`}
                    >
                      {inCart ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Sélectionné</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Joindre à ma consultation</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {marriagePerfume && (
            <div className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Complément Recommandé</span>
                </p>
                <h3 className="text-2xl font-bold text-[var(--light)]">
                  {marriagePerfume.name}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {marriagePerfume.description} ({marriagePerfume.durationCure}).
                </p>
              </div>
              <div className="flex items-center justify-between md:justify-end gap-4 w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-[var(--hairline)] shrink-0">
                <div className="text-left md:text-right">
                  <p className="text-sm font-bold text-[var(--light)]">
                    Tarif discuté en privé
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    Convenu avec le Maître
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onAddToCart(marriagePerfume)}
                  className="px-5 py-3 rounded-xl bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] text-xs font-semibold hover:bg-[var(--surface-3)] transition-colors cursor-pointer min-h-[44px]"
                >
                  {cartIds.has(marriagePerfume.id)
                    ? 'Ajouté ✓'
                    : 'Ajouter ce parfum'}
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Déroulement en 4 étapes (cartes bordeaux/or contrastées) + FAQ */}
      <section className="py-14 lg:py-16 bg-[var(--surface-1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                Méthode Étape par Étape
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
                Comment se déroule un accompagnement amoureux
              </h2>
            </div>

            <SpotlightGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {LOVE_STEPS.map((st) => (
                <SpotlightCard
                  key={st.step}
                  className="bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] border border-[var(--hairline)] p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <p className="font-mono text-sm font-semibold text-[var(--gold-soft)]">
                      {st.step}
                    </p>
                    <h3 className="text-lg font-bold leading-snug">
                      {st.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] leading-relaxed">
                      {st.detail}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </SpotlightGrid>
          </div>

          <div className="pt-10 border-t border-[var(--hairline)] space-y-6 max-w-4xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
              Questions Fréquentes — Plan Sentimental
            </h2>
            <AnimatedAccordion
              defaultOpenIndex={0}
              items={LOVE_FAQ.map((item) => ({
                question: item.q,
                answer: item.a,
              }))}
            />
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="pharmacopee"
        nextPage="consultation"
        onNavigatePage={onNavigatePage}
        ctaLabel="Réserver une consultation amoureuse"
        onPrimaryCta={onSelectLoveConsultation}
      />
    </div>
  );
}
