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
    <div className="bg-white text-[#091145]">
      {/* Hero Split : Proposition à gauche · Module d'orientation interactif à droite */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Colonne gauche */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                Sanctuaire Spirituel · Maître FAWABO
              </p>

              <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-extrabold text-[#091145] tracking-tight leading-[1.12] text-balance">
                <TextScramble
                  text="Consultations spirituelles, phytothérapie traditionnelle et rituels d’harmonie"
                  durationMs={1000}
                />
              </h1>

              <p className="text-sm sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Voyance sacrée, 6 savons médicinaux, 5 parfums rituels, 20
                remèdes ancestraux et travaux affectifs conduits avec méthode,
                transparence et discrétion absolue.
              </p>

              <ul className="space-y-2 text-sm text-slate-700 pt-0.5">
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Séance individuelle en ligne (vidéo/WhatsApp) ou au
                    sanctuaire
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Tarif et honoraires discutés en privé avec le spiritualiste
                  </span>
                </li>
                <li className="flex items-start sm:items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0 mt-0.5 sm:mt-0" />
                  <span>
                    Envoi des préparations sous pli neutre et suivi continu
                  </span>
                </li>
              </ul>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer min-h-[46px]"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('pharmacopee')}
                  className="px-6 py-3.5 rounded-xl border border-slate-200 bg-white text-[#091145] text-sm font-semibold hover:border-[#091145] transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Voir les 20 remèdes
                </button>
              </div>
            </div>

            {/* Colonne droite : Carte interactive d'orientation directe */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-[#091145]/[0.07] p-4 sm:p-8 space-y-5 sm:space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 sm:pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                      Orientation Directe
                    </p>
                    <h2 className="text-lg sm:text-2xl font-bold text-[#091145] mt-1">
                      Estimez et préparez votre séance
                    </h2>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[#9B6F14] shrink-0" />
                </div>

                {/* Choix du besoin */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600">
                    1. Domaine de votre demande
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
                              ? 'bg-[#FBF5E6] border-[#D4A843] text-[#091145]'
                              : 'bg-[#F7F9FB] border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span>{opt.label}</span>
                          <span className="sm:hidden font-mono text-[11px] text-[#9B6F14] shrink-0 tabular-nums">
                            {opt.duration}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mode de séance */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-slate-600">
                    2. Format souhaité
                  </label>
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7F9FB] rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setMode('en_ligne')}
                      className={`py-2.5 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center text-center min-h-[40px] ${
                        mode === 'en_ligne'
                          ? 'bg-white text-[#091145] shadow-sm'
                          : 'text-slate-600 hover:text-[#091145]'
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
                      className={`py-2.5 px-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center justify-center text-center min-h-[40px] ${
                        mode === 'presentiel'
                          ? 'bg-white text-[#091145] shadow-sm'
                          : 'text-slate-600 hover:text-[#091145]'
                      }`}
                    >
                      Au Sanctuaire
                    </button>
                  </div>
                </div>

                {/* Résumé & modalités */}
                <div className="bg-[#F7F9FB] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Honoraires &amp; modalités
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-[#091145] mt-0.5">
                        Tarif convenu en privé
                      </p>
                      <p className="text-xs text-slate-500">
                        À discuter directement avec Maître FAWABO
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-[#9B6F14]">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{activeOption.duration}</span>
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        {mode === 'en_ligne'
                          ? 'Distance · Mondial'
                          : 'Sur place'}
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 pt-3 border-t border-slate-200 text-xs text-slate-700">
                    {activeOption.stepsIncluded.map((step) => (
                      <li key={step}>· {step}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="w-full py-3.5 px-5 rounded-xl bg-[#091145] text-white text-sm font-semibold hover:bg-[#101D63] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer min-h-[48px]"
                >
                  <Calendar className="w-4 h-4 text-[#D4A843]" />
                  <span>Remplir le formulaire de réservation</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
                  <Lock className="w-3 h-3 text-[#9B6F14] shrink-0" />
                  <span>Sans compte ni paiement en ligne · Confirmation par e-mail</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau indicateurs clés */}
      <section className="bg-[#F7F9FB] border-b border-slate-200 py-6 sm:py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <div className="space-y-1 bg-white sm:bg-transparent p-3.5 sm:p-0 rounded-xl sm:rounded-none border border-slate-200/80 sm:border-0">
            <p className="font-mono text-xl sm:text-2xl font-bold text-[#091145] tabular-nums">
              6 &amp; 5
            </p>
            <p className="text-xs font-medium text-slate-600 leading-snug">
              Savons sacrés et parfums rituels consacrés
            </p>
          </div>
          <div className="space-y-1 bg-white sm:bg-transparent p-3.5 sm:p-0 rounded-xl sm:rounded-none border border-slate-200/80 sm:border-0">
            <p className="font-mono text-xl sm:text-2xl font-bold text-[#091145] tabular-nums">
              <NumberTicker value={20} />
            </p>
            <p className="text-xs font-medium text-slate-600 leading-snug">
              Médicaments traditionnels de la phytothérapie
            </p>
          </div>
          <div className="space-y-1 bg-white sm:bg-transparent p-3.5 sm:p-0 rounded-xl sm:rounded-none border border-slate-200/80 sm:border-0">
            <p className="font-mono text-xl sm:text-2xl font-bold text-[#091145] tabular-nums">
              7j/7
            </p>
            <p className="text-xs font-medium text-slate-600 leading-snug">
              Consultations en ligne et au sanctuaire (07h–19h)
            </p>
          </div>
          <div className="space-y-1 bg-white sm:bg-transparent p-3.5 sm:p-0 rounded-xl sm:rounded-none border border-slate-200/80 sm:border-0">
            <p className="font-mono text-xl sm:text-2xl font-bold text-[#9B6F14] tabular-nums">
              <NumberTicker value={100} suffix=" %" />
            </p>
            <p className="text-xs font-medium text-slate-600 leading-snug">
              Confidentialité et expédition sous pli neutre
            </p>
          </div>
        </div>
      </section>

      {/* Répertoire complet des 6 pages dédiées */}
      <HomeSectionsDirectory onNavigatePage={onNavigatePage} />

      {/* Bloc d'autorité bleu nuit (#091145) avec l'emblème officiel FAWABO */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#091145] text-white rounded-2xl p-5 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-6 sm:gap-8 items-center border border-[#D4A843]/25">
            <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#080F3E] border border-[#D4A843]/30 flex items-center justify-center">
              <ResilientImage
                src={IMG_LOGO}
                alt="Emblème officiel FAWABO Spiritualiste"
                title="FAWABO Spiritualiste"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="lg:col-span-7 space-y-4 sm:space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D37A]">
                Méthode &amp; Engagement du Maître
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-balance">
                <TextScramble
                  text="Un accompagnement structuré, du premier diagnostic jusqu’au résultat"
                  durationMs={950}
                />
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Chaque situation familiale, professionnelle ou de santé fait
                l’objet d’une lecture claire avant toute prescription. Aucun
                remède n’est proposé sans posologie, précaution ni suivi.
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('consultation')}
                  className="px-6 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Réserver une consultation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('temoignages')}
                  className="px-6 py-3.5 rounded-xl border border-slate-600 text-white text-sm font-semibold hover:border-[#F3D37A] hover:text-[#F3D37A] transition-colors text-center cursor-pointer min-h-[46px]"
                >
                  Lire les témoignages
                </button>
              </div>
            </div>

            {/* 4 piliers sur fond sombre avec Spotlight Hover */}
            <div className="lg:col-span-12 pt-4 border-t border-white/10">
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
                    className="bg-[#0B1659] border border-white/10 p-5"
                  >
                    <p className="font-mono text-xs font-semibold text-[#F3D37A]">
                      {pillar.num}
                    </p>
                    <h3 className="text-base font-bold text-white mt-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-slate-300 leading-relaxed mt-1.5">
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
