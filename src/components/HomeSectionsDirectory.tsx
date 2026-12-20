import { ArrowRight } from 'lucide-react';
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
    <section id="sections" className="py-12 sm:py-16 lg:py-20 bg-white text-[#091145]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
              Domaines &amp; Spécialités
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#091145] tracking-tight">
              Chaque section dispose d’une page détaillée
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Consultez les compositions végétales, les protocoles précis et les
              durées de cure, puis échangez sur les honoraires en privé avec le
              Maître.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigatePage('consultation')}
            className="w-full sm:w-auto px-5 py-3.5 rounded-xl bg-[#D4A843] text-[#091145] text-xs sm:text-sm font-semibold hover:bg-[#C2932B] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-center min-h-[44px]"
          >
            Accès direct : Prendre Rendez-vous
          </button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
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
              className="group bg-white rounded-2xl border border-slate-200 hover:border-slate-300 hover:shadow-lg hover:shadow-[#091145]/[0.05] overflow-hidden flex flex-col justify-between transition-all duration-200"
            >
              <div>
                {card.image && (
                  <button
                    type="button"
                    onClick={() => onNavigatePage(card.pageId)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-slate-100 border-b border-slate-100 cursor-pointer"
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
                    <span className="font-semibold text-[#9B6F14]">
                      {card.kicker}
                    </span>
                    <span className="font-mono text-slate-400">{card.num}</span>
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#091145] leading-snug">
                    {card.title}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed">
                    {card.description}
                  </p>

                  <ul className="space-y-1.5 pt-3 border-t border-slate-100 text-xs text-slate-600">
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
                  className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#F7F9FB] border border-slate-200 text-xs font-semibold text-[#091145] hover:bg-[#FBF5E6] hover:border-[#D4A843] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Voir plus</span>
                  <ArrowRight className="w-4 h-4 text-[#9B6F14]" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
