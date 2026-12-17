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
  formatEurApprox,
  formatFcfa,
  IMG_LOGO,
} from '../data/catalog';
import type { ConsultationMode, ConsultationType, PageId } from '../types';
import { HomeSectionsDirectory } from './HomeSectionsDirectory';
import { ResilientImage } from './ResilientImage';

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Colonne gauche */}
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                Sanctuaire Spirituel · Maître FAWABO
              </p>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#091145] tracking-tight leading-[1.08] text-balance">
                Consultations spirituelles, pharmacopée traditionnelle et
                rituels d’harmonie
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Voyance sacrée, 6 savons médicinaux, 5 parfums rituels, 20
                remèdes ancestraux et travaux affectifs conduits avec méthode,
                transparence et discrétion absolue.
              </p>

              <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0" />
                  <span>
                    Séance individuelle en ligne (vidéo/WhatsApp) ou au
                    sanctuaire
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0" />
                  <span>
                    Règlement sécurisé par Mobile Money, Carte Bancaire ou PayPal
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#9B6F14] shrink-0" />
                  <span>
                    Envoi des préparations sous pli neutre et suivi continu
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onStartConsultation(selectedType)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
                >
                  <span>Prendre rendez-vous</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigatePage('pharmacopee')}
                  className="px-6 py-3.5 rounded-xl border border-slate-200 bg-white text-[#091145] text-sm font-semibold hover:border-[#091145] transition-colors cursor-pointer"
                >
                  Voir les 20 remèdes
                </button>
              </div>
            </div>

            {/* Colonne droite : Carte interactive d'orientation directe */}
            <div className="lg:col-span-6">
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xl shadow-[#091145]/[0.07] p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                      Orientation Directe
                    </p>
                    <h2 className="text-xl sm:text-2xl font-bold text-[#091145] mt-1">
                      Estimez et préparez votre séance
                    </h2>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-[#9B6F14] shrink-0" />
                </div>

                {/* Choix du besoin */}
                <div className="space-y-2.5">
                  <label className="block text-xs font-semibold text-slate-600">
                    1. Domaine de votre demande
                  </label>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {CONSULTATION_OPTIONS.map((opt) => {
                      const active = selectedType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedType(opt.id)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#FBF5E6] border-[#D4A843] text-[#091145]'
                              : 'bg-[#F7F9FB] border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          {opt.label}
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
                  <div className="grid grid-cols-2 gap-2 p-1 bg-[#F7F9FB] rounded-xl border border-slate-200">
                    <button
                      type="button"
                      onClick={() => setMode('en_ligne')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        mode === 'en_ligne'
                          ? 'bg-white text-[#091145] shadow-sm'
                          : 'text-slate-600 hover:text-[#091145]'
                      }`}
                    >
                      En ligne (Vidéo / WhatsApp)
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('presentiel')}
                      className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        mode === 'presentiel'
                          ? 'bg-white text-[#091145] shadow-sm'
                          : 'text-slate-600 hover:text-[#091145]'
                      }`}
                    >
                      Au Sanctuaire
                    </button>
                  </div>
                </div>

                {/* Résumé tarifaire & contenu */}
                <div className="bg-[#F7F9FB] border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Tarif de la séance
                      </p>
                      <p className="font-mono text-2xl font-bold text-[#091145] tabular-nums mt-0.5">
                        {formatFcfa(activeOption.priceFcfa)}
                      </p>
                      <p className="font-mono text-xs text-slate-500 tabular-nums">
                        {formatEurApprox(activeOption.priceFcfa)}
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
                  className="w-full py-3.5 px-5 rounded-xl bg-[#091145] text-white text-sm font-semibold hover:bg-[#101D63] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#D4A843]" />
                  <span>Choisir mon créneau &amp; finaliser</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                  <Lock className="w-3 h-3 text-[#9B6F14]" />
                  <span>Dossier chiffré · Réponse et confirmation immédiates</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bandeau indicateurs clés */}
      <section className="bg-[#F7F9FB] border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="space-y-1">
            <p className="font-mono text-2xl font-bold text-[#091145] tabular-nums">
              6 &amp; 5
            </p>
            <p className="text-xs font-medium text-slate-600">
              Savons sacrés et parfums rituels consacrés
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-bold text-[#091145] tabular-nums">
              20
            </p>
            <p className="text-xs font-medium text-slate-600">
              Médicaments traditionnels de la pharmacopée
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-bold text-[#091145] tabular-nums">
              7j/7
            </p>
            <p className="text-xs font-medium text-slate-600">
              Consultations en ligne et au sanctuaire (09h–21h)
            </p>
          </div>
          <div className="space-y-1">
            <p className="font-mono text-2xl font-bold text-[#9B6F14] tabular-nums">
              100 %
            </p>
            <p className="text-xs font-medium text-slate-600">
              Confidentialité et expédition sous pli neutre
            </p>
          </div>
        </div>
      </section>

      {/* Répertoire complet des 6 pages dédiées */}
      <HomeSectionsDirectory onNavigatePage={onNavigatePage} />

      {/* Bloc d'autorité bleu nuit (#091145) avec l'emblème officiel FAWABO */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#091145] text-white rounded-2xl p-6 sm:p-10 lg:p-12 grid lg:grid-cols-12 gap-8 items-center border border-[#D4A843]/25">
            <div className="lg:col-span-5 aspect-[4/3] rounded-xl overflow-hidden bg-[#080F3E] border border-[#D4A843]/30 flex items-center justify-center">
              <ResilientImage
                src={IMG_LOGO}
                alt="Emblème officiel FAWABO Spiritualiste"
                title="FAWABO Spiritualiste"
                className="w-full h-full object-contain"
              />
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F3D37A]">
                Méthode &amp; Engagement du Maître
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight text-balance">
                Un accompagnement structuré, du premier diagnostic jusqu’au
                résultat
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Chaque situation familiale, professionnelle ou de santé fait
                l’objet d’une lecture claire avant toute prescription. Aucun
                remède n’est proposé sans posologie, précaution ni suivi.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage('consultation')}
                  className="px-6 py-3 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
                >
                  Réserver une consultation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigatePage('temoignages')}
                  className="px-6 py-3 rounded-xl border border-slate-600 text-white text-sm font-semibold hover:border-[#F3D37A] hover:text-[#F3D37A] transition-colors cursor-pointer"
                >
                  Lire les témoignages
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
