import {
  ArrowRight,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sprout,
} from 'lucide-react';
import {
  IMG_BOUTIQUE_COFFRET,
  IMG_BOUTIQUE_ELIXIR,
  IMG_HERO,
  IMG_LOGO,
  IMG_PARFUMS,
  IMG_SAVONS,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type { ConsultationType, PageId, RemedyItem } from '../types';
import { AnimatedAccordion } from './AnimatedAccordion';
import { CopyButton } from './CopyButton';
import { ResilientImage } from './ResilientImage';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface HomePageProps {
  onNavigatePage: (page: PageId) => void;
  onStartConsultation: (type: ConsultationType) => void;
  onAddToCart: (item: RemedyItem) => void;
}

const STEPS = [
  {
    num: '01',
    title: 'Échange privé',
    text: 'Contactez Maître FAWABO sur WhatsApp (+229 68 13 97 47) ou par e-mail.',
    Icon: MessageCircle,
  },
  {
    num: '02',
    title: 'Lecture du Fa',
    text: 'Interrogation des 16 signes majeurs et 256 signes associés.',
    Icon: Sparkles,
  },
  {
    num: '03',
    title: 'Prescription BO',
    text: 'Choix des savons, parfums ou remèdes de phytothérapie adaptés.',
    Icon: Sprout,
  },
  {
    num: '04',
    title: 'Accord en privé',
    text: 'Aucun paiement en ligne : honoraires convenus directement en privé.',
    Icon: Lock,
  },
  {
    num: '05',
    title: 'Suivi discret',
    text: 'Préparation au sanctuaire et accompagnement jusqu’à l’équilibre.',
    Icon: ShieldCheck,
  },
];

const SERVICES = [
  {
    tag: '256 Signes',
    title: 'Consultation du Fa',
    text: 'Lecture du passé, du présent et du futur à travers les 16 signes majeurs et 256 associés.',
    page: 'fa-bo' as PageId,
  },
  {
    tag: 'Pharmacopée BO',
    title: '20 Remèdes Traditionnels',
    text: 'Plantes, piment de Guinée et signes du Fa pour renforcer l’efficacité des préparations.',
    page: 'pharmacopee' as PageId,
  },
  {
    tag: '6 Savons',
    title: 'Savons Sacrés',
    text: 'Attirance de bien, chance, protection contre les mauvais rêves et les esprits de nuit.',
    page: 'savons-parfums' as PageId,
  },
  {
    tag: '5 Parfums',
    title: 'Parfums Rituels',
    text: 'Ouverture des opportunités, chance financière, mariage et apaisement énergétique.',
    page: 'savons-parfums' as PageId,
  },
  {
    tag: 'Côté Amour',
    title: 'Plan Sentimental',
    text: 'Retour d’affection, harmonie du foyer et unions éternelles dans la discrétion.',
    page: 'amour' as PageId,
  },
  {
    tag: '7j/7',
    title: 'Suivi & Discrétion',
    text: 'Consultations de 07h00 à 19h00, en ligne ou au sanctuaire, tarifs en privé.',
    page: 'methode' as PageId,
  },
];

const HOME_FAQ = [
  {
    question: 'Que signifie exactement FAWABO ?',
    answer:
      'FAWABO unit le Fa (16 signes majeurs et 256 signes associés) et le BO (association de piment de Guinée, de plantes et de signes du Fa pour renforcer les médicaments traditionnels).',
  },
  {
    question: 'Pourquoi aucun tarif n’est-il affiché en ligne ?',
    answer:
      'Aucun paiement n’est effectué en ligne : les honoraires sont discutés directement en privé avec Maître FAWABO selon votre situation.',
  },
  {
    question: 'Quels sont les horaires de consultation ?',
    answer:
      'Les consultations sont ouvertes 7j/7 de 07h00 à 19h00, en ligne (WhatsApp +229 68 13 97 47) ou au sanctuaire.',
  },
];

const COFFRET_FEATURED: RemedyItem = {
  id: 'coffret-purification-chance',
  name: 'Coffret Purification & Chance',
  category: 'savons',
  categoryLabel: 'Coffret Rituel',
  subtitle: 'Savon d’attirance de bien + Savon de chance + Parfum d’ouverture',
  description:
    'Association harmonieuse préparée sous prières pour purifier l’aura, lever les blocages professionnels et favoriser les ouvertures financières et commerciales.',
  usageRitual:
    'Bain matinal avec le savon de purification pendant 7 jours consécutifs, suivi d’une touche du parfum d’ouverture sur les poignets avant vos rendez-vous.',
  ingredients:
    'Plantes sacrées de chance, écorces aromatiques, piment de Guinée et macération parfumée consacrée par Maître FAWABO.',
  durationCure: 'Cycle complet de 21 jours',
  precautions:
    'Usage externe uniquement. Conserver dans un endroit propre à l’abri de la chaleur.',
  format: 'Coffret de 3 préparations + guide écrit',
  imageUrl: IMG_BOUTIQUE_COFFRET,
};

export function HomePage({
  onNavigatePage,
  onStartConsultation,
  onAddToCart,
}: HomePageProps) {
  const savonItem =
    REMEDIES_CATALOG.find((i) => i.id === 'savon-attirance-bien') ??
    REMEDIES_CATALOG[0];
  const elixirItem: RemedyItem = {
    id: 'elixir-pharmacopee-bo',
    name: 'Élixir Pharmacopée BO',
    category: 'medicaments',
    categoryLabel: 'Phytothérapie',
    subtitle: 'Piment de Guinée · Plantes · 20 remèdes',
    description:
      'Préparation traditionnelle renforcée par le BO associant piment de Guinée, racines choisies et signes de Fa.',
    usageRitual: 'Posologie personnalisée fournie par Maître FAWABO.',
    ingredients: 'Piment de Guinée, plantes médicinales et signes de Fa.',
    durationCure: 'Selon le bilan du Fa',
    precautions: 'Respecter la posologie écrite remise en privé.',
    format: 'Préparation dédiée',
    imageUrl: IMG_BOUTIQUE_ELIXIR,
  };
  const parfumItem =
    REMEDIES_CATALOG.find((i) => i.id === 'parfum-marier-facilement') ??
    REMEDIES_CATALOG[6];

  const featuredCards: {
    key: string;
    item: RemedyItem;
    badge: string;
    title: string;
    subtitle: string;
    image: string;
    traits: [string, string];
    priceNote: string;
  }[] = [
    {
      key: 'savon',
      item: savonItem,
      badge: 'Savon Sacré',
      title: 'Savon d’attirance de bien',
      subtitle: 'Purification · Ouverture · Consacré BO',
      image: IMG_SAVONS,
      traits: ['Plantes sacrées', 'Signes du Fa'],
      priceNote: 'Sur conseil du Fa',
    },
    {
      key: 'elixir',
      item: elixirItem,
      badge: 'Phytothérapie',
      title: 'Élixir Pharmacopée BO',
      subtitle: 'Piment de Guinée · Plantes · 20 remèdes',
      image: IMG_BOUTIQUE_ELIXIR,
      traits: ['Renforcé BO', 'Préparation dédiée'],
      priceNote: 'Aucun paiement en ligne',
    },
    {
      key: 'parfum',
      item: parfumItem,
      badge: 'Plan Sentimental',
      title: 'Parfum d’harmonie & union',
      subtitle: 'Retour d’affection · Fidélité · Paix du foyer',
      image: IMG_PARFUMS,
      traits: ['Côté Amour', 'Suivi discret'],
      priceNote: 'Accompagnement dédié',
    },
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      {/* 1. Hero Plein Écran Obsidian #1B0F3A + Accent Crimson #6D28D9 (style autokompetenz.com) */}
      <section className="relative bg-ak-obsidian text-white overflow-hidden">
        <ResilientImage
          src={IMG_HERO}
          alt="Sanctuaire Spirituel FAWABO"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1B0F3A] via-[#261452]/88 to-[#1B0F3A]/50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1B0F3A] via-transparent to-[#1B0F3A]/40"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-12 lg:pt-20 lg:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-2.5 bg-white/10 border border-white/25 rounded px-4 py-1.5 mb-7">
              <span
                aria-hidden="true"
                className="w-1.5 h-1.5 rounded-full bg-[#C4B5FD] shrink-0"
              />
              <span className="text-[11px] font-bold tracking-[0.28em] uppercase text-white/95">
                Sanctuaire Spirituel · Maître FAWABO
              </span>
            </div>

            <h1 className="font-display font-black text-[clamp(44px,6.5vw,84px)] leading-[0.98] tracking-[-0.03em] mb-6">
              <span className="block text-white">Sanctuaire</span>
              <span className="block text-[#C4B5FD]">FAWABO</span>
              <span className="block text-white">Fa &amp; BO</span>
            </h1>

            <p className="text-base sm:text-lg text-white/80 max-w-xl leading-relaxed mb-9">
              Consultation des 16 signes majeurs et 256 signes associés,
              phytothérapie traditionnelle et rituels sur mesure — tarifs
              discutés en privé, 7j/7.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollToSection('catalogue')}
                className="btn-primary"
              >
                <span>Découvrir nos préparations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('services')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border-[1.5px] border-white/35 bg-white/5 text-white hover:bg-white hover:text-[#1B0F3A] text-[13px] font-semibold tracking-[0.06em] uppercase transition-all cursor-pointer"
              >
                <span>Nos services</span>
              </button>
            </div>
          </div>

          {/* Emblème Officiel FAWABO mis en valeur */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="p-3 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm shadow-2xl max-w-sm w-full relative">
              <div
                aria-hidden="true"
                className="absolute -top-px left-8 right-8 h-[2px] bg-[#C4B5FD]"
              />
              <img
                src={IMG_LOGO}
                alt="Emblème officiel FAWABO Spiritualiste"
                referrerPolicy="no-referrer"
                className="w-full rounded-xl object-cover"
              />
            </div>
          </div>
        </div>

        {/* Barre de statistiques translucide en bas du Hero */}
        <div className="relative z-10 border-t border-white/15 bg-[#160B33]/80 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
            <div className="py-5 px-4 text-center md:text-left">
              <span className="block font-display font-black text-2xl sm:text-3xl text-white tabular-nums">
                16 &amp; 256
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65 mt-0.5 font-semibold">
                Signes sacrés du Fa
              </span>
            </div>
            <div className="py-5 px-4 text-center md:text-left">
              <span className="block font-display font-black text-2xl sm:text-3xl text-[#C4B5FD] tabular-nums">
                4.9★
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65 mt-0.5 font-semibold">
                Satisfaction vérifiée
              </span>
            </div>
            <div className="py-5 px-4 text-center md:text-left border-t md:border-t-0 border-white/10">
              <span className="block font-display font-black text-2xl sm:text-3xl text-white tabular-nums">
                100%
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65 mt-0.5 font-semibold">
                Discrétion garantie
              </span>
            </div>
            <div className="py-5 px-4 text-center md:text-left border-t md:border-t-0 border-white/10">
              <span className="block font-display font-black text-2xl sm:text-3xl text-white tabular-nums">
                7j/7
              </span>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-white/65 mt-0.5 font-semibold">
                07h00 — 19h00
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Comment ça marche (5 étapes sur fond clair #F8F6FD / dark #1B0F3A) */}
      <section id="etapes" className="py-20 sm:py-24 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-3 max-w-2xl">
            <span className="section-eyebrow">Comment ça marche</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
              De la prise de contact au rituel
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-2)]">
              Échangez avec Maître FAWABO en quelques minutes, suivez chaque
              étape en toute confidentialité.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {STEPS.map(({ num, title, text, Icon }) => (
              <button
                key={num}
                type="button"
                onClick={() => onNavigatePage('methode')}
                className="ak-card p-6 flex flex-col gap-3.5 text-left cursor-pointer group"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="w-10 h-10 rounded-lg bg-[var(--red-bg)] border border-[var(--red-border)] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-ak-red shrink-0" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-bold text-ak-red tracking-widest">
                    {num}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-[var(--text)] group-hover:text-ak-red transition-colors">
                  {title}
                </h3>
                <p className="text-xs text-[var(--text-2)] leading-relaxed">
                  {text}
                </p>
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-3.5">
            <button
              type="button"
              onClick={() => onNavigatePage('methode')}
              className="btn-primary"
            >
              <span>Voir le détail des 5 étapes →</span>
            </button>
            <button
              type="button"
              onClick={() => onStartConsultation('voyance')}
              className="btn-ghost"
            >
              <span>Prendre rendez-vous</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Nos Préparations à la Une */}
      <section
        id="catalogue"
        className="py-20 sm:py-24 bg-[var(--bg-card)] border-b border-[var(--border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2.5">
              <span className="section-eyebrow">Catalogue Sanctuaire</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
                Nos Préparations à la Une
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('boutique')}
              className="btn-outline shrink-0"
            >
              Voir tout →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCards.map((card) => (
              <article key={card.key} className="ak-card flex flex-col">
                <div className="relative overflow-hidden bg-ak-obsidian">
                  <ResilientImage
                    src={card.image}
                    alt={card.title}
                    className="w-full h-56 object-cover ak-img-zoom"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-ak-red text-white text-[11px] font-bold uppercase tracking-wider">
                    ★ Top
                  </span>
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#1B0F3A]/85 backdrop-blur-sm text-white text-[11px] font-semibold">
                    {card.badge}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <h3 className="font-display font-bold text-lg text-[var(--text)]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[var(--text-2)] mt-1">
                      {card.subtitle}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-4 text-xs text-[var(--text)] font-medium">
                      <span className="inline-flex items-center gap-1.5">
                        <Sprout className="w-3.5 h-3.5 text-ak-red" />
                        {card.traits[0]}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-ak-red" />
                        {card.traits[1]}
                      </span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
                    <div>
                      <span className="block font-bold text-sm text-[var(--text)]">
                        Tarif en privé
                      </span>
                      <span className="block text-[11px] text-[var(--text-3)]">
                        {card.priceNote}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAddToCart(card.item)}
                      className="px-4 py-2.5 rounded-lg bg-ak-red hover:bg-ak-red-dark text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
                    >
                      + Ajouter
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Section Sombre #1B0F3A Coffrets Rituels */}
      <section id="coffrets" className="py-20 sm:py-24 bg-ak-obsidian text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col items-start gap-5">
            <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-[#C4B5FD]">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#C4B5FD]" />
              Coffrets Rituels (03)
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.06]">
              Nos Coffrets Rituels prêts à l’emploi
            </h2>
            <p className="text-base text-white/75 leading-relaxed">
              Purification &amp; Chance, Protection &amp; Défense ou Harmonie
              &amp; Union : des synergies complètes préparées selon la
              tradition du Fa et du BO.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onNavigatePage('coffrets')}
                className="btn-primary"
              >
                Découvrir les 3 coffrets →
              </button>
              <button
                type="button"
                onClick={() => onAddToCart(COFFRET_FEATURED)}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border-[1.5px] border-white/30 text-white hover:bg-white hover:text-[#1B0F3A] text-[13px] font-semibold uppercase tracking-[0.06em] transition-colors cursor-pointer"
              >
                + Sélectionner un coffret
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-white/15 shadow-2xl">
            <ResilientImage
              src={IMG_BOUTIQUE_COFFRET}
              alt="Coffrets Rituels FAWABO"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. Nos Services (6 cartes) */}
      <section
        id="services"
        className="py-20 sm:py-24 bg-[var(--bg)] border-b border-[var(--border)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2.5">
              <span className="section-eyebrow">Nos Services</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
                Ce que nous faisons pour vous
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('fa-bo')}
              className="btn-outline shrink-0"
            >
              Comprendre le Fa &amp; le BO →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc) => (
              <button
                key={svc.title}
                type="button"
                onClick={() => onNavigatePage(svc.page)}
                className="ak-card text-left p-7 flex flex-col gap-2.5 cursor-pointer group"
              >
                <span className="font-mono text-[11px] font-bold text-ak-red uppercase tracking-[0.2em]">
                  {svc.tag}
                </span>
                <h3 className="font-display font-bold text-xl text-[var(--text)] group-hover:text-ak-red transition-colors">
                  {svc.title}
                </h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">
                  {svc.text}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FAQ Accordéon Numérotée */}
      <section
        id="faq"
        className="py-20 sm:py-24 bg-[var(--bg-card)] border-b border-[var(--border)]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2.5">
              <span className="section-eyebrow">FAQ</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
                Vos questions, nos réponses
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('faq')}
              className="btn-outline shrink-0"
            >
              Toutes les questions →
            </button>
          </div>
          <AnimatedAccordion
            defaultOpenIndex={0}
            numbered
            items={HOME_FAQ}
          />
        </div>
      </section>

      {/* 7. Contact & Horaires */}
      <section id="contact" className="py-20 sm:py-24 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="section-eyebrow">Contact Direct</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
              Échangez avec Maître FAWABO dès aujourd’hui.
            </h2>
            <p className="text-base text-[var(--text-2)]">
              Consultations 7j/7 de 07h00 à 19h00, en ligne ou au sanctuaire.
            </p>
            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white font-mono text-xs font-bold tracking-wider transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp {WHATSAPP_NUMBER_DISPLAY}</span>
              </a>
              <CopyButton
                text="contact@fawabo.com"
                label="contact@fawabo.com"
                copiedLabel="E-mail copié"
                showText
                className="btn-outline"
              />
              <button
                type="button"
                onClick={() => onStartConsultation('voyance')}
                className="btn-primary"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span>Formulaire privé</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('contact')}
                className="btn-outline"
              >
                <span>Page Contact →</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 ak-card p-7 flex flex-col gap-4">
            <h3 className="font-display font-bold text-lg text-[var(--text)]">
              Horaires &amp; Sanctuaire
            </h3>
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3 text-sm">
              <span className="text-[var(--text-2)]">Lundi – Dimanche</span>
              <span className="font-mono font-bold text-[var(--text)] tabular-nums">
                07h00 — 19h00
              </span>
            </div>
            <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3 text-sm">
              <span className="text-[var(--text-2)]">Mode</span>
              <span className="font-semibold text-[var(--text)] text-right">
                En ligne ou au sanctuaire
              </span>
            </div>
            <div className="flex justify-between gap-4 text-sm">
              <span className="text-[var(--text-2)]">Paiement</span>
              <span className="font-bold text-ak-red text-right">
                Aucun paiement en ligne
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
