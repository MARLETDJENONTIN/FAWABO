import { Check, Plus, Search, ShoppingBag, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  formatEurApprox,
  formatFcfa,
  IMG_AMOUR,
  IMG_PARFUMS,
  IMG_REMEDES,
  IMG_SAVONS,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type { RemedyCategory, RemedyItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface RemediesCatalogProps {
  onAddToCart: (item: RemedyItem) => void;
  cartCount: number;
  onOpenCart: () => void;
  cartIds: Set<string>;
}

type FilterOption = 'all' | RemedyCategory;

const SAVARRA_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const CATEGORY_SHOWCASE: {
  id: RemedyCategory;
  index: string;
  title: string;
  count: number;
  summary: string;
  image: string;
  spanClass: string;
  aspectClass: string;
}[] = [
  {
    id: 'savons',
    index: '01.',
    title: 'Savons Sacrés',
    count: 6,
    summary:
      'Attirance de bien, chance, fausses promesses, protection nocturne et vitalité.',
    image: IMG_SAVONS,
    spanClass: 'lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'parfums',
    index: '02.',
    title: 'Parfums Rituels',
    count: 5,
    summary:
      'Ouverture d’affaires, vente, mariage facile, défense et aura de dominance.',
    image: IMG_PARFUMS,
    spanClass: 'lg:col-span-6',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'medicaments',
    index: '03.',
    title: 'Médicaments Traditionnels',
    count: 20,
    summary:
      'Pharmacopée vivante : fertilité, fibromes, prostate, diabète, protection des lieux et désenvoûtement.',
    image: IMG_REMEDES,
    spanClass: 'lg:col-span-7',
    aspectClass: 'aspect-[16/9]',
  },
  {
    id: 'amour',
    index: '04.',
    title: 'Côté Amour',
    count: 2,
    summary:
      'Retour d’affection sincère et scellement spirituel des unions éternelles.',
    image: IMG_AMOUR,
    spanClass: 'lg:col-span-5',
    aspectClass: 'aspect-[16/9] lg:aspect-[4/3]',
  },
];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: `Tous (${REMEDIES_CATALOG.length})` },
  { id: 'savons', label: CATEGORY_LABELS.savons },
  { id: 'parfums', label: CATEGORY_LABELS.parfums },
  { id: 'medicaments', label: CATEGORY_LABELS.medicaments },
  { id: 'amour', label: CATEGORY_LABELS.amour },
];

export function RemediesCatalog({
  onAddToCart,
  cartCount,
  onOpenCart,
  cartIds,
}: RemediesCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeDetail, setActiveDetail] = useState<RemedyItem | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return REMEDIES_CATALOG.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section
      id="remedes"
      className="py-20 lg:py-28 bg-[#ffffff] text-[#141216] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* En-tête éditorial */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: SAVARRA_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="lbl text-[11px] text-[#8A621E]">
              Apothicairerie &amp; Préparations Consacrées
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141216] leading-[0.95]">
              Savons sacrés, parfums rituels et pharmacopée traditionnelle
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Chaque préparation est élaborée au sanctuaire selon les rites et
              dosages transmis par la lignée FAWABO. Sélectionnez vos remèdes
              pour les joindre directement à votre consultation.
            </p>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.18, ease: SAVARRA_EASE }}
            onClick={onOpenCart}
            className="lbl inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#141216] text-white text-[11px] rounded-full hover:bg-[#8A621E] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            <ShoppingBag className="w-4 h-4 text-[#c9926a]" />
            <span>Ma Sélection</span>
            <span className="font-mono text-xs text-[#c9926a] tabular-nums">
              ({cartCount})
            </span>
          </motion.button>
        </motion.div>

        {/* Bento asymétrique des 4 Familles Visuelles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {CATEGORY_SHOWCASE.map((cat, idx) => {
            const isActive = selectedCategory === cat.id;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: SAVARRA_EASE }}
                className={cat.spanClass}
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedCategory(isActive ? 'all' : cat.id)
                  }
                  className={`group w-full h-full text-left overflow-hidden border transition-all duration-300 bg-[#FAF9F7] flex flex-col cursor-pointer ${
                    isActive
                      ? 'border-[#8A621E] ring-1 ring-[#8A621E]'
                      : 'border-stone-200 hover:border-[#8A621E]/60'
                  }`}
                >
                  <div
                    className={`${cat.aspectClass} w-full overflow-hidden bg-stone-100 relative`}
                  >
                    <ResilientImage
                      src={cat.image}
                      alt={cat.title}
                      title={cat.title}
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs text-stone-500">
                        <span className="font-mono font-semibold text-[#8A621E]">
                          {cat.index}
                        </span>
                        <span className="lbl text-[11px] tabular-nums">
                          {cat.count} spécialités
                        </span>
                      </div>
                      <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {cat.summary}
                      </p>
                    </div>
                    <p className="pt-3 lbl text-[11px] text-[#8A621E]">
                      {isActive
                        ? 'Filtre actif — Tout afficher'
                        : 'Explorer cette famille →'}
                    </p>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>

        {/* Barre d'outils : Onglets de filtre + Recherche */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-6 border-t border-stone-200">
          <div
            role="tablist"
            aria-label="Filtrer les préparations par catégorie"
            className="flex flex-wrap items-center gap-1 bg-[#FAF9F7] p-1 border border-stone-200"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative px-3.5 py-2 lbl text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'text-stone-600 hover:text-[#141216]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="remedy-tab-active"
                      transition={{
                        type: 'spring',
                        stiffness: 320,
                        damping: 30,
                      }}
                      className="absolute inset-0 bg-[#141216]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un savon, parfum, symptôme..."
              aria-label="Rechercher dans le catalogue des remèdes"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
            />
          </div>
        </div>

        {/* Grille des préparations */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#FAF9F7] border border-stone-200 p-10 text-center space-y-4">
            <p className="font-serif text-3xl text-[#141216]">
              Aucune préparation trouvée pour « {searchQuery} »
            </p>
            <p className="text-sm text-stone-600">
              Effacez le filtre ou demandez une préparation sur mesure lors de
              votre consultation avec Maître FAWABO.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="lbl text-[11px] px-5 py-2.5 bg-[#141216] text-white hover:bg-[#8A621E] transition-colors cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const inCart = cartIds.has(item.id);
              return (
                <article
                  key={item.id}
                  className="bg-white border border-stone-200 hover:border-[#8A621E]/60 p-6 flex flex-col justify-between gap-5 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                      <span className="lbl text-[11px] text-[#8A621E]">
                        {item.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate text-stone-500">{item.format}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#141216] leading-snug">
                      {item.name}
                    </h3>

                    <p className="text-xs font-medium text-stone-500">
                      {item.subtitle}
                    </p>

                    <p className="text-sm text-stone-600 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#141216] tabular-nums">
                        {formatFcfa(item.priceFcfa)}
                      </p>
                      <p className="font-mono text-[11px] text-stone-500 tabular-nums">
                        {formatEurApprox(item.priceFcfa)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveDetail(item)}
                        className="px-3 py-2 text-xs font-medium text-stone-700 border border-stone-300 hover:border-[#8A621E] hover:text-[#8A621E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Protocole
                      </button>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onAddToCart(item)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          inCart
                            ? 'bg-[#F5EFE6] text-[#8A621E] border border-[#8A621E]/40 hover:bg-[#EDE3D4]'
                            : 'bg-[#141216] text-white hover:bg-[#8A621E]'
                        }`}
                      >
                        {inCart ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Ajouté</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            <span>Ajouter</span>
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal Détail & Protocole Rituel */}
      <AnimatePresence>
        {activeDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveDetail(null)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="remedy-detail-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: SAVARRA_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white text-[#141216] border border-stone-200 max-w-2xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
            >
              <div className="relative h-52 sm:h-60 bg-stone-100 shrink-0">
                <ResilientImage
                  src={activeDetail.imageUrl}
                  alt={activeDetail.name}
                  title={activeDetail.name}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <button
                  type="button"
                  onClick={() => setActiveDetail(null)}
                  aria-label="Fermer la fenêtre de détail"
                  className="absolute top-4 right-4 w-10 h-10 bg-white/95 border border-stone-300 text-[#141216] flex items-center justify-center hover:border-[#8A621E] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-5 overflow-y-auto">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8A621E]">
                    <span className="lbl text-[11px]">{activeDetail.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-stone-500">{activeDetail.format}</span>
                  </div>
                  <h3
                    id="remedy-detail-title"
                    className="font-serif text-3xl font-semibold text-[#141216]"
                  >
                    {activeDetail.name}
                  </h3>
                  <p className="text-xs font-medium text-stone-500">
                    {activeDetail.subtitle}
                  </p>
                </div>

                <div className="space-y-4 text-sm text-stone-700 leading-relaxed">
                  <div>
                    <h4 className="lbl text-[11px] text-[#8A621E] mb-1.5">
                      Vertus &amp; Composition Traditionnelle
                    </h4>
                    <p>{activeDetail.description}</p>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <h4 className="lbl text-[11px] text-[#8A621E] mb-1.5">
                      Protocole d’Utilisation
                    </h4>
                    <p>{activeDetail.usageRitual}</p>
                  </div>
                </div>

                <div className="pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-lg font-semibold text-[#141216] tabular-nums">
                      {formatFcfa(activeDetail.priceFcfa)}
                    </p>
                    <p className="font-mono text-xs text-stone-500 tabular-nums">
                      {formatEurApprox(activeDetail.priceFcfa)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveDetail(null)}
                      className="px-4 py-2.5 text-sm text-stone-600 hover:text-[#141216] cursor-pointer"
                    >
                      Fermer
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(activeDetail);
                        setActiveDetail(null);
                      }}
                      className="lbl text-[11px] px-5 py-3 bg-[#141216] text-white hover:bg-[#8A621E] transition-colors cursor-pointer"
                    >
                      Ajouter à ma sélection
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
