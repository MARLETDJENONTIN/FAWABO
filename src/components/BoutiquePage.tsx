import {
  Check,
  Lock,
  Search,
  ShoppingBag,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  CATEGORY_LABELS,
  IMG_AMOUR,
  IMG_BOUTIQUE_BANNER,
  IMG_BOUTIQUE_COFFRET,
  IMG_BOUTIQUE_ELIXIR,
  PHARMACOPEE_GROUP_LABELS,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type {
  PageId,
  PharmacopeeGroup,
  RemedyCategory,
  RemedyItem,
} from '../types';
import { NumberTicker } from './NumberTicker';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_RAW,
  WhatsAppIcon,
} from './WhatsAppButton';

interface BoutiquePageProps {
  onNavigatePage: (page: PageId) => void;
  onAddToCart: (item: RemedyItem) => void;
  onOpenCart: () => void;
  cartIds: Set<string>;
  cartCount: number;
}

type BoutiqueFilter = 'all' | 'coffrets' | RemedyCategory;

const COFFRETS_ITEMS: RemedyItem[] = [
  {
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
  },
  {
    id: 'coffret-defense-nocturne',
    name: 'Coffret Protection & Défense',
    category: 'medicaments',
    categoryLabel: 'Coffret Rituel',
    subGroup: 'protection',
    subtitle: 'Élixir protecteur BO + Savon contre mauvais rêves et esprits de nuit',
    description:
      'Duo traditionnel conçu pour protéger la personne et le foyer contre les mauvais rêves, les influences occultes et les attaques nocturnes.',
    usageRitual:
      'Bain du soir avant le coucher avec le savon protecteur, accompagné de quelques gouttes d’élixir sur les points d’énergie selon la notice fournie.',
    ingredients:
      'Grains de paradis (piment de Guinée), racines défensives sélectionnées, plantes BO et sceaux de Fa.',
    durationCure: 'Protection continue (14 à 30 jours)',
    precautions:
      'Respecter strictement les heures d’usage indiquées sur la posologie manuscrite.',
    format: 'Coffret de 2 préparations + notice BO',
    imageUrl: IMG_BOUTIQUE_ELIXIR,
  },
  {
    id: 'coffret-harmonie-sentimentale',
    name: 'Coffret Harmonie & Union',
    category: 'amour',
    categoryLabel: 'Coffret Rituel',
    subtitle: 'Parfum de chance mariage + Bain d’apaisement affectif du foyer',
    description:
      'Préparation dédiée à l’attraction sincère, l’apaisement des tensions conjugales et la protection durable des unions engagées.',
    usageRitual:
      'Utiliser en synergie le soir avant le repos et avant toute rencontre importante ou discussion familiale.',
    ingredients:
      'Essences florales bénies, plantes douces d’harmonie et macération traditionnelle FAWABO.',
    durationCure: 'Cure de 14 jours renouvelable',
    precautions:
      'Accompagné d’un échange confidentiel avec Maître FAWABO selon la situation du couple.',
    format: 'Coffret sentimental complet sous pli neutre',
    imageUrl: IMG_AMOUR,
  },
];

const FILTER_TABS: { id: BoutiqueFilter; label: string }[] = [
  { id: 'all', label: 'Tout le catalogue' },
  { id: 'coffrets', label: 'Coffrets rituels' },
  { id: 'savons', label: 'Savons sacrés' },
  { id: 'parfums', label: 'Parfums rituels' },
  { id: 'medicaments', label: 'Phytothérapie (20)' },
  { id: 'amour', label: 'Plan sentimental' },
];

function buildProductWhatsAppUrl(productName: string): string {
  const msg = `Bonjour Maître FAWABO, je souhaite commander depuis la boutique : ${productName}. Merci de m'indiquer le tarif et les modalités d'envoi.`;
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(msg)}`;
}

export function BoutiquePage({
  onNavigatePage,
  onAddToCart,
  onOpenCart,
  cartIds,
  cartCount,
}: BoutiquePageProps) {
  const [filter, setFilter] = useState<BoutiqueFilter>('all');
  const [subGroup, setSubGroup] = useState<PharmacopeeGroup | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<RemedyItem | null>(
    null,
  );

  const allItems = useMemo(
    () => [...COFFRETS_ITEMS, ...REMEDIES_CATALOG],
    [],
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allItems.filter((item) => {
      if (filter === 'coffrets') {
        if (!item.id.startsWith('coffret-')) return false;
      } else if (filter !== 'all') {
        if (item.category !== filter) return false;
        if (
          filter === 'medicaments' &&
          subGroup !== 'all' &&
          item.subGroup !== subGroup
        ) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q)
      );
    });
  }, [allItems, filter, subGroup, searchQuery]);

  const handleFilterChange = (next: BoutiqueFilter) => {
    setFilter(next);
    if (next !== 'medicaments') {
      setSubGroup('all');
    }
  };

  return (
    <div className="bg-[var(--bg-card)] text-[var(--text)]">
      <PageIntro
        pageId="boutique"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Références', value: `${allItems.length} préparations` },
          { label: 'Coffrets', value: `${COFFRETS_ITEMS.length} ensembles` },
          { label: 'Expédition', value: 'Pli neutre discret' },
          { label: 'Commande', value: WHATSAPP_NUMBER_DISPLAY },
        ]}
      />

      {/* Bannière vitrine Boutique */}
      <section className="py-10 sm:py-14 border-b border-[var(--border)] bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl shadow-[#1A1033]/10 aspect-[16/9] bg-[var(--bg)]">
            <ResilientImage
              src={IMG_BOUTIQUE_BANNER}
              alt="Vitrine de la boutique officielle FAWABO — savons sacrés, parfums rituels et phytothérapie BO"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-bold uppercase tracking-widest text-[#6D28D9]">
              Préparations consacrées · Sans paiement en ligne
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight leading-tight">
              Commandez vos préparations traditionnelles en toute discrétion
            </h2>
            <p className="text-sm text-[var(--text)]/75 leading-relaxed">
              Ajoutez vos savons, parfums, coffrets ou remèdes à votre
              sélection, puis validez directement sur WhatsApp ou via une
              demande de rendez-vous. Chaque tarif est communiqué en privé.
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs text-[var(--text)]">
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>Emballage neutre &amp; notice écrite incluse</span>
              </div>
              <div className="flex items-start gap-2">
                <Lock className="w-4 h-4 text-[#6D28D9] shrink-0 mt-0.5" />
                <span>Échange direct avec Maître FAWABO</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenCart}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-bold transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  Ma sélection (<NumberTicker value={cartCount} />)
                </span>
              </button>

              <a
                href={buildProductWhatsAppUrl('demande de renseignement boutique')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border-2 border-[#6D28D9] text-[#6D28D9] text-sm font-bold hover:bg-[var(--red-bg)] transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Commander sur WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Coffrets mis en avant (3 colonnes homogènes) */}
      {filter === 'all' && !searchQuery.trim() && (
        <section className="py-12 sm:py-16 bg-[var(--bg)] border-b border-[var(--border)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#6D28D9] inline-flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Sélection du sanctuaire</span>
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight mt-1">
                  Coffrets rituels prêts à l’emploi
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleFilterChange('coffrets')}
                className="text-xs font-bold text-[#6D28D9] hover:underline underline-offset-4 cursor-pointer w-fit"
              >
                Voir uniquement les coffrets
              </button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 items-stretch">
              {COFFRETS_ITEMS.map((pack) => {
                const inCart = cartIds.has(pack.id);
                return (
                  <article
                    key={pack.id}
                    className="bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] hover:border-[#6D28D9] shadow-sm hover:shadow-xl hover:shadow-[#1A1033]/10 overflow-hidden flex flex-col justify-between transition-all duration-200"
                  >
                    <div>
                      <div className="aspect-[4/3] overflow-hidden bg-[var(--bg)] border-b border-[var(--border)]">
                        <ResilientImage
                          src={pack.imageUrl}
                          alt={pack.name}
                          title={pack.name}
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                      <div className="p-6 space-y-2.5">
                        <p className="text-xs font-semibold text-[#6D28D9]">
                          Coffret rituel · {pack.durationCure}
                        </p>
                        <h3 className="text-lg font-extrabold text-[var(--text)] leading-snug">
                          {pack.name}
                        </h3>
                        <p className="text-sm text-[var(--text)]/75 leading-relaxed">
                          {pack.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 space-y-3">
                      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--text)]/65">
                          Tarif en privé
                        </span>
                        <span className="font-mono text-[#6D28D9] font-semibold">
                          Sur demande
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(pack)}
                          className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] text-[#6D28D9] text-xs font-bold hover:bg-[var(--red-bg)] transition-colors cursor-pointer min-h-[42px]"
                        >
                          Détails
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(pack)}
                          className={`px-3.5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer min-h-[42px] inline-flex items-center justify-center gap-1.5 ${
                            inCart
                              ? 'bg-[var(--red-bg)] text-[#6D28D9] border border-[#6D28D9]'
                              : 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white'
                          }`}
                        >
                          {inCart && <Check className="w-3.5 h-3.5" />}
                          <span>{inCart ? 'Ajouté' : 'Ajouter'}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Catalogue complet filtrable */}
      <section className="py-12 sm:py-16 bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex overflow-x-auto no-scrollbar items-center gap-1.5 p-1 bg-[var(--bg)] rounded-xl border border-[var(--border)]">
              {FILTER_TABS.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => handleFilterChange(tab.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#6D28D9] text-white shadow-sm'
                        : 'text-[var(--text-2)] hover:text-[var(--text)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#6D28D9] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un produit, plante..."
                aria-label="Rechercher un produit dans la boutique"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] text-sm text-[var(--text)] placeholder:text-[var(--text-3)] focus:border-[#6D28D9] focus:outline-none"
              />
            </div>
          </div>

          {filter === 'medicaments' && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setSubGroup('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                  subGroup === 'all'
                    ? 'bg-[#1A1033] text-white border-[#1A1033]'
                    : 'bg-[var(--bg-card)] text-[var(--text)] border-[var(--border)] hover:border-[#6D28D9]'
                }`}
              >
                Tous les groupes
              </button>
              {(Object.keys(PHARMACOPEE_GROUP_LABELS) as PharmacopeeGroup[]).map(
                (groupKey) => (
                  <button
                    key={groupKey}
                    type="button"
                    onClick={() => setSubGroup(groupKey)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      subGroup === groupKey
                        ? 'bg-[#1A1033] text-white border-[#1A1033]'
                        : 'bg-[var(--bg-card)] text-[var(--text)] border-[var(--border)] hover:border-[#6D28D9]'
                    }`}
                  >
                    {PHARMACOPEE_GROUP_LABELS[groupKey]}
                  </button>
                ),
              )}
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-[var(--text)]/70 pb-3 border-b border-[var(--border)]">
            <span className="tabular-nums">
              {filteredItems.length} préparation
              {filteredItems.length > 1 ? 's' : ''} affichée
              {filteredItems.length > 1 ? 's' : ''}
            </span>
            <button
              type="button"
              onClick={onOpenCart}
              className="font-bold text-[#6D28D9] hover:underline underline-offset-4 cursor-pointer"
            >
              Ouvrir ma sélection ({cartCount})
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="py-16 text-center space-y-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)]">
              <p className="text-lg font-bold text-[var(--text)]">
                Aucun produit ne correspond à votre recherche
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  setSubGroup('all');
                  setSearchQuery('');
                }}
                className="px-6 py-2.5 rounded-lg bg-[#6D28D9] text-white text-xs font-bold hover:bg-[#5B21B6] transition-colors cursor-pointer"
              >
                Réinitialiser les filtres
              </button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filteredItems.map((item, idx) => {
                const inCart = cartIds.has(item.id);
                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx, 9) * 0.03,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group bg-[var(--bg-card)] rounded-2xl border border-[var(--border)] hover:border-[#6D28D9] hover:shadow-lg hover:shadow-[#1A1033]/10 overflow-hidden flex flex-col justify-between transition-all duration-200"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(item)}
                        className="block w-full aspect-[4/3] overflow-hidden bg-[var(--bg)] border-b border-[var(--border)] cursor-pointer"
                        aria-label={`Voir les détails de ${item.name}`}
                      >
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.name}
                          title={item.name}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="p-5 sm:p-6 space-y-2">
                        <p className="text-xs font-semibold text-[#6D28D9]">
                          {item.categoryLabel} · {CATEGORY_LABELS[item.category]}
                        </p>
                        <h3 className="text-base sm:text-lg font-extrabold text-[var(--text)] leading-snug">
                          {item.name}
                        </h3>
                        <p className="text-xs sm:text-sm text-[var(--text)]/75 leading-relaxed line-clamp-2">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="px-5 sm:px-6 pb-5 sm:pb-6 space-y-3">
                      <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs gap-2">
                        <span className="text-[var(--text)]/65 truncate">
                          {item.format}
                        </span>
                        <span className="font-semibold text-[#6D28D9] whitespace-nowrap shrink-0">
                          Tarif en privé
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => setSelectedProduct(item)}
                          className="px-3.5 py-2.5 rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-[#6D28D9] text-xs font-bold hover:bg-[var(--red-bg)] transition-colors cursor-pointer min-h-[42px]"
                        >
                          Fiche produit
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className={`px-3.5 py-2.5 rounded-lg text-xs font-bold transition-colors cursor-pointer min-h-[42px] inline-flex items-center justify-center gap-1.5 ${
                            inCart
                              ? 'bg-[var(--red-bg)] text-[#6D28D9] border border-[#6D28D9]'
                              : 'bg-[#6D28D9] hover:bg-[#5B21B6] text-white'
                          }`}
                        >
                          {inCart && <Check className="w-3.5 h-3.5" />}
                          <span>{inCart ? 'Dans la sélection' : 'Ajouter'}</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Modale Fiche Produit complète */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-[#1A1033]/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="boutique-modal-title"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[var(--bg-card)] text-[var(--text)] rounded-t-2xl sm:rounded-2xl border border-[var(--border)] shadow-2xl"
          >
            <div className="relative aspect-[16/9] bg-[var(--red-bg)] border-b border-[var(--border)] overflow-hidden">
              <ResilientImage
                src={selectedProduct.imageUrl}
                alt={selectedProduct.name}
                title={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Fermer la fiche produit"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[var(--bg-card)] text-[var(--text)] border border-[var(--border)] shadow-md flex items-center justify-center hover:bg-[#6D28D9] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-[#6D28D9]">
                  {selectedProduct.categoryLabel} · {selectedProduct.format}
                </p>
                <h2
                  id="boutique-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-[var(--text)]"
                >
                  {selectedProduct.name}
                </h2>
                <p className="text-sm text-[var(--text)]/75 leading-relaxed">
                  {selectedProduct.description}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border)] text-sm">
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#6D28D9]">
                    Composition &amp; ingrédients
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)]/85 leading-relaxed">
                    {selectedProduct.ingredients}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#6D28D9]">
                    Mode d’usage &amp; rituel
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)]/85 leading-relaxed">
                    {selectedProduct.usageRitual}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#6D28D9]">
                    Durée conseillée
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)]/85">
                    {selectedProduct.durationCure}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-bold text-[#6D28D9]">
                    Précautions
                  </p>
                  <p className="text-xs sm:text-sm text-[var(--text)]/85 leading-relaxed">
                    {selectedProduct.precautions}
                  </p>
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                  className="flex-1 py-3.5 px-5 rounded-lg bg-[#6D28D9] hover:bg-[#5B21B6] text-white text-sm font-bold transition-colors cursor-pointer min-h-[46px]"
                >
                  Ajouter à ma sélection
                </button>
                <a
                  href={buildProductWhatsAppUrl(selectedProduct.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3.5 px-5 rounded-lg border-2 border-[#6D28D9] text-[#6D28D9] text-sm font-bold hover:bg-[var(--red-bg)] transition-colors inline-flex items-center justify-center gap-2 min-h-[46px]"
                >
                  <WhatsAppIcon className="w-4 h-4 shrink-0" />
                  <span>Commander sur WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <PageBottomNav
        prevPage="accueil"
        nextPage="consultation"
        onNavigatePage={onNavigatePage}
        ctaLabel="Prendre rendez-vous avec Maître FAWABO"
      />
    </div>
  );
}
