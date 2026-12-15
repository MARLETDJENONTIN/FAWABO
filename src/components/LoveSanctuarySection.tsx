import { motion } from 'motion/react';
import {
  formatFcfa,
  IMG_AMOUR,
  REMEDIES_CATALOG,
} from '../data/catalog';
import type { RemedyItem } from '../types';
import { ResilientImage } from './ResilientImage';

interface LoveSanctuarySectionProps {
  onSelectLoveConsultation: () => void;
  onAddToCart: (item: RemedyItem) => void;
}

const SAVARRA_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export function LoveSanctuarySection({
  onSelectLoveConsultation,
  onAddToCart,
}: LoveSanctuarySectionProps) {
  const loveItems = REMEDIES_CATALOG.filter((item) => item.category === 'amour');

  return (
    <section
      id="amour"
      className="py-20 lg:py-28 bg-[#ffffff] text-[#141216] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Visuel rituel d'amour */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, ease: SAVARRA_EASE }}
            className="lg:col-span-5 relative overflow-hidden border border-stone-200 bg-stone-100 min-h-[340px] group"
          >
            <ResilientImage
              src={IMG_AMOUR}
              alt="Autel sacré de Maître FAWABO dédié aux rituels d'amour et d'unions éternelles"
              title="Côté Amour · FAWABO"
              className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
              aria-hidden="true"
            />
          </motion.div>

          {/* Contenu éditorial & deux travaux sacrés */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6, delay: 0.08, ease: SAVARRA_EASE }}
            className="lg:col-span-7 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-4">
              <p className="lbl text-[11px] text-[#8A621E]">
                Côté Amour · Haute Tradition Affective
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141216] leading-[0.95]">
                Retour d’affection sincère et unions éternelles
              </h2>
              <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                Les travaux affectifs de Maître FAWABO s’appuient sur la
                pacification des cœurs, la levée des influences extérieures et
                l’alignement spirituel durable des partenaires, dans une
                confidentialité absolue.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {loveItems.map((item, idx) => (
                <div
                  key={item.id}
                  className="bg-[#FAF9F7] border border-stone-200 hover:border-[#8A621E]/60 p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#8A621E] font-medium">
                      0{idx + 1}. Travail Sacré
                    </p>
                    <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                      {item.name}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between gap-3">
                    <span className="font-mono text-sm font-semibold text-[#141216] tabular-nums">
                      {formatFcfa(item.priceFcfa)}
                    </span>
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onAddToCart(item)}
                      className="lbl text-[11px] px-4 py-2 border border-stone-300 text-[#141216] bg-white hover:bg-[#141216] hover:text-white hover:border-[#141216] transition-colors cursor-pointer"
                    >
                      Sélectionner
                    </motion.button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18, ease: SAVARRA_EASE }}
                onClick={onSelectLoveConsultation}
                className="lbl text-[11px] px-7 py-3.5 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] transition-colors cursor-pointer"
              >
                Consulter pour une situation amoureuse
              </motion.button>
              <span className="text-xs text-stone-500">
                Étude astrale préalable sur prénoms · Réponse sous 24h
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
