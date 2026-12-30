import { Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CartItem } from '../types';
import { NumberTicker } from './NumberTicker';
import { SwipeToDeleteItem } from './SwipeToDeleteItem';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToBooking: () => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onProceedToBooking,
}: CartDrawerProps) {
  const totalQty = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#2F1C6A]/50 backdrop-blur-sm flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[var(--surface-1)] text-[var(--light)] border-l border-[var(--hairline)] h-full flex flex-col justify-between shadow-2xl"
          >
            <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-[var(--hairline)] flex items-center justify-between">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="text-lg sm:text-xl font-bold text-[var(--light)]"
                >
                  Votre Sélection
                </h2>
                <p className="text-xs text-[var(--muted)] mt-0.5">
                  Savons, parfums, phytothérapie &amp; rituels
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la sélection"
                className="w-10 h-10 rounded-lg border border-[#673DE6]/20 text-[#2F1C6A] flex items-center justify-center hover:border-[#673DE6] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {items.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <p className="text-lg font-bold text-[var(--light)]">
                    Votre sélection est vide
                  </p>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    Parcourez nos savons sacrés, parfums rituels et médicaments
                    traditionnels pour les joindre à votre consultation.
                  </p>
                </div>
              ) : (
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT }}
                    >
                      <SwipeToDeleteItem
                        onDelete={() => onRemoveItem(item.id)}
                        deleteLabel="Supprimer"
                      >
                        <div className="bg-[var(--surface-2)] border border-[var(--hairline)] rounded-xl p-4 space-y-3">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                                {item.categoryLabel}
                              </p>
                              <h3 className="text-base font-bold text-[var(--light)] mt-0.5">
                                {item.name}
                              </h3>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Supprimer ${item.name}`}
                              className="text-[var(--grey-stmt)] hover:text-[#2F1C6A] p-1 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2.5 border-t border-[var(--hairline)]">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, -1)}
                                aria-label="Diminuer la quantité"
                                className="w-9 h-9 rounded-lg border border-[var(--hairline)] bg-[var(--surface-1)] flex items-center justify-center text-[var(--light)] hover:border-[var(--gold)] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="font-mono text-sm font-semibold w-7 text-center tabular-nums text-[var(--light)]">
                                <NumberTicker value={item.quantity} />
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(item.id, 1)}
                                aria-label="Augmenter la quantité"
                                className="w-9 h-9 rounded-lg border border-[var(--hairline)] bg-[var(--surface-1)] flex items-center justify-center text-[var(--light)] hover:border-[var(--gold)] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <p className="text-xs font-semibold text-[var(--gold-soft)]">
                              Tarif discuté en privé
                            </p>
                          </div>
                        </div>
                      </SwipeToDeleteItem>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
              {items.length > 0 && (
                <p className="text-[11px] text-[var(--grey-stmt)] text-center pt-1">
                  Astuce : glissez une ligne vers la gauche pour la supprimer.
                </p>
              )}
            </div>

            <div className="p-4 sm:p-6 border-t border-[var(--hairline)] bg-[var(--surface-2)] space-y-4">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[var(--muted)] inline-flex items-baseline gap-1">
                  <span>Sélection (</span>
                  <NumberTicker value={totalQty} />
                  <span>préparation{totalQty > 1 ? 's' : ''})</span>
                </span>
                <div className="text-right">
                  <p className="text-sm font-bold text-[var(--light)]">
                    Tarif convenu en privé
                  </p>
                  <p className="text-xs text-[var(--muted)]">
                    Discuté avec Maître FAWABO
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {items.length > 0 && (
                  <a
                    href={`https://wa.me/22968139747?text=${encodeURIComponent(
                      `Bonjour Maître FAWABO, je souhaite commander depuis la boutique :\n${items
                        .map((i) => `- ${i.name} (×${i.quantity})`)
                        .join('\n')}\nMerci de m'indiquer le tarif et les modalités d'envoi.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-6 rounded-lg bg-[#2F1C6A] text-white text-sm font-bold hover:bg-[#5025D1] transition-colors inline-flex items-center justify-center gap-2 min-h-[48px]"
                  >
                    <span>Commander sur WhatsApp</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProceedToBooking();
                  }}
                  className="w-full py-3.5 px-6 rounded-lg bg-[#673DE6] text-white text-sm font-medium hover:bg-[#2F1C6A] transition-colors cursor-pointer min-h-[48px]"
                >
                  {items.length > 0
                    ? 'Joindre à ma demande de rendez-vous'
                    : 'Prendre rendez-vous'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
