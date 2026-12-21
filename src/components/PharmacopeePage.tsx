import {
  Check,
  Clock,
  Leaf,
  Plus,
  Search,
  ShieldAlert,
  Stethoscope,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useMemo, useState } from 'react';
import {
  IMG_REMEDES,
  PHARMACOPEE_GROUP_LABELS,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type { PageId, PharmacopeeGroup, RemedyItem } from '../types';
import { NumberTicker } from './NumberTicker';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';

interface PharmacopeePageProps {
  onNavigatePage: (page: PageId) => void;
  onAddToCart: (item: RemedyItem) => void;
  cartIds: Set<string>;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

type GroupFilter = 'all' | PharmacopeeGroup;

export function PharmacopeePage({
  onNavigatePage,
  onAddToCart,
  cartIds,
}: PharmacopeePageProps) {
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [search, setSearch] = useState('');
  const [detailItem, setDetailItem] = useState<RemedyItem | null>(null);

  const medicines = useMemo(
    () => REMEDIES_CATALOG.filter((i) => i.category === 'medicaments'),
    [],
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return medicines.filter((item) => {
      const matchesGroup =
        groupFilter === 'all' || item.subGroup === groupFilter;
      if (!matchesGroup) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.ingredients.toLowerCase().includes(q)
      );
    });
  }, [medicines, groupFilter, search]);

  return (
    <div className="bg-[var(--surface-1)] text-[var(--light)]">
      <PageIntro
        pageId="pharmacopee"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Médicaments Traditionnels', value: `${medicines.length} remèdes` },
          { label: 'Domaines couverts', value: '5 pôles cliniques' },
          { label: 'Origine végétale', value: '100 % racines & écorces' },
        ]}
      />

      {/* Charte botanique */}
      <section className="py-12 border-b border-[var(--hairline)] bg-[var(--surface-1)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8 items-center">
          <div
            className="lg:col-span-5 aspect-[16/10] overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[var(--surface-2)]"
            style={{ viewTransitionName: 'dir-photo-pharmacopee' }}
          >
            <ResilientImage
              src={IMG_REMEDES}
              alt="Racines, écorces et poudres de la phytothérapie traditionnelle FAWABO"
              title="Phytothérapie Ancestrale FAWABO"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
              Savoir Botanique &amp; Posologie Sur Mesure
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)] leading-tight">
              Des cures complètes adaptées au terrain de chaque personne
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              Les 20 remèdes traditionnels de Maître FAWABO allient cueillette à
              maturité, séchage à l’ombre pour conserver les principes actifs,
              et accompagnement posologique précis. Pour les troubles chroniques
              (épilepsie, paralysie, fibromes, infertilité), une consultation
              préalable permet d’ajuster la dose et la durée exacte.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-3 border-t border-[var(--hairline)] text-xs text-[var(--muted)]">
              <div>
                <p className="font-bold text-[var(--light)] mb-1">Récolte Contrôlée</p>
                <p>Écorces et racines sélectionnées sans additif chimique.</p>
              </div>
              <div>
                <p className="font-bold text-[var(--light)] mb-1">Double Approche</p>
                <p>Voie interne et application ou bain rituel si nécessaire.</p>
              </div>
              <div>
                <p className="font-bold text-[var(--light)] mb-1">Suivi Continu</p>
                <p>Point régulier avec le Maître pendant toute la cure.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filtres + Liste des 20 remèdes */}
      <section className="py-14 lg:py-16 bg-[var(--surface-2)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="pb-6 border-b border-[var(--hairline)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div
              role="tablist"
              aria-label="Filtrer par spécialité"
              className="flex lg:flex-wrap overflow-x-auto no-scrollbar items-center gap-1 p-1 bg-[var(--surface-1)] rounded-xl border border-[var(--hairline)] w-full lg:w-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={groupFilter === 'all'}
                onClick={() => setGroupFilter('all')}
                className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'all'
                    ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)]'
                    : 'text-[var(--muted)] hover:text-[var(--light)]'
                }`}
              >
                Tous ({medicines.length})
              </button>
              {(Object.keys(PHARMACOPEE_GROUP_LABELS) as PharmacopeeGroup[]).map(
                (grp) => {
                  const active = groupFilter === grp;
                  const count = medicines.filter(
                    (m) => m.subGroup === grp,
                  ).length;
                  return (
                    <button
                      key={grp}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setGroupFilter(grp)}
                      className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)]'
                          : 'text-[var(--muted)] hover:text-[var(--light)]'
                      }`}
                    >
                      {PHARMACOPEE_GROUP_LABELS[grp]} ({count})
                    </button>
                  );
                },
              )}
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-[var(--grey-stmt)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Chercher un symptôme, plante..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[var(--surface-1)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:border-[var(--gold)] focus:outline-none"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] p-10 text-center space-y-4">
              <p className="text-xl font-bold text-[var(--light)]">
                Aucun remède trouvé pour « {search} »
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setGroupFilter('all');
                }}
                className="px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[#f6efe4] text-xs font-semibold hover:bg-[var(--accent-hover)] cursor-pointer"
              >
                Afficher les 20 remèdes
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                <span>Résultats affichés</span>
                <span className="font-mono font-semibold text-[var(--light)] tabular-nums inline-flex items-center gap-1">
                  <NumberTicker value={filtered.length} />
                  <span>remède(s)</span>
                </span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
              {filtered.map((item, idx) => {
                const inCart = cartIds.has(item.id);
                const groupLabel = item.subGroup
                  ? PHARMACOPEE_GROUP_LABELS[item.subGroup]
                  : item.categoryLabel;

                return (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.34,
                      delay: Math.min(idx, 8) * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:shadow-lg hover:shadow-black/30 p-5 sm:p-7 flex flex-col justify-between gap-5 transition-all duration-200"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 text-xs text-[var(--muted)]">
                        <span className="font-semibold text-[var(--gold-soft)]">
                          {groupLabel}
                        </span>
                        <span className="font-mono shrink-0">
                          #{String(idx + 1).padStart(2, '0')} · {item.format}
                        </span>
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

                      <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-3.5 sm:p-4 space-y-2 text-xs">
                        <div className="flex items-start gap-2">
                          <Leaf className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
                          <p className="text-[var(--light)]/85">
                            <span className="font-semibold text-[var(--light)]">
                              Composition :
                            </span>{' '}
                            {item.ingredients}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Stethoscope className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
                          <p className="text-[var(--light)]/85">
                            <span className="font-semibold text-[var(--light)]">
                              Posologie :
                            </span>{' '}
                            {item.usageRitual}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Clock className="w-3.5 h-3.5 text-[var(--gold-soft)] shrink-0 mt-0.5" />
                          <p className="text-[var(--light)]/85">
                            <span className="font-semibold text-[var(--light)]">
                              Durée :
                            </span>{' '}
                            {item.durationCure}
                          </p>
                        </div>
                        <div className="flex items-start gap-2">
                          <ShieldAlert className="w-3.5 h-3.5 text-[var(--muted)] shrink-0 mt-0.5" />
                          <p className="text-[var(--muted)]">
                            <span className="font-semibold text-[var(--light)]/85">
                              Précaution :
                            </span>{' '}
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
                          onClick={() => setDetailItem(item)}
                          className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-[var(--light)]/85 border border-[var(--hairline)] hover:border-[var(--gold)] hover:text-[var(--light)] transition-colors text-center cursor-pointer min-h-[42px]"
                        >
                          Fiche complète
                        </button>

                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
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
                  </motion.article>
                );
              })}
              </div>
            </div>
          )}
        </div>
      </section>

      <PageBottomNav
        prevPage="savons-parfums"
        nextPage="amour"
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
            aria-labelledby="pharma-modal-title"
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
                    {detailItem.subGroup
                      ? PHARMACOPEE_GROUP_LABELS[detailItem.subGroup]
                      : detailItem.categoryLabel}{' '}
                    · {detailItem.format}
                  </p>
                  <h3
                    id="pharma-modal-title"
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
                    Indications &amp; Effets Traditionnels
                  </h4>
                  <p>{detailItem.description}</p>
                </div>
                <div className="pt-4 border-t border-[var(--hairline)]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                    Composition Végétale
                  </h4>
                  <p>{detailItem.ingredients}</p>
                </div>
                <div className="pt-4 border-t border-[var(--hairline)]">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                    Protocole &amp; Posologie
                  </h4>
                  <p>{detailItem.usageRitual}</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--hairline)]">
                  <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                      Durée Recommandée
                    </p>
                    <p className="text-xs text-[var(--light)]">
                      {detailItem.durationCure}
                    </p>
                  </div>
                  <div className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                      Précautions d’Emploi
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
