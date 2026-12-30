import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import {
  IMG_AMOUR,
  IMG_BLOG,
  IMG_BOUTIQUE_BANNER,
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
    pageId: 'boutique',
    num: '00',
    kicker: 'Boutique Officielle',
    title: 'Espace Boutique FAWABO',
    description:
      'Commandez en un clic nos coffrets rituels, savons sacrés, parfums consacrés et 20 médicaments traditionnels via WhatsApp ou rendez-vous.',
    highlights: [
      '3 coffrets rituels complets prêts à l’emploi',
      'Catalogue filtrable de toutes les préparations FAWABO',
      'Expédition discrète sous pli neutre · Tarif en privé',
    ],
    image: IMG_BOUTIQUE_BANNER,
  },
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
      'Détail des 5 formules d’entretien, choix du créneau horaire (07h–19h) en ligne ou sur place, et demande simple avec tarif convenu en privé.',
    highlights: [
      'Lecture du Fa, Amour, Guérison, Désenvoûtement & Ouverture d’affaires',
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
    <section id="sections" className="py-16 sm:py-24 bg-[var(--bg-card)] text-[var(--text)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#6D28D9]">
            Toutes nos spécialités
          </p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[var(--text)] tracking-tight leading-tight">
            Explorez chaque espace du Sanctuaire FAWABO
          </h2>
          <p className="text-sm sm:text-base text-[var(--text)]/75 leading-relaxed">
            Chaque domaine dispose d’une page détaillée avec compositions,
            protocoles précis et prise de rendez-vous directe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
              className="group bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] hover:border-[#6D28D9] hover:shadow-xl hover:shadow-[#1A1033]/10 overflow-hidden flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {card.image && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage(card.pageId)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-[var(--red-bg)] border-b border-[var(--border)] cursor-pointer"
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

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#6D28D9]">
                      {card.kicker}
                    </span>
                    <span className="font-mono text-[var(--text)]/45 tabular-nums">
                      {card.num}
                    </span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-extrabold text-[var(--text)] leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-[var(--text)]/75 leading-relaxed">
                    {card.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-[var(--border)] text-xs text-[var(--text)]/75">
                    {card.highlights.map((h) => (
                      <li key={h} className="leading-relaxed">
                        · {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigatePage(card.pageId)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[var(--red-bg)] text-[#6D28D9] text-xs font-bold hover:bg-[#6D28D9] hover:text-white transition-colors cursor-pointer min-h-[42px]"
                >
                  <span>Voir plus</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
