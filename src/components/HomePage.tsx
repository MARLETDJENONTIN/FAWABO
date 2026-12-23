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
    <div className="bg-white text-[#3B0764]">
      {/* Hero minimaliste suisse inspiré de marlet-two.vercel.app : Violet & Blanc pur */}
      <section className="relative bg-[#5B21B6] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15 mix-blend-luminosity"
        >
          <ResilientImage
            src={IMG_HERO}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#5B21B6]/78"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Colonne gauche : Typographie monumentale épurée + curseur clignotant */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-white/80">
                Sanctuaire Spirituel · Maître FAWABO
              </p>

              <h1 className="text-[34px] sm:text-5xl lg:text-[58px] font-semibold text-white tracking-tight leading-[1.06] text-balance">
                <TextScramble
                  text="Consultations du Fa, phytothérapie traditionnelle et rituels d’harmonie"
                  durationMs={1000}
                />
                <span
                  aria-hidden="true"
                  className="inline-block w-[3px] h-[0.92em] bg-white align-middle ml-1.5 animate-blink"
                />
              </h1>

              <p className="text-sm sm:text-lg text-white/85 leading-relaxed max-w-xl">
                Système divinatoire du Fa (16 signes majeurs, 256 signes
                associés), alliance BO (piment de Guinée, plantes et signes de
                Fa), 6 savons sacrés, 5 parfums rituels et 20 médicaments
                traditionnels.
              </p>

              <ul className="space-y-2 text-sm text-white/90">
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Consultations 7j/7 de 07h00 à 19h00 (en ligne ou au
                    sanctuaire)
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Tarif convenu en privé avec Maître FAWABO — sans paiement en
                    ligne
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Envoi des préparations sous pli neutre et suivi discret
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white text-[#5B21B6] text-sm font-semibold hover:bg-white/90 transition-colors cursor-pointer min-h-[48px]"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('pharmacopee')}
                  className="px-7 py-3.5 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors text-center cursor-pointer min-h-[48px]"
                >
                  Voir les 20 remèdes
                </button>
              </div>
            </div>

            {/* Colonne droite : Carte blanche nette d'orientation directe */}
            <div className="lg:col-span-5">
              <div className="bg-white text-[#3B0764] rounded-2xl p-5 sm:p-7 space-y-5 border border-white">
                <div className="flex items-start justify-between gap-4 border-b border-[#5B21B6]/15 pb-4">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-widest text-[#5B21B6]/75">
                      Orientation Directe
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#3B0764] mt-1">
                      Préparez votre séance
                    </h2>
                  </div>
                  <ShieldCheck className="w-5 h-5 text-[#5B21B6] shrink-0" />
                </div>

                {/* Choix du besoin */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#4C1D95]/75">
                    01. Domaine de votre demande
                  </label>
                  <div className="grid grid-cols-1 gap-2">
                    {CONSULTATION_OPTIONS.map((opt) => {
                      const active = selectedType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedType(opt.id)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer min-h-[42px] flex items-center justify-between gap-2 ${
                            active
                              ? 'bg-[#5B21B6] border-[#5B21B6] text-white'
                              : 'bg-white border-[#5B21B6]/20 text-[#3B0764] hover:border-[#5B21B6]'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span
                            className={`font-mono text-[11px] shrink-0 tabular-nums ${
                              active ? 'text-white/85' : 'text-[#5B21B6]'
                            }`}
                          >
                            {opt.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mode de séance */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#4C1D95]/75">
                    02. Format souhaité
                  </label>
                  <div className="grid grid-cols-2 gap-1 p-1 bg-[#5B21B6]/[0.06] rounded-full border border-[#5B21B6]/15">
                    <button
                      type="button"
                      onClick={() => setMode('en_ligne')}
                      className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[38px] ${
                        mode === 'en_ligne'
                          ? 'bg-[#5B21B6] text-white'
                          : 'text-[#4C1D95] hover:text-[#3B0764]'
                      }`}
                    >
                      En ligne
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('presentiel')}
                      className={`py-2 px-3 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[38px] ${
                        mode === 'presentiel'
                          ? 'bg-[#5B21B6] text-white'
                          : 'text-[#4C1D95] hover:text-[#3B0764]'
                      }`}
                    >
                      Au Sanctuaire
                    </button>
                  </div>
                </div>

                <div className="bg-[#5B21B6]/[0.04] border border-[#5B21B6]/15 rounded-xl p-4 flex items-baseline justify-between gap-3">
                  <div>
                    <p className="text-[11px] text-[#4C1D95]/75">Honoraires</p>
                    <p className="text-base font-bold text-[#3B0764]">
                      Tarif convenu en privé
                    </p>
                  </div>
                  <p className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-[#5B21B6] tabular-nums">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeOption.duration}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="w-full py-3.5 px-5 rounded-full bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[46px]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Remplir le formulaire</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#4C1D95]/70 text-center">
                  <Lock className="w-3 h-3 text-[#5B21B6] shrink-0" />
                  <span>Sans compte ni paiement · Réponse par e-mail</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau chiffres clés sur fond blanc pur */}
      <section className="bg-white border-b border-[#5B21B6]/15 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#5B21B6] tabular-nums">
              6 &amp; 5
            </p>
            <p className="text-xs font-medium text-[#4C1D95]/75 leading-snug">
              Savons sacrés et parfums rituels consacrés
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#5B21B6] tabular-nums">
              <NumberTicker value={20} />
            </p>
            <p className="text-xs font-medium text-[#4C1D95]/75 leading-snug">
              Médicaments traditionnels de la phytothérapie
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#5B21B6] tabular-nums">
              7j/7
            </p>
            <p className="text-xs font-medium text-[#4C1D95]/75 leading-snug">
              Consultations en ligne et au sanctuaire (07h–19h)
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl sm:text-3xl font-bold text-[#5B21B6] tabular-nums">
              <NumberTicker value={100} suffix=" %" />
            </p>
            <p className="text-xs font-medium text-[#4C1D95]/75 leading-snug">
              Confidentialité et expédition sous pli neutre
            </p>
          </div>
        </div>
      </section>

      {/* Origine & Signification de FAWABO : FA & BO en strict bicolore Blanc & Violet */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#5B21B6]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#5B21B6]">
              Origine &amp; Signification
            </p>
            <h2 className="text-3xl sm:text-5xl font-semibold text-[#3B0764] tracking-tight leading-[1.08] text-balance">
              <TextScramble
                text="FAWABO : deux mots sacrés unis dans une même tradition"
                durationMs={950}
              />
            </h2>
            <p className="text-base sm:text-lg text-[#4C1D95]/80 leading-relaxed">
              Une alliance ancestrale entre la divination par le{' '}
              <strong className="text-[#5B21B6] font-semibold">Fa</strong> et la
              puissance végétale et spirituelle du{' '}
              <strong className="text-[#5B21B6] font-semibold">BO</strong>.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
            {/* Carte FA : Violet plein, texte blanc pur */}
            <article className="bg-[#5B21B6] text-white rounded-2xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-white/80">
                    01. Système Divinatoire
                  </span>
                  <span className="text-xs font-mono text-white/80">
                    Passé · Présent · Futur
                  </span>
                </div>
                <h3 className="text-4xl sm:text-5xl font-bold text-white tracking-tight">
                  FA
                </h3>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  Un système divinatoire composé de{' '}
                  <strong className="text-white font-semibold">
                    16 signes majeurs
                  </strong>{' '}
                  répartis sur{' '}
                  <strong className="text-white font-semibold">
                    256 signes associés
                  </strong>
                  , capable de parler avec clarté du passé, du présent et du
                  futur.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
                <div>
                  <p className="font-mono text-3xl font-bold text-white tabular-nums">
                    <NumberTicker value={16} />
                  </p>
                  <p className="text-xs text-white/80 mt-1">
                    Signes majeurs du Fa
                  </p>
                </div>
                <div>
                  <p className="font-mono text-3xl font-bold text-white tabular-nums">
                    <NumberTicker value={256} />
                  </p>
                  <p className="text-xs text-white/80 mt-1">Signes associés</p>
                </div>
              </div>
            </article>

            {/* Carte BO : Blanc pur, bordure & typographie violette */}
            <article className="bg-white text-[#3B0764] border border-[#5B21B6]/30 rounded-2xl p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 border-b border-[#5B21B6]/15 pb-4">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#5B21B6]">
                    02. Alliance Sacrée
                  </span>
                  <span className="text-xs font-mono text-[#4C1D95]/75">
                    Force des remèdes
                  </span>
                </div>
                <h3 className="text-4xl sm:text-5xl font-bold text-[#5B21B6] tracking-tight">
                  BO
                </h3>
                <p className="text-sm sm:text-base text-[#4C1D95]/85 leading-relaxed">
                  L’association des ingrédients comme le{' '}
                  <strong className="text-[#3B0764] font-semibold">
                    piment de Guinée
                  </strong>
                  , les{' '}
                  <strong className="text-[#3B0764] font-semibold">
                    plantes
                  </strong>{' '}
                  et{' '}
                  <strong className="text-[#3B0764] font-semibold">
                    quelques signes de Fa
                  </strong>{' '}
                  afin d’appeler les esprits pour rendre plus efficaces les
                  médicaments traditionnels.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#5B21B6]/15 text-xs">
                <div className="space-y-1">
                  <p className="font-semibold text-[#5B21B6]">
                    Piment de Guinée
                  </p>
                  <p className="text-[#4C1D95]/70">Ingrédient clé</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[#5B21B6]">Plantes</p>
                  <p className="text-[#4C1D95]/70">Phytothérapie</p>
                </div>
                <div className="space-y-1">
                  <p className="font-semibold text-[#5B21B6]">Signes de Fa</p>
                  <p className="text-[#4C1D95]/70">Appel des esprits</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Répertoire complet des 6 pages dédiées */}
      <HomeSectionsDirectory onNavigatePage={onNavigatePage} />

      {/* Bloc d'autorité violet plein + 4 piliers Spotlight blancs */}
      <section className="py-16 sm:py-20 bg-white border-t border-[#5B21B6]/15">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-[#5B21B6] text-white rounded-3xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 aspect-[4/3] rounded-2xl overflow-hidden bg-white p-3 flex items-center justify-center">
              <ResilientImage
                src={IMG_LOGO}
                alt="Emblème officiel FAWABO Spiritualiste"
                title="FAWABO Spiritualiste"
                className="w-full h-full object-contain rounded-xl"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">
                Méthode &amp; Engagement du Maître
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white leading-[1.08] text-balance">
                <TextScramble
                  text="Un accompagnement structuré, du premier diagnostic jusqu’au résultat"
                  durationMs={950}
                />
              </h2>
              <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                Chaque situation familiale, professionnelle ou de santé fait
                l’objet d’une lecture claire du Fa avant toute prescription.
                Aucun remède n’est proposé sans posologie, précaution ni suivi.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('consultation')}
                  className="px-7 py-3.5 rounded-full bg-white text-[#5B21B6] text-sm font-semibold hover:bg-white/90 transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Réserver une consultation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('temoignages')}
                  className="px-7 py-3.5 rounded-full border border-white/40 text-white text-sm font-medium hover:bg-white/10 transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Lire les témoignages
                </button>
              </div>
            </div>

            {/* 4 piliers Spotlight Hover blanc sur violet */}
            <div className="lg:col-span-12 pt-6 border-t border-white/20">
              <SpotlightGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    num: '01.',
                    title: 'Lecture du Fa',
                    text: '16 signes majeurs et 256 signes associés pour un diagnostic clair.',
                  },
                  {
                    num: '02.',
                    title: 'Alliance BO',
                    text: 'Piment de Guinée, plantes et signes de Fa renforçant chaque remède.',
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
                    className="bg-white/10 border border-white/20 rounded-2xl p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-white/90 tabular-nums">
                      {pillar.num}
                    </p>
                    <h3 className="text-base font-semibold text-white mt-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-white/80 leading-relaxed mt-1.5">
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
