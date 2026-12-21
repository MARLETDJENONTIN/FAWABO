import {
  Check,
  Clock,
  Droplets,
  Plus,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  IMG_PARFUMS,
  IMG_SAVONS,
  REMEDIES_CATALOG,
  SYNERGIES_SAVONS_PARFUMS,
} from '../data/catalog';
import type { PageId, RemedyItem } from '../types';
import { NumberTicker } from './NumberTicker';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';

interface SavonsParfumsPageProps {
  onNavigatePage: (page: PageId) => void;
  onAddToCart: (item: RemedyItem) => void;
  onOpenCart: () => void;
  cartIds: Set<string>;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type FilterTab = 'all' | 'savons' | 'parfums';

export function SavonsParfumsPage({
  onNavigatePage,
  onAddToCart,
  onOpenCart,
  cartIds,
}: SavonsParfumsPageProps) {
  const [filter, setFilter] = useState<FilterTab>('all');
  const [search, setSearch] = useState('');
  const [detailItem, setDetailItem] = useState<RemedyItem | null>(null);

  const items = useMemo(
    () =>
      REMEDIES_CATALOG.filter(
        (i) => i.category === 'savons' || i.category === 'parfums',
      ),
    [],
  );

  const filteredSavons = useMemo(() => {
    if (filter === 'parfums') return [];
    const q = search.trim().toLowerCase();
    return items.filter(
      (i) =>
        i.category === 'savons' &&
        (!q ||
          i.name.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.ingredients.toLowerCase().includes(q)),
    );
  }, [filter, search, items]);

  const filteredParfums = useMemo(() => {
    if (filter === 'savons') return [];
    const q = search.trim().toLowerCase();
    return items.filter(
      (i) =>
        i.category === 'parfums' &&
        (!q ||
          i.name.toLowerCase().includes(q) ||
          i.subtitle.toLowerCase().includes(q) ||
          i.description.toLowerCase().includes(q) ||
          i.ingredients.toLowerCase().includes(q)),
    );
  }, [filter, search, items]);

  const handleAddSynergy = (soapId: string, perfumeId: string) => {
    const soap = items.find((i) => i.id === soapId);
    const perfume = items.find((i) => i.id === perfumeId);
    if (soap) onAddToCart(soap);
    if (perfume) onAddToCart(perfume);
    onOpenCart();
  };

  return (
    <div className="bg-[var(--surface-1)] text-[var(--light)]">
      <PageIntro
        pageId="savons-parfums"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Savons Sacrés', value: '6 préparations' },
          { label: 'Parfums Rituels', value: '5 élixirs 50 ml' },
          { label: 'Préparation', value: 'Bénie & nominative' },
        ]}
      />

      {/* Savoir-faire des préparations externes */}
      <section className="py-12 border-b border-[var(--hairline)] bg-[var(--surface-1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 grid sm:grid-cols-2 gap-4">
            <div
              className="aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-2)]"
              style={{ viewTransitionName: 'dir-photo-savons-parfums' }}
            >
              <ResilientImage
                src={IMG_SAVONS}
                alt="Savons sacrés artisanaux de Maître FAWABO"
                title="Les 6 Savons Sacrés"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-2)]">
              <ResilientImage
                src={IMG_PARFUMS}
                alt="Flacons de parfums rituels FAWABO"
                title="Les 5 Parfums Rituels"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Méthode de Préparation &amp; Consécration
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)] leading-tight">
              Chaque pain et chaque flacon porte une intention précise
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Nos savons reposent sur du savon noir pur, du beurre de karité non
              raffiné et des feuilles cueillies selon les cycles lunaires. Nos
              parfums macèrent dans des résines nobles (myrrhe, oliban, benjoin)
              et huiles végétales pour agir dès la première application sans
              agresser la peau.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-[var(--hairline)] text-xs text-[var(--muted)]">
              <div>
                <p className="font-bold text-[var(--light)] mb-1">
                  01. Usage Personnel
                </p>
                <p>Ne prêtez jamais votre savon ou parfum consacré.</p>
              </div>
              <div>
                <p className="font-bold text-[var(--light)] mb-1">
                  02. Notice Incluse
                </p>
                <p>Heures, prières et jours de bain détaillés à la livraison.</p>
              </div>
              <div>
                <p className="font-bold text-[var(--light)] mb-1">03. Pli Discret</p>
                <p>Emballage neutre et protégé partout dans le monde.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres + Liste des savons et parfums */}
      <section className="py-14 lg:py-16 bg-[var(--surface-2)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--hairline)]">
            <div
              role="tablist"
              aria-label="Filtrer savons et parfums"
              className="flex md:inline-flex overflow-x-auto no-scrollbar items-center gap-1 p-1 bg-[var(--surface-1)] rounded-xl border border-[var(--hairline)] w-full md:w-auto"
            >
              {[
                { id: 'all' as FilterTab, label: 'Tout afficher (11)' },
                { id: 'savons' as FilterTab, label: 'Les 6 Savons Sacrés' },
                { id: 'parfums' as FilterTab, label: 'Les 5 Parfums Rituels' },
              ].map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 sm:px-4 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)]'
                        : 'text-[var(--muted)] hover:text-[var(--light)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[var(--grey-stmt)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Rechercher un savon, parfum, plante..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:border-[var(--gold)] focus:outline-none"
              />
            </div>
          </div>

          {/* LES 6 SAVONS SACRÉS */}
          {filteredSavons.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                    01 · Bains &amp; Purifications
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)] mt-1">
                    Les 6 Savons Sacrés de Maître FAWABO
                  </h2>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--muted)] tabular-nums inline-flex items-center gap-1">
                  <NumberTicker value={filteredSavons.length} />
                  <span>spécialité(s)</span>
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {filteredSavons.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx, 8) * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="h-full"
                  >
                    <DetailedRemedyCard
                      item={item}
                      inCart={cartIds.has(item.id)}
                      onAdd={() => onAddToCart(item)}
                      onOpenDetail={() => setDetailItem(item)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* LES 5 PARFUMS RITUELS */}
          {filteredParfums.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                    02 · Élixirs &amp; Aura Magnétique
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)] mt-1">
                    Les 5 Parfums Rituels Consacrés
                  </h2>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--muted)] tabular-nums inline-flex items-center gap-1">
                  <NumberTicker value={filteredParfums.length} />
                  <span>élixir(s)</span>
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {filteredParfums.map((item, idx) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.08 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx, 8) * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="h-full"
                  >
                    <DetailedRemedyCard
                      item={item}
                      inCart={cartIds.has(item.id)}
                      onAdd={() => onAddToCart(item)}
                      onOpenDetail={() => setDetailItem(item)}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {filteredSavons.length === 0 && filteredParfums.length === 0 && (
            <div className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] p-10 text-center space-y-4">
              <p className="text-xl font-bold text-[var(--light)]">
                Aucune préparation ne correspond à « {search} »
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setFilter('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[#f6efe4] text-xs font-semibold hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                Tout réafficher
              </button>
            </div>
          )}

          {/* SYNERGIES SAVON + PARFUM */}
          <div className="pt-8 border-t border-[var(--hairline)] space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                Associations Recommandées
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
                Synergies Savon Sacré + Parfum Rituel
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">
                Le savon prépare et purifie le corps ; le parfum scelle
                l’attraction ou la défense toute la journée. Ajoutez un duo
                complet en un clic.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {SYNERGIES_SAVONS_PARFUMS.map((syn) => {
                const soap = items.find((i) => i.id === syn.soapId);
                const perfume = items.find((i) => i.id === syn.perfumeId);
                if (!soap || !perfume) return null;

                return (
                  <div
                    key={syn.title}
                    className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                        {syn.title}
                      </p>
                      <h3 className="text-xl font-bold text-[var(--light)]">
                        {syn.goal}
                      </h3>
                      <p className="text-sm text-[var(--muted)] leading-relaxed">
                        {syn.guidance}
                      </p>
                      <div className="pt-2.5 border-t border-[var(--hairline)] text-xs text-[var(--light)]/85 space-y-1">
                        <p>
                          <span className="font-semibold text-[var(--light)]">
                            Savon :
                          </span>{' '}
                          {soap.name}
                        </p>
                        <p>
                          <span className="font-semibold text-[var(--light)]">
                            Parfum :
                          </span>{' '}
                          {perfume.name}
                        </p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-[var(--hairline)] flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-bold text-[var(--light)]">
                          Tarif du duo discuté en privé
                        </p>
                        <p className="text-xs text-[var(--muted)]">
                          Convenu directement avec le Maître
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleAddSynergy(soap.id, perfume.id)}
                        className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] text-xs font-semibold hover:bg-[var(--surface-3)] transition-colors cursor-pointer text-center min-h-[44px]"
                      >
                        Sélectionner le duo
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="accueil"
        nextPage="pharmacopee"
        onNavigatePage={onNavigatePage}
      />

      {/* Modal Fiche Complète */}
      <AnimatePresence>
        {detailItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDetailItem(null)}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="sp-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 16 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[var(--surface-1)] text-[var(--light)] rounded-t-2xl sm:rounded-2xl border border-[var(--hairline)] max-w-2xl w-full max-h-[92vh] sm:max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
            >
              <div className="px-6 py-5 border-b border-[var(--hairline)] flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                    {detailItem.categoryLabel} · {detailItem.format}
                  </p>
                  <h3
                    id="sp-modal-title"
                    className="text-2xl font-bold text-[var(--light)] mt-1"
                  >
                    {detailItem.name}
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    {detailItem.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailItem(null)}
                  aria-label="Fermer la fiche"
                  className="w-10 h-10 rounded-xl border border-[var(--hairline)] text-[var(--light)] flex items-center justify-center hover:border-[var(--gold)] shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5 text-sm text-[var(--light)]/85 leading-relaxed">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                    Action &amp; Vertus Spirituelles
                  </h4>
                  <p>{detailItem.description}</p>
                </div>
                <div className="pt-4 border-t border-[var(--hairline)]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                    Composition &amp; Plantes Consacrées
                  </h4>
                  <p>{detailItem.ingredients}</p>
                </div>
                <div className="pt-4 border-t border-[var(--hairline)]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                    Protocole d’Application &amp; Heure Conseillée
                  </h4>
                  <p>{detailItem.usageRitual}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--hairline)]">
                  <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                      Durée de Cure
                    </p>
                    <p className="text-xs text-[var(--light)]">
                      {detailItem.durationCure}
                    </p>
                  </div>
                  <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                      Précautions
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                      {detailItem.precautions}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 py-4 border-t border-[var(--hairline)] bg-[var(--surface-2)] flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div>
                  <p className="text-sm font-bold text-[var(--light)]">
                    Tarif discuté en privé
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    À convenir avec Maître FAWABO
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(detailItem);
                    setDetailItem(null);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-[var(--accent)] text-[#f6efe4] text-xs font-semibold hover:bg-[var(--accent-hover)] text-center cursor-pointer min-h-[44px]"
                >
                  Ajouter à ma sélection
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DetailedRemedyCard({
  item,
  inCart,
  onAdd,
  onOpenDetail,
}: {
  item: RemedyItem;
  inCart: boolean;
  onAdd: () => void;
  onOpenDetail: () => void;
}) {
  return (
    <article className="h-full bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:shadow-lg hover:shadow-black/30 p-5 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-200">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
          <span className="font-semibold text-[var(--gold-soft)]">
            {item.categoryLabel}
          </span>
          <span className="font-mono">{item.format}</span>
        </div>

        <div>
          <h3 className="text-lg sm:text-2xl font-bold text-[var(--light)] leading-snug">
            {item.name}
          </h3>
          <p className="text-xs font-medium text-[var(--muted)] mt-1">
            {item.subtitle}
          </p>
        </div>

        <p className="text-sm text-[var(--light)]/85 leading-relaxed">
          {item.description}
        </p>

        <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-3.5 sm:p-4 space-y-2.5 text-xs">
          <div className="flex items-start gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
            <p className="text-[var(--light)]/85">
              <span className="font-semibold text-[var(--light)]">Composition :</span>{' '}
              {item.ingredients}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Droplets className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
            <p className="text-[var(--light)]/85">
              <span className="font-semibold text-[var(--light)]">Rituel :</span>{' '}
              {item.usageRitual}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Clock className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
            <p className="text-[var(--light)]/85">
              <span className="font-semibold text-[var(--light)]">Cure :</span>{' '}
              {item.durationCure}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-[var(--muted)] shrink-0 mt-0.5" />
            <p className="text-[var(--muted)]">
              <span className="font-semibold text-[var(--light)]/85">Précaution :</span>{' '}
              {item.precautions}
            </p>
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[var(--light)]">
            Tarif discuté en privé
          </p>
          <p className="text-xs text-[var(--muted)]">
            Convenu avec le Maître
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto shrink-0">
          <button
            type="button"
            onClick={onOpenDetail}
            className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[var(--light)]/85 border border-[var(--hairline)] hover:border-[var(--gold)] hover:text-[var(--light)] transition-colors text-center cursor-pointer min-h-[42px]"
          >
            Fiche complète
          </button>

          <button
            type="button"
            onClick={onAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[42px] ${
              inCart
                ? 'bg-[var(--accent)]/15 text-[var(--gold-soft)] border border-[var(--gold)]'
                : 'bg-[var(--accent)] text-[#f6efe4] hover:bg-[var(--accent-hover)]'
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
          </button>
        </div>
      </div>
    </article>
  );
}
