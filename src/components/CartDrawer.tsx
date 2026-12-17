import { Minus, Plus, Trash2, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatEurApprox, formatFcfa } from '../data/catalog';
import type { CartItem } from '../types';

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
  const totalFcfa = items.reduce(
    (sum, item) => sum + item.priceFcfa * item.quantity,
    0,
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#091145]/50 backdrop-blur-sm flex justify-end"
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
            className="w-full max-w-md bg-white text-[#091145] border-l border-slate-200 h-full flex flex-col justify-between shadow-2xl"
          >
            <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="text-xl font-bold text-[#091145]"
                >
                  Votre Sélection
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Savons, parfums, pharmacopée &amp; rituels
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la sélection"
                className="w-10 h-10 rounded-xl border border-slate-200 text-[#091145] flex items-center justify-center hover:border-[#D4A843] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <p className="text-lg font-bold text-[#091145]">
                    Votre sélection est vide
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed">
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
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18, ease: EASE_OUT }}
                      className="bg-[#F7F9FB] border border-slate-200 rounded-xl p-4 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9B6F14]">
                            {item.categoryLabel}
                          </p>
                          <h3 className="text-base font-bold text-[#091145] mt-0.5">
                            {item.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Retirer ${item.name}`}
                          className="text-slate-400 hover:text-red-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-slate-200">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label="Diminuer la quantité"
                            className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#091145] hover:border-[#D4A843] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono text-sm font-semibold w-6 text-center tabular-nums text-[#091145]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label="Augmenter la quantité"
                            className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-[#091145] hover:border-[#D4A843] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold text-[#091145] tabular-nums">
                          {formatFcfa(item.priceFcfa * item.quantity)}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </div>

            <div className="p-6 border-t border-slate-200 bg-[#F7F9FB] space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-medium text-slate-600">
                  Sous-total préparations
                </span>
                <div className="text-right">
                  <p className="font-mono text-lg font-semibold text-[#091145] tabular-nums">
                    {formatFcfa(totalFcfa)}
                  </p>
                  <p className="font-mono text-xs text-slate-500 tabular-nums">
                    {formatEurApprox(totalFcfa)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToBooking();
                }}
                className="w-full py-3.5 px-5 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-semibold hover:bg-[#C2932B] transition-colors cursor-pointer"
              >
                {items.length > 0
                  ? 'Joindre à ma consultation & Payer'
                  : 'Réserver une consultation'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
