import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CONSULTATION_OPTIONS,
  IMG_HERO,
  IMG_LOGO,
} from '../data/catalog';
import type { ConsultationMode, ConsultationType, PageId } from '../types';
import { HomeSectionsDirectory } from './HomeSectionsDirectory';
import { NumberTicker } from './NumberTicker';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard, SpotlightGrid } from './SpotlightGrid';
import { TextScramble } from './TextScramble';

interface HomePageProps {
  onNavigatePage: (page: PageId) => void;
  onStartConsultation: (type: ConsultationType) => void;
}

export function HomePage({
  onNavigatePage,
  onStartConsultation,
}: HomePageProps) {
  const [selectedType, setSelectedType] = useState<ConsultationType>('voyance');
  const [mode, setMode] = useState<ConsultationMode>('en_ligne');

  const activeOption = useMemo(
    () =>
      CONSULTATION_OPTIONS.find((o) => o.id === selectedType) ??
      CONSULTATION_OPTIONS[0],
    [selectedType],
  );

  return (
    <div className="bg-[var(--black)] text-[var(--light)]">
      {/* Hero éditorial sombre bordeaux / or avec image masquée en douceur */}
      <section className="relative orv-hero-ambient border-b border-[var(--hairline)] overflow-hidden">
        {/* Image d'ambiance centrée et fondue latéralement dans le fond sombre */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-full max-w-3xl opacity-[0.22] dark:opacity-[0.24] orv-hero-photo-mask"
        >
          <ResilientImage
            src={IMG_HERO}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[var(--hero-bg)]/70 via-transparent to-[var(--hero-bg)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Colonne gauche : Identité monumentale serif */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-soft)]">
                Sanctuaire Spirituel · Maître FAWABO
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-semibold text-[var(--light)] tracking-tight leading-[1.06] text-balance">
                <TextScramble
                  text="Consultations spirituelles, phytothérapie traditionnelle et rituels d’harmonie"
                  durationMs={1000}
                />
              </h1>

              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed max-w-xl">
                Voyance sacrée, 6 savons médicinaux, 5 parfums rituels, 20
                remèdes ancestraux et travaux affectifs conduits avec méthode,
                transparence et discrétion absolue.
              </p>

              <ul className="space-y-2.5 text-sm text-[var(--light)]/90 pt-0.5">
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--gold-soft)] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Séance individuelle en ligne (vidéo / WhatsApp) ou au
                    sanctuaire
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--gold-soft)] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Tarif et honoraires discutés en privé avec le spiritualiste
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[var(--gold-soft)] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Envoi des préparations sous pli neutre et suivi continu
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#f6efe4] text-sm font-semibold transition-colors cursor-pointer min-h-[48px] shadow-lg shadow-black/30"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('pharmacopee')}
                  className="px-7 py-3.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-1)]/60 text-[var(--light)] text-sm font-medium hover:border-[var(--gold)] hover:bg-[var(--surface-2)] transition-colors text-center cursor-pointer min-h-[48px]"
                >
                  Voir les 20 remèdes
                </button>
              </div>
            </div>

            {/* Colonne droite : Carte d'orientation directe façon pilier bordeaux/or */}
            <div className="lg:col-span-6">
              <div className="orv-pillar-surface rounded-2xl p-5 sm:p-8 space-y-5 sm:space-y-6 shadow-2xl shadow-black/30">
                <div className="flex items-start justify-between gap-4 border-b border-[var(--hairline)] pb-4 sm:pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                      Orientation Directe
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--light)] mt-1">
                      Préparez votre consultation
                    </h2>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[var(--gold-soft)] shrink-0" />
                </div>

                {/* Choix du besoin */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-medium text-[var(--muted)]">
                    01. Domaine de votre demande
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {CONSULTATION_OPTIONS.map((opt) => {
                      const active = selectedType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedType(opt.id)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer min-h-[44px] flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[var(--accent)]/18 border-[var(--gold)] text-[var(--light)]'
                              : 'bg-[var(--surface-2)]/70 border-[var(--hairline)] text-[var(--muted)] hover:border-[var(--hairline-strong)] hover:text-[var(--light)]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className="sm:hidden font-mono text-[11px] text-[var(--gold-soft)] shrink-0 tabular-nums">
                            {opt.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mode de séance */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-medium text-[var(--muted)]">
                    02. Format souhaité
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-[var(--surface-1)] rounded-full border border-[var(--hairline)]">
                    <button
                      type="button"
                      onClick={() => setMode('en_ligne')}
                      className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center text-center min-h-[40px] ${
                        mode === 'en_ligne'
                          ? 'bg-[var(--accent)] text-[#f6efe4]'
                          : 'text-[var(--muted)] hover:text-[var(--light)]'
                      }`}
                    >
                      <span className="sm:hidden">En ligne (Vidéo)</span>
                      <span className="hidden sm:inline">
                        En ligne (Vidéo / WhatsApp)
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('presentiel')}
                      className={`py-2.5 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center text-center min-h-[40px] ${
                        mode === 'presentiel'
                          ? 'bg-[var(--accent)] text-[#f6efe4]'
                          : 'text-[var(--muted)] hover:text-[var(--light)]'
                      }`}
                    >
                      Au Sanctuaire
                    </button>
                  </div>
                </div>

                {/* Résumé & modalités */}
                <div className="bg-[var(--surface-1)]/80 border border-[var(--hairline)] rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-[var(--muted)]">
                        Honoraires &amp; modalités
                      </p>
                      <p className="font-display text-xl sm:text-2xl font-semibold text-[var(--light)] mt-0.5">
                        Tarif convenu en privé
                      </p>
                      <p className="text-xs text-[var(--muted)]">
                        À discuter directement avec Maître FAWABO
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[var(--gold-soft)] tabular-nums">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{activeOption.duration}</span>
                      </p>
                      <p className="text-[11px] text-[var(--muted)] mt-1">
                        {mode === 'en_ligne'
                          ? 'Distance · Mondial'
                          : 'Sur place'}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-[var(--hairline)] text-xs text-[var(--muted)]">
                    {activeOption.stepsIncluded.map((step) => (
                      <li key={step}>· {step}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="w-full py-3.5 px-5 rounded-full bg-[var(--gold)] hover:bg-[var(--gold-soft)] text-[#1a1114] text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Remplir le formulaire de réservation</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--muted)] text-center">
                  <Lock className="w-3 h-3 text-[var(--gold-soft)] shrink-0" />
                  <span>
                    Sans compte ni paiement en ligne · Confirmation par e-mail
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau indicateurs clés façon frame sombre */}
      <section className="bg-[var(--surface-1)] border-b border-[var(--hairline)] py-7 sm:py-9">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--light)] tabular-nums">
              6 &amp; 5
            </p>
            <p className="text-xs font-medium text-[var(--muted)] leading-snug">
              Savons sacrés et parfums rituels consacrés
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--light)] tabular-nums">
              <NumberTicker value={20} />
            </p>
            <p className="text-xs font-medium text-[var(--muted)] leading-snug">
              Médicaments traditionnels de la phytothérapie
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--light)] tabular-nums">
              7j/7
            </p>
            <p className="text-xs font-medium text-[var(--muted)] leading-snug">
              Consultations en ligne et au sanctuaire (07h–19h)
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--gold-soft)] tabular-nums">
              <NumberTicker value={100} suffix=" %" />
            </p>
            <p className="text-xs font-medium text-[var(--muted)] leading-snug">
              Confidentialité et expédition sous pli neutre
            </p>
          </div>
        </div>
      </section>

      {/* Manifeste éditorial & signification de FAWABO (FA + BO) */}
      <section className="py-16 sm:py-24 bg-[var(--black)] border-b border-[var(--hairline)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-soft)]">
              Origine &amp; Signification · FAWABO
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--light)] leading-[1.12] text-balance">
              <TextScramble
                text="Deux mots sacrés unis dans une même tradition"
                durationMs={950}
              />
            </h2>
            <p className="font-display text-2xl sm:text-3xl font-medium leading-[1.3] text-[var(--grey-stmt)] text-balance">
              FAWABO est la composition de deux savoirs complémentaires :{' '}
              <span className="text-[var(--gold-soft)] italic">« Fa »</span>,
              qui éclaire le passé, le présent et le futur, et{' '}
              <span className="text-[var(--light)] italic">« BO »</span>, qui
              renforce la puissance des médicaments traditionnels.
            </p>
          </div>

          {/* 2 grandes cartes piliers FA & BO façon orv-themes-pillars */}
          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            <article className="orv-pillar-surface rounded-2xl p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-soft)]">
                    01. Système Divinatoire
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)] tabular-nums">
                    Passé · Présent · Futur
                  </span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--light)] tracking-wide">
                  FA
                </h3>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  Un système divinatoire ancestral composé de{' '}
                  <strong className="text-[var(--light)] font-semibold">
                    16 signes majeurs
                  </strong>{' '}
                  répartis sur{' '}
                  <strong className="text-[var(--light)] font-semibold">
                    256 signes associés
                  </strong>
                  , capable de parler avec clarté du passé, du présent et du
                  futur.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-[var(--hairline)]">
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--gold-soft)] tabular-nums">
                    <NumberTicker value={16} />
                  </p>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Signes majeurs du Fa
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl sm:text-3xl font-semibold text-[var(--light)] tabular-nums">
                    <NumberTicker value={256} />
                  </p>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Signes associés
                  </p>
                </div>
              </div>
            </article>

            <article className="orv-pillar-surface-warm rounded-2xl p-6 sm:p-9 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-soft)]">
                    02. Alliance Sacrée
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)]">
                    Force des remèdes
                  </span>
                </div>
                <h3 className="font-display text-4xl sm:text-5xl font-semibold text-[var(--light)] tracking-wide">
                  BO
                </h3>
                <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                  L’association d’ingrédients consacrés comme le{' '}
                  <strong className="text-[var(--light)] font-semibold">
                    piment de Guinée
                  </strong>
                  , les{' '}
                  <strong className="text-[var(--light)] font-semibold">
                    plantes
                  </strong>{' '}
                  et{' '}
                  <strong className="text-[var(--light)] font-semibold">
                    quelques signes de Fa
                  </strong>{' '}
                  afin d’appeler les esprits pour rendre plus efficaces les
                  médicaments traditionnels.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[var(--hairline)] text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-[var(--gold-soft)]">
                    Piment de Guinée
                  </p>
                  <p className="text-[var(--muted)]">Ingrédient clé</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[var(--gold-soft)]">
                    Plantes
                  </p>
                  <p className="text-[var(--muted)]">Phytothérapie</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[var(--gold-soft)]">
                    Signes de Fa
                  </p>
                  <p className="text-[var(--muted)]">Appel des esprits</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Répertoire complet des 6 pages dédiées */}
      <HomeSectionsDirectory onNavigatePage={onNavigatePage} />

      {/* Bloc d'autorité sombre avec l'emblème officiel FAWABO & 4 piliers Spotlight */}
      <section className="py-14 sm:py-20 bg-[var(--black)] border-t border-[var(--hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="orv-pillar-surface rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-[#090708] border border-[var(--hairline-strong)] flex items-center justify-center p-2">
              <ResilientImage
                src={IMG_LOGO}
                alt="Emblème officiel FAWABO Spiritualiste"
                title="FAWABO Spiritualiste"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-soft)]">
                Méthode &amp; Engagement du Maître
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[var(--light)] leading-[1.08] text-balance">
                <TextScramble
                  text="Un accompagnement structuré, du premier diagnostic jusqu’au résultat"
                  durationMs={950}
                />
              </h2>
              <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                Chaque situation familiale, professionnelle ou de santé fait
                l’objet d’une lecture claire avant toute prescription. Aucun
                remède n’est proposé sans posologie, précaution ni suivi.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('consultation')}
                  className="px-7 py-3.5 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#f6efe4] text-sm font-semibold transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Réserver une consultation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('temoignages')}
                  className="px-7 py-3.5 rounded-full border border-[var(--hairline-strong)] text-[var(--light)] text-sm font-medium hover:border-[var(--gold)] hover:bg-[var(--surface-2)] transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Lire les témoignages
                </button>
              </div>
            </div>

            {/* 4 piliers sur fond sombre avec Spotlight Hover or vieilli */}
            <div className="lg:col-span-12 pt-6 border-t border-[var(--hairline)]">
              <SpotlightGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    num: '01.',
                    title: 'Diagnostic Précis',
                    text: 'Lecture personnalisée de votre situation avant toute recommandation.',
                  },
                  {
                    num: '02.',
                    title: 'Plantes Consacrées',
                    text: 'Savons, parfums et décoctions préparés selon la tradition FAWABO.',
                  },
                  {
                    num: '03.',
                    title: 'Tarif en Privé',
                    text: 'Aucun paiement en ligne : échange direct et discret avec le Maître.',
                  },
                  {
                    num: '04.',
                    title: 'Suivi & Discrétion',
                    text: 'Envoi sous pli neutre et accompagnement jusqu’au résultat.',
                  },
                ].map((pillar) => (
                  <SpotlightCard
                    key={pillar.num}
                    className="bg-[var(--surface-2)] border border-[var(--hairline)] rounded-2xl p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[var(--gold-soft)] tabular-nums">
                      {pillar.num}
                    </p>
                    <h3 className="text-base font-semibold text-[var(--light)] mt-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[var(--muted)] leading-relaxed mt-1.5">
                      {pillar.text}
                    </p>
                  </SpotlightCard>
                ))}
              </SpotlightGrid>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
