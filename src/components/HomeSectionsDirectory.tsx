import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  IMG_AMOUR,
  IMG_BLOG,
  IMG_PARFUMS,
  IMG_REMEDES,
  IMG_SAVONS,
} from '../data/catalog';
import type { PageId } from '../types';
import { ResilientImage } from './ResilientImage';

interface HomeSectionsDirectoryProps {
  onNavigatePage: (page: PageId) => void;
}

const DIRECTORY_CARDS: {
  pageId: PageId;
  num: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  image?: string;
}[] = [
  {
    pageId: 'savons-parfums',
    num: '01',
    kicker: 'Préparations Externes',
    title: 'Savons Sacrés & Parfums Rituels',
    description:
      'Les 6 savons médicinaux et les 5 parfums consacrés avec composition détaillée, protocoles de bain, précautions et synergies.',
    highlights: [
      'Attirance de bien, chance, mauvais rêve, fausses promesses',
      'Contre hommes et femmes de nuit & savon vitalité masculine',
      'Parfums ouverture, vente, mariage facile, défense & dominance',
    ],
    image: IMG_SAVONS,
  },
  {
    pageId: 'pharmacopee',
    num: '02',
    kicker: 'Apothicairerie Ancestrale',
    title: 'Les 20 Médicaments Traditionnels',
    description:
      'Fiches complètes de nos 20 préparations par spécialité : fertilité, organes internes, vitalité, soins externes et défense occulte.',
    highlights: [
      'Fibrome, kyste, règles douloureuses, perte blanche, stérilité, azoospermies',
      'Diabète, prostate, hémorroïdes, maux de ventre & tête, abcès, plaie',
      'Épilepsie, paralysie, protection des lieux, sorcellerie & désenvoûtement',
    ],
    image: IMG_REMEDES,
  },
  {
    pageId: 'amour',
    num: '03',
    kicker: 'Haute Tradition Affective',
    title: 'Plan Sentimental : Retour & Unions Éternelles',
    description:
      'Explication complète de la méthode sentimentale : étapes de cérémonie, éléments à réunir et confidentialité absolue.',
    highlights: [
      'Retour d’affection sincère et apaisement des conflits',
      'Unions éternelles et scellement protecteur du foyer',
      'Synergie avec le Parfum de chance pour se marier facilement',
    ],
    image: IMG_AMOUR,
  },
  {
    pageId: 'consultation',
    num: '04',
    kicker: 'Séances Privées',
    title: 'Consultation & Prise de Rendez-vous',
    description:
      'Détail des 5 formules d’entretien, choix du créneau horaire en ligne ou sur place, et demande par formulaire simple avec tarif convenu en privé.',
    highlights: [
      'Voyance, Amour, Guérison, Désenvoûtement & Ouverture d’affaires',
      'Aucun paiement en ligne · Honoraires discutés en privé avec le Maître',
      'Confirmation immédiate par e-mail avec référence de dossier',
    ],
    image: IMG_PARFUMS,
  },
  {
    pageId: 'temoignages',
    num: '05',
    kicker: 'Retours d’Expérience',
    title: 'Témoignages Vérifiés des Consultants',
    description:
      'Situations initiales, accompagnements suivis et résultats obtenus en amour, guérison traditionnelle, chance et protection.',
    highlights: [
      'Parcours classés par domaine avec avant / résultat',
      'Publication directe de votre propre témoignage',
    ],
  },
  {
    pageId: 'blog',
    num: '06',
    kicker: 'Journal Spirituel',
    title: 'Blog, Rituels & Enseignements',
    description:
      'Articles pratiques rédigés par Maître FAWABO sur l’usage des bains rituels, la protection nocturne et l’art des plantes.',
    highlights: [
      'Protocoles lunaires des savons sacrés et décryptage des rêves',
      'Guides complets sur la phytothérapie et l’harmonie du couple',
    ],
    image: IMG_BLOG,
  },
];

export function HomeSectionsDirectory({
  onNavigatePage,
}: HomeSectionsDirectoryProps) {
  return (
    <section
      id="sections"
      className="py-14 sm:py-20 lg:py-24 bg-[var(--black)] text-[var(--light)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[var(--hairline)] pb-8">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gold-soft)]">
              Domaines &amp; Spécialités
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[var(--light)] tracking-tight leading-[1.08]">
              Chaque section dispose d’une page détaillée
            </h2>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Consultez les compositions végétales, les protocoles précis et les
              durées de cure, puis échangez sur les honoraires en privé avec le
              Maître.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage('consultation')}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#f6efe4] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center min-h-[44px]"
          >
            Accès direct : Prendre Rendez-vous
          </button>
        </div>

        {/* Index éditorial rapide façon lignes de services du site de référence */}
        <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
          {DIRECTORY_CARDS.map((card) => (
            <button
              key={`row-${card.pageId}`}
              type="button"
              onClick={() => onNavigatePage(card.pageId)}
              className="w-full py-4 sm:py-5 flex items-center justify-between gap-4 text-left group cursor-pointer transition-colors hover:bg-[var(--surface-1)]/70 px-2 sm:px-4"
            >
              <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                <span className="font-mono text-xs font-semibold text-[var(--gold)] tabular-nums shrink-0">
                  {card.num}.
                </span>
                <div className="min-w-0">
                  <span className="font-display text-xl sm:text-2xl font-semibold text-[var(--light)] group-hover:text-[var(--gold-soft)] transition-colors block truncate">
                    {card.title}
                  </span>
                  <span className="text-xs text-[var(--muted)] block truncate mt-0.5">
                    {card.kicker}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[var(--grey-stmt)] group-hover:text-[var(--gold-soft)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </button>
          ))}
        </div>

        {/* Grille détaillée avec transition partagée sur les photos */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 pt-2">
          {DIRECTORY_CARDS.map((card, index) => (
            <motion.article
              key={card.pageId}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.36,
                delay: Math.min(index, 8) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] overflow-hidden flex flex-col justify-between transition-colors duration-200"
            >
              <div>
                {card.image && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage(card.pageId)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-[var(--surface-2)] border-b border-[var(--hairline)] cursor-pointer"
                    aria-label={`Voir la section ${card.title}`}
                  >
                    <div
                      className="w-full h-full"
                      style={{
                        viewTransitionName: `dir-photo-${card.pageId}`,
                      }}
                    >
                      <ResilientImage
                        src={card.image}
                        alt={card.title}
                        title={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                )}

                <div className="p-5 sm:p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[var(--gold-soft)]">
                      {card.kicker}
                    </span>
                    <span className="font-mono text-[var(--grey-stmt)] tabular-nums">
                      {card.num}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-semibold text-[var(--light)] leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    {card.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[var(--hairline)] text-xs text-[var(--muted)]">
                    {card.highlights.map((h) => (
                      <li key={h} className="leading-relaxed">
                        · {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage(card.pageId)}
                  className="w-full inline-flex items-center justify-between px-4 py-3 rounded-full bg-[var(--surface-2)] border border-[var(--hairline)] text-xs font-semibold text-[var(--light)] hover:border-[var(--gold)] hover:text-[var(--gold-soft)] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Voir plus</span>
                  <ArrowUpRight className="w-4 h-4 text-[var(--gold-soft)]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
