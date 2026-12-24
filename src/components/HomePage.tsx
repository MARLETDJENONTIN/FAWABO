import {
  ArrowRight,
  Check,
  Clock,
  Heart,
  Leaf,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  DEFAULT_TESTIMONIALS,
  DOMAIN_LABELS,
  IMG_AMOUR,
  IMG_HERO,
  IMG_LOGO,
} from '../data/catalog';
import type { ConsultationType, PageId } from '../types';
import { AnimatedAccordion } from './AnimatedAccordion';
import { HomeSectionsDirectory } from './HomeSectionsDirectory';
import { NumberTicker } from './NumberTicker';
import { ResilientImage } from './ResilientImage';
import { SpotlightCard, SpotlightGrid } from './SpotlightGrid';
import { TextScramble } from './TextScramble';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface HomePageProps {
  onNavigatePage: (page: PageId) => void;
  onStartConsultation: (type: ConsultationType) => void;
}

const HOME_FAQ = [
  {
    q: 'Que signifie exactement FAWABO ?',
    a: 'FAWABO réunit deux mots sacrés : le Fa, système divinatoire de 16 signes majeurs répartis sur 256 signes associés capable de parler du passé, du présent et du futur ; et le BO, l’association du piment de Guinée, des plantes et de quelques signes de Fa afin d’appeler les esprits pour rendre plus efficaces les médicaments traditionnels.',
  },
  {
    q: 'Quels sont les horaires de consultation ?',
    a: 'Maître FAWABO consulte 7j/7 de 07h00 à 19h00, en ligne (vidéo ou WhatsApp privé) ou en présentiel au sanctuaire.',
  },
  {
    q: 'Comment sont fixés les honoraires et tarifs des remèdes ?',
    a: 'Aucun paiement en ligne n’est demandé sur le site. Les tarifs de la consultation et des préparations traditionnelles sont discutés directement et en toute confidentialité avec Maître FAWABO.',
  },
  {
    q: 'Les envois et échanges sont-ils confidentiels ?',
    a: 'Oui. Chaque dossier est strictement privé et toutes les préparations (savons, parfums, phytothérapie) sont expédiées sous pli neutre avec posologie écrite.',
  },
];

export function HomePage({
  onNavigatePage,
  onStartConsultation,
}: HomePageProps) {
  const featuredReviews = DEFAULT_TESTIMONIALS.slice(0, 3);

  return (
    <div className="bg-white text-[#2F1C6A]">
      {/* 1. HERO SPLIT STYLE HOSTINGER : Blanc pur + Violet électrique #673DE6 + Violet profond #2F1C6A */}
      <section className="bg-white border-b border-[#673DE6]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Colonne gauche : proposition de valeur, checkmarks, CTA #673DE6 */}
          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#673DE6]/[0.08] text-[#673DE6] text-xs font-bold tracking-wide">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sanctuaire Spirituel · Maître FAWABO</span>
            </p>

            <h1 className="text-[36px] sm:text-5xl lg:text-[54px] font-extrabold text-[#2F1C6A] tracking-tight leading-[1.08] text-balance">
              <TextScramble
                text="Tout pour votre clarté spirituelle et vos remèdes traditionnels"
                durationMs={950}
              />
            </h1>

            <p className="text-base sm:text-lg text-[#2F1C6A]/75 leading-relaxed max-w-xl">
              L’alliance authentique du{' '}
              <strong className="font-bold text-[#2F1C6A]">Fa</strong> (16
              signes majeurs, 256 signes associés) et du{' '}
              <strong className="font-bold text-[#2F1C6A]">BO</strong> (piment
              de Guinée, plantes et signes de Fa) pour vos consultations privées.
            </p>

            <ul className="space-y-3 text-sm sm:text-[15px] text-[#2F1C6A]">
              {[
                'Consultations 7j/7 de 07h00 à 19h00 (en ligne ou au sanctuaire)',
                '6 savons sacrés, 5 parfums rituels & 20 médicaments traditionnels',
                'Tarif convenu directement en privé — sans paiement en ligne',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="w-5 h-5 text-[#673DE6] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onStartConsultation('voyance')}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm sm:text-base font-bold transition-colors shadow-lg shadow-[#673DE6]/25 cursor-pointer min-h-[52px]"
              >
                <span>Prendre rendez-vous</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigatePage('pharmacopee')}
                className="px-7 py-4 rounded-lg border border-[#2F1C6A]/25 text-[#2F1C6A] text-sm sm:text-base font-bold hover:border-[#673DE6] hover:text-[#673DE6] transition-colors text-center cursor-pointer min-h-[52px]"
              >
                Voir les 20 remèdes
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#2F1C6A]/70 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#673DE6]" />
                Confidentialité absolue
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#673DE6]" />
                Réponse rapide par e-mail
              </span>
            </div>
          </div>

          {/* Colonne droite : Visuel sanctuaire encadré façon Hostinger */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-2xl overflow-hidden border border-[#673DE6]/20 shadow-2xl shadow-[#2F1C6A]/15 bg-[#2F1C6A] aspect-[4/3]">
              <ResilientImage
                src={IMG_HERO}
                alt="Sanctuaire spirituel FAWABO — consultations du Fa et phytothérapie traditionnelle"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2F1C6A]/65 via-transparent to-transparent" />
            </div>

            {/* Carte flottante compacte façon Hostinger */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-left-6 bg-white rounded-xl border border-[#673DE6]/20 shadow-xl shadow-[#2F1C6A]/12 p-4 flex items-center gap-3.5 max-w-xs">
              <div className="w-11 h-11 rounded-lg bg-[#673DE6] text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-[#2F1C6A]">
                  16 signes majeurs · 256 associés
                </p>
                <p className="text-[11px] text-[#2F1C6A]/70">
                  Passé, présent &amp; futur par le Fa
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BANDEAU CHIFFRES & CONFIANCE STYLE HOSTINGER */}
      <section className="bg-[#673DE6]/[0.04] border-b border-[#673DE6]/12 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div className="text-center lg:text-left space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#2F1C6A] tabular-nums">
              <NumberTicker value={16} /> &amp; <NumberTicker value={256} />
            </p>
            <p className="text-xs font-medium text-[#2F1C6A]/70">
              Signes majeurs et associés du Fa
            </p>
          </div>
          <div className="text-center lg:text-left space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#2F1C6A] tabular-nums">
              <NumberTicker value={20} />
            </p>
            <p className="text-xs font-medium text-[#2F1C6A]/70">
              Médicaments traditionnels consacrés
            </p>
          </div>
          <div className="text-center lg:text-left space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#2F1C6A] tabular-nums">
              7j/7
            </p>
            <p className="text-xs font-medium text-[#2F1C6A]/70">
              Ouvert de 07h00 à 19h00
            </p>
          </div>
          <div className="text-center lg:text-left space-y-1">
            <p className="text-2xl sm:text-3xl font-extrabold text-[#2F1C6A] tabular-nums inline-flex items-center gap-1 justify-center lg:justify-start">
              <Star className="w-5 h-5 fill-[#673DE6] text-[#673DE6]" />
              <span>4,9/5</span>
            </p>
            <p className="text-xs font-medium text-[#2F1C6A]/70">
              Satisfaction des consultants
            </p>
          </div>
        </div>
      </section>

      {/* 3. GRILLE 3 CARTES STYLE HOSTINGER (avec carte centrale mise en avant) */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#2F1C6A] tracking-tight leading-tight">
              Choisissez votre accompagnement spirituel
            </h2>
            <p className="text-sm sm:text-base text-[#2F1C6A]/75 leading-relaxed">
              Aucun tarif imposé à l’avance : chaque besoin est étudié en privé
              avec Maître FAWABO selon votre situation.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {/* Carte 1 : Savons & Parfums */}
            <article className="bg-white rounded-2xl border border-[#673DE6]/20 p-7 flex flex-col justify-between gap-7 hover:shadow-xl hover:shadow-[#2F1C6A]/8 transition-shadow">
              <div className="space-y-5">
                <div className="w-11 h-11 rounded-xl bg-[#673DE6]/10 text-[#673DE6] flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#2F1C6A]">
                    Savons &amp; Parfums Rituels
                  </h3>
                  <p className="text-xs text-[#2F1C6A]/70 mt-1">
                    Purification, attraction et protection quotidienne
                  </p>
                </div>
                <div className="py-4 border-y border-[#673DE6]/12">
                  <p className="text-lg font-extrabold text-[#2F1C6A]">
                    6 savons · 5 parfums
                  </p>
                  <p className="text-xs text-[#673DE6] font-semibold mt-0.5">
                    Tarif convenu en privé
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-[#2F1C6A]/85">
                  {[
                    'Attirance de bien & chance commerciale',
                    'Contre mauvais rêves & fausses promesses',
                    'Protection nocturne & vitalité masculine',
                    'Notice d’utilisation & pli neutre discret',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#673DE6] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('savons-parfums')}
                className="w-full py-3.5 px-5 rounded-lg border-2 border-[#673DE6] text-[#673DE6] text-sm font-bold hover:bg-[#673DE6] hover:text-white transition-colors cursor-pointer"
              >
                Découvrir les préparations
              </button>
            </article>

            {/* Carte 2 : Mise en avant style Hostinger ("PLUS DEMANDÉ") */}
            <article className="relative bg-white rounded-2xl border-2 border-[#673DE6] shadow-2xl shadow-[#673DE6]/15 flex flex-col justify-between overflow-hidden">
              <div className="bg-[#673DE6] text-white text-center py-2 text-[11px] font-bold uppercase tracking-widest">
                Plus demandé · Accompagnement complet
              </div>
              <div className="p-7 flex-1 flex flex-col justify-between gap-7">
                <div className="space-y-5">
                  <div className="w-11 h-11 rounded-xl bg-[#673DE6] text-white flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-[#2F1C6A]">
                      Consultation du FA et rituel accompagnateur
                    </h3>
                    <p className="text-xs text-[#2F1C6A]/70 mt-1">
                      Diagnostic complet passé, présent et futur
                    </p>
                  </div>
                  <div className="py-4 border-y border-[#673DE6]/15">
                    <p className="text-lg font-extrabold text-[#2F1C6A]">
                      7j/7 · 07h00 — 19h00
                    </p>
                    <p className="text-xs text-[#673DE6] font-semibold mt-0.5">
                      En ligne (vidéo / WhatsApp) ou au sanctuaire
                    </p>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#2F1C6A]">
                    {[
                      'Lecture des 16 signes majeurs & 256 associés',
                      'Prescription des rituels personnalisés',
                      'Amour, affaires, protection & désenvoûtement',
                      'Confirmation immédiate par e-mail avec dossier',
                      'Suivi discret jusqu’au résultat souhaité',
                    ].map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#673DE6] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => onStartConsultation('voyance')}
                  className="w-full py-3.5 px-5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm font-bold transition-colors shadow-lg shadow-[#673DE6]/25 cursor-pointer"
                >
                  Réserver une consultation
                </button>
              </div>
            </article>

            {/* Carte 3 : Les 20 Remèdes */}
            <article className="bg-white rounded-2xl border border-[#673DE6]/20 p-7 flex flex-col justify-between gap-7 hover:shadow-xl hover:shadow-[#2F1C6A]/8 transition-shadow">
              <div className="space-y-5">
                <div className="w-11 h-11 rounded-xl bg-[#673DE6]/10 text-[#673DE6] flex items-center justify-center">
                  <Leaf className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-[#2F1C6A]">
                    Phytothérapie Traditionnelle
                  </h3>
                  <p className="text-xs text-[#2F1C6A]/70 mt-1">
                    20 préparations végétales renforcées par le BO
                  </p>
                </div>
                <div className="py-4 border-y border-[#673DE6]/12">
                  <p className="text-lg font-extrabold text-[#2F1C6A]">
                    20 médicaments
                  </p>
                  <p className="text-xs text-[#673DE6] font-semibold mt-0.5">
                    Posologie écrite &amp; suivi inclus
                  </p>
                </div>
                <ul className="space-y-2.5 text-sm text-[#2F1C6A]/85">
                  {[
                    'Fertilité : fibrome, kyste, stérilité, azoospermies',
                    'Organes : diabète, prostate, hémorroïdes',
                    'Neurologie & soins : épilepsie, paralysie, plaie',
                    'Défense occulte & protection des lieux',
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-[#673DE6] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePage('pharmacopee')}
                className="w-full py-3.5 px-5 rounded-lg border-2 border-[#673DE6] text-[#673DE6] text-sm font-bold hover:bg-[#673DE6] hover:text-white transition-colors cursor-pointer"
              >
                Explorer les 20 remèdes
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 4. GRANDE SECTION VIOLET PROFOND #2F1C6A STYLE HOSTINGER : Origine FA / BO + 4 Piliers */}
      <section className="py-16 sm:py-24 bg-[#2F1C6A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">
              Origine &amp; Signification de FAWABO
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white tracking-tight leading-tight">
              Deux mots sacrés unis dans une même puissance
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Chaque accompagnement associe la précision divinatoire du Fa à
              l’énergie vivante du BO pour renforcer l’efficacité de vos remèdes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* FA */}
            <article className="bg-[#673DE6] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6 border border-white/15">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-white/80">
                  01 · Système Divinatoire
                </p>
                <h3 className="text-4xl font-extrabold text-white tracking-tight">
                  FA
                </h3>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  Un système divinatoire de{' '}
                  <strong className="text-white">16 signes majeurs</strong>{' '}
                  répartis sur{' '}
                  <strong className="text-white">256 signes associés</strong>,
                  capable de parler avec clarté du passé, du présent et du futur.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/25">
                <div>
                  <p className="font-mono text-3xl font-extrabold text-white tabular-nums">
                    <NumberTicker value={16} />
                  </p>
                  <p className="text-xs text-white/80">Signes majeurs</p>
                </div>
                <div>
                  <p className="font-mono text-3xl font-extrabold text-white tabular-nums">
                    <NumberTicker value={256} />
                  </p>
                  <p className="text-xs text-white/80">Signes associés</p>
                </div>
              </div>
            </article>

            {/* BO */}
            <article className="bg-white/[0.07] rounded-2xl p-7 sm:p-9 flex flex-col justify-between gap-6 border border-white/20">
              <div className="space-y-3">
                <p className="font-mono text-xs uppercase tracking-widest text-white/80">
                  02 · Alliance Sacrée
                </p>
                <h3 className="text-4xl font-extrabold text-white tracking-tight">
                  BO
                </h3>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed">
                  L’association des ingrédients comme le{' '}
                  <strong className="text-white">piment de Guinée</strong>, les{' '}
                  <strong className="text-white">plantes</strong> et{' '}
                  <strong className="text-white">quelques signes de Fa</strong>{' '}
                  afin d’appeler les esprits pour rendre plus efficaces les
                  médicaments traditionnels.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-white/20 text-xs">
                <div>
                  <p className="font-bold text-white">Piment de Guinée</p>
                  <p className="text-white/70 mt-0.5">Ingrédient clé</p>
                </div>
                <div>
                  <p className="font-bold text-white">Plantes</p>
                  <p className="text-white/70 mt-0.5">Phytothérapie</p>
                </div>
                <div>
                  <p className="font-bold text-white">Signes de Fa</p>
                  <p className="text-white/70 mt-0.5">Appel des esprits</p>
                </div>
              </div>
            </article>
          </div>

          <SpotlightGrid className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
            {[
              {
                num: '01',
                title: 'Lecture claire du Fa',
                text: 'Diagnostic précis avant toute préparation ou rituel.',
              },
              {
                num: '02',
                title: 'Formules BO consacrées',
                text: 'Plantes sélectionnées et énergisées selon la tradition.',
              },
              {
                num: '03',
                title: 'Tarif discuté en privé',
                text: 'Aucun paiement en ligne ni frais caché sur le site.',
              },
              {
                num: '04',
                title: 'Suivi & discrétion',
                text: 'Expédition sous pli neutre et accompagnement continu.',
              },
            ].map((p) => (
              <SpotlightCard
                key={p.num}
                className="p-5 rounded-xl bg-white/[0.06] border border-white/15 space-y-2"
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#673DE6] text-white font-mono text-xs font-bold">
                  {p.num}
                </span>
                <h3 className="text-base font-bold text-white">{p.title}</h3>
                <p className="text-xs text-white/75 leading-relaxed">{p.text}</p>
              </SpotlightCard>
            ))}
          </SpotlightGrid>
        </div>
      </section>

      {/* 5. SECTION SPLIT 50/50 ALTERNÉE STYLE HOSTINGER : Plan Sentimental */}
      <section className="py-16 sm:py-24 bg-white border-b border-[#673DE6]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#673DE6]/20 shadow-xl shadow-[#2F1C6A]/10 aspect-[4/3]">
            <ResilientImage
              src={IMG_AMOUR}
              alt="Plan sentimental FAWABO : retour d’affection et unions éternelles"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#673DE6]">
              <Heart className="w-4 h-4" />
              <span>Plan Sentimental</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2F1C6A] tracking-tight leading-tight">
              Retour d’affection &amp; Unions éternelles en toute discrétion
            </h2>
            <p className="text-sm sm:text-base text-[#2F1C6A]/75 leading-relaxed">
              Une séparation brutale ou un éloignement inexpliqué mérite une
              intervention mesurée et pacifique. Maître FAWABO harmonise les
              cœurs et protège durablement votre foyer.
            </p>
            <ul className="space-y-2.5 text-sm text-[#2F1C6A]">
              {[
                'Analyse comparée des prénoms et lecture des liens',
                'Apaisement des tensions et levée des influences extérieures',
                'Cérémonie de rapprochement ou scellement d’union éternelle',
              ].map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#673DE6] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onNavigatePage('amour')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-[#673DE6] hover:bg-[#5025D1] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              <span>Découvrir le Plan Sentimental</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. TOUTES LES 6 SECTIONS (CARTES HOSTINGER) */}
      <HomeSectionsDirectory onNavigatePage={onNavigatePage} />

      {/* 7. AVIS CLIENTS 3 COLONNES STYLE HOSTINGER */}
      <section className="py-16 sm:py-24 bg-[#673DE6]/[0.04] border-y border-[#673DE6]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-bold uppercase tracking-widest text-[#673DE6]">
                Témoignages vérifiés
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2F1C6A] tracking-tight">
                Ils ont fait confiance au Sanctuaire FAWABO
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('temoignages')}
              className="px-5 py-2.5 rounded-lg border-2 border-[#673DE6] text-[#673DE6] text-xs sm:text-sm font-bold hover:bg-[#673DE6] hover:text-white transition-colors cursor-pointer shrink-0 w-fit"
            >
              Voir tous les témoignages
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white rounded-2xl border border-[#673DE6]/15 p-6 flex flex-col justify-between gap-5 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-[#673DE6] text-[#673DE6]"
                        />
                      ))}
                    </div>
                    <span className="text-[11px] font-bold text-[#673DE6]">
                      {DOMAIN_LABELS[review.domain]}
                    </span>
                  </div>
                  <p className="text-sm text-[#2F1C6A]/85 leading-relaxed">
                    « {review.outcome} »
                  </p>
                </div>
                <div className="pt-4 border-t border-[#673DE6]/12">
                  <p className="text-sm font-bold text-[#2F1C6A]">
                    {review.authorName}
                  </p>
                  <p className="text-xs text-[#2F1C6A]/65">{review.city}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDÉON STYLE HOSTINGER */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#2F1C6A] tracking-tight">
              Questions fréquentes
            </h2>
            <p className="text-sm sm:text-base text-[#2F1C6A]/70">
              Tout savoir avant votre première consultation avec Maître FAWABO.
            </p>
          </div>
          <AnimatedAccordion
            defaultOpenIndex={0}
            items={HOME_FAQ.map((item) => ({
              question: item.q,
              answer: item.a,
            }))}
          />
        </div>
      </section>

      {/* 9. BANNIÈRE CTA FINALE VIOLET PROFOND STYLE HOSTINGER */}
      <section className="bg-[#673DE6] text-white py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div className="flex items-center gap-4">
            <img
              src={IMG_LOGO}
              alt="Emblème FAWABO"
              className="w-14 h-14 rounded-xl bg-white p-1 object-contain shrink-0 hidden sm:block"
            />
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Prêt à échanger avec Maître FAWABO ?
              </h2>
              <p className="text-sm text-white/85">
                Consultations ouvertes 7j/7 de 07h00 à 19h00 · Réponse rapide et
                confidentielle.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0 w-full md:w-auto">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg border-2 border-white text-white text-sm font-bold hover:bg-white/12 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>{WHATSAPP_NUMBER_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => onStartConsultation('voyance')}
              className="px-8 py-4 rounded-lg bg-white text-[#673DE6] text-sm sm:text-base font-extrabold hover:bg-white/92 transition-colors shadow-lg cursor-pointer whitespace-nowrap"
            >
              Prendre rendez-vous
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
