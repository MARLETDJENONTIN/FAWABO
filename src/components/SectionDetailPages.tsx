import {
  ArrowRight,
  Check,
  Clock,
  Lock,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Sprout,
  UserCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  IMG_BOUTIQUE_BANNER,
  IMG_HERO,
  IMG_LOGO,
  IMG_REMEDES,
} from '../data/catalog';
import {
  COFFRETS_CATALOG,
  FAQ_CATEGORIES,
  FULL_FAQ_ITEMS,
  PROCESS_STEP_DETAILS,
  type FaqCategory,
} from '../data/sectionDetails';
import type { ConsultationType, PageId, RemedyItem } from '../types';
import { AnimatedAccordion } from './AnimatedAccordion';
import { CopyButton } from './CopyButton';
import { PageBottomNav, PageIntro } from './PageIntro';
import { ResilientImage } from './ResilientImage';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_NUMBER_RAW,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface DetailNavProps {
  onNavigatePage: (page: PageId) => void;
  onStartConsultation: (type?: ConsultationType) => void;
}

/* =====================================================================
 * 1. PAGE DÉTAIL : COMMENT ÇA MARCHE (5 ÉTAPES)
 * ===================================================================== */
export function MethodeDetailPage({
  onNavigatePage,
  onStartConsultation,
}: DetailNavProps) {
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <PageIntro
        pageId="methode"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Étapes claires', value: '05 étapes' },
          { label: 'Disponibilité', value: '7j/7 · 07h–19h' },
          { label: 'Paiement en ligne', value: 'Aucun' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-2.5 max-w-2xl">
            <span className="section-eyebrow">Parcours Détaillé</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[var(--text)]">
              Chaque étape de votre accompagnement
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-2)]">
              De votre premier message jusqu’au bilan final, tout est conduit
              directement par Maître FAWABO dans la discrétion absolue.
            </p>
          </div>

          <div className="space-y-5 pt-4">
            {PROCESS_STEP_DETAILS.map((step) => (
              <article
                key={step.num}
                className="ak-card p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-start"
              >
                <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-3">
                  <span className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-[#6D28D9] text-white font-mono font-black text-xl shadow-md">
                    {step.num}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--red-bg)] text-ak-red text-xs font-bold">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{step.duration}</span>
                  </span>
                </div>

                <div className="md:col-span-9 space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-[var(--text)]">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-2)] mt-1.5 leading-relaxed">
                      {step.summary}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {step.details.map((line) => (
                      <li
                        key={line}
                        className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                      >
                        <Check className="w-4 h-4 text-ak-red shrink-0 mt-0.5" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-[var(--border)] flex flex-col sm:flex-row sm:items-center gap-1.5 text-xs">
                    <span className="font-bold uppercase tracking-wider text-ak-red">
                      À préparer :
                    </span>
                    <span className="text-[var(--text-2)]">{step.toPrepare}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section className="py-14 sm:py-16 bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="ak-card p-6 space-y-2.5">
            <Lock className="w-6 h-6 text-ak-red" />
            <h3 className="font-display font-bold text-lg text-[var(--text)]">
              Zéro paiement en ligne
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Aucun tarif imposé automatiquement : les honoraires et modalités
              sont toujours convenus directement en privé avec Maître FAWABO.
            </p>
          </div>
          <div className="ak-card p-6 space-y-2.5">
            <ShieldCheck className="w-6 h-6 text-ak-red" />
            <h3 className="font-display font-bold text-lg text-[var(--text)]">
              Confidentialité absolue
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Seul Maître FAWABO lit votre demande. Aucune identité, photo ou
              information personnelle n’est publiée.
            </p>
          </div>
          <div className="ak-card p-6 space-y-2.5">
            <UserCheck className="w-6 h-6 text-ak-red" />
            <h3 className="font-display font-bold text-lg text-[var(--text)]">
              Accompagnement humain
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Un suivi régulier par WhatsApp ou au sanctuaire pendant toute la
              durée de votre cure ou de votre rituel.
            </p>
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="accueil"
        nextPage="fa-bo"
        onNavigatePage={onNavigatePage}
        ctaLabel="Démarrer l’étape 01 — Prendre rendez-vous"
        onPrimaryCta={() => onStartConsultation('voyance')}
      />
    </div>
  );
}

/* =====================================================================
 * 2. PAGE DÉTAIL : LES 3 COFFRETS RITUELS
 * ===================================================================== */
interface CoffretsDetailPageProps extends DetailNavProps {
  onAddToCart: (item: RemedyItem) => void;
  cartIds: Set<string>;
}

export function CoffretsDetailPage({
  onNavigatePage,
  onStartConsultation,
  onAddToCart,
  cartIds,
}: CoffretsDetailPageProps) {
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <PageIntro
        pageId="coffrets"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Synergies consacrées', value: '03 coffrets' },
          { label: 'Durée des cycles', value: '14 à 30 jours' },
          { label: 'Expédition', value: 'Sous pli neutre' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[var(--bg)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10">
          {COFFRETS_CATALOG.map((coffret, idx) => {
            const inCart = cartIds.has(coffret.id);
            const waText = encodeURIComponent(
              `Bonjour Maître FAWABO, je souhaite obtenir des précisions et le tarif en privé pour le ${coffret.name}.`,
            );
            return (
              <article
                key={coffret.id}
                className="ak-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 relative bg-ak-obsidian min-h-[280px] ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <ResilientImage
                    src={coffret.imageUrl}
                    alt={coffret.name}
                    className="w-full h-full object-cover ak-img-zoom"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded bg-[#6D28D9] text-white font-mono text-xs font-bold uppercase tracking-wider">
                    Coffret 0{idx + 1}
                  </span>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    <div>
                      <span className="section-eyebrow">
                        {coffret.durationCure}
                      </span>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[var(--text)] mt-2">
                        {coffret.name}
                      </h2>
                      <p className="text-sm font-semibold text-ak-red mt-1">
                        {coffret.subtitle}
                      </p>
                    </div>

                    <p className="text-sm sm:text-base text-[var(--text-2)] leading-relaxed">
                      {coffret.description}
                    </p>

                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      {coffret.highlights.map((h) => (
                        <div
                          key={h}
                          className="flex items-start gap-2 text-sm text-[var(--text)]"
                        >
                          <Check className="w-4 h-4 text-ak-red shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 pt-4 border-t border-[var(--border)] text-xs sm:text-sm">
                      <div>
                        <p className="font-bold uppercase tracking-wider text-ak-red text-[11px] mb-1">
                          Rituel d’utilisation
                        </p>
                        <p className="text-[var(--text-2)] leading-relaxed">
                          {coffret.usageRitual}
                        </p>
                      </div>
                      <div>
                        <p className="font-bold uppercase tracking-wider text-ak-red text-[11px] mb-1">
                          Composition &amp; Format
                        </p>
                        <p className="text-[var(--text-2)] leading-relaxed">
                          {coffret.ingredients} —{' '}
                          <strong className="text-[var(--text)]">
                            {coffret.format}
                          </strong>
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-[var(--text-2)] bg-[var(--red-bg)] border border-[var(--border)] rounded-lg px-4 py-3">
                      <strong className="text-ak-red">Recommandé pour :</strong>{' '}
                      {coffret.recommendedFor}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2 border-t border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() => onAddToCart(coffret)}
                      className={
                        inCart
                          ? 'px-6 py-3 rounded-lg bg-[var(--red-bg)] text-ak-red border border-ak-red text-xs font-bold uppercase tracking-wider cursor-pointer'
                          : 'btn-primary'
                      }
                    >
                      {inCart ? '✓ Dans ma sélection' : '+ Ajouter à ma sélection'}
                    </button>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${waText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Commander sur WhatsApp</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="py-12 bg-[var(--bg-card)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <h3 className="font-display font-bold text-2xl text-[var(--text)]">
              Vous hésitez entre deux coffrets ?
            </h3>
            <p className="text-sm text-[var(--text-2)]">
              Une lecture rapide du Fa permet d’identifier la synergie la plus
              adaptée à votre situation.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigatePage('boutique')}
              className="btn-outline"
            >
              Voir tout le catalogue
            </button>
            <button
              type="button"
              onClick={() => onStartConsultation('voyance')}
              className="btn-primary"
            >
              Demander conseil à Maître FAWABO
            </button>
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="boutique"
        nextPage="savons-parfums"
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}

/* =====================================================================
 * 3. PAGE DÉTAIL : LE FA (16 & 256 SIGNES) & LA SCIENCE DU BO
 * ===================================================================== */
export function FaBoDetailPage({
  onNavigatePage,
  onStartConsultation,
}: DetailNavProps) {
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <PageIntro
        pageId="fa-bo"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Signes majeurs du Fa', value: '16 signes' },
          { label: 'Signes associés', value: '256 signes' },
          { label: 'Piliers sacrés', value: 'Fa + BO' },
        ]}
      />

      {/* Pilier 1 : Le Fa */}
      <section className="py-16 sm:py-20 bg-[var(--bg-card)] border-b border-[var(--border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="section-eyebrow">Premier Pilier · Le Fa</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-[var(--text)] leading-[1.06]">
              16 signes majeurs &amp; 256 signes associés
            </h2>
            <p className="text-base text-[var(--text-2)] leading-relaxed">
              Le Fa est un système divinatoire ancestral qui éclaire avec
              justesse le <strong className="text-[var(--text)]">passé</strong>,
              le <strong className="text-[var(--text)]">présent</strong> et le{' '}
              <strong className="text-[var(--text)]">futur</strong>. Ses 16
              signes majeurs s’unissent pour former 256 signes associés, chacun
              porteur d’un message précis sur votre destinée et les actions
              justes à poser.
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="font-mono text-xs font-bold text-ak-red uppercase">
                  Passé
                </span>
                <p className="text-xs text-[var(--text-2)] mt-1 leading-relaxed">
                  Comprendre l’origine réelle d’un blocage, d’un échec répété ou
                  d’une séparation.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="font-mono text-xs font-bold text-ak-red uppercase">
                  Présent
                </span>
                <p className="text-xs text-[var(--text-2)] mt-1 leading-relaxed">
                  Identifier les influences actives, les opportunités et les
                  vigilances immédiates.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
                <span className="font-mono text-xs font-bold text-ak-red uppercase">
                  Futur
                </span>
                <p className="text-xs text-[var(--text-2)] mt-1 leading-relaxed">
                  Choisir le bon moment, le rituel juste et les précautions pour
                  avancer sereinement.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[var(--border)] shadow-xl">
            <ResilientImage
              src={IMG_HERO}
              alt="Consultation du Fa au Sanctuaire FAWABO"
              className="w-full h-80 object-cover"
            />
          </div>
        </div>
      </section>

      {/* Pilier 2 : Le BO */}
      <section className="py-16 sm:py-20 bg-ak-obsidian text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-white/15 shadow-2xl lg:order-1 order-2">
            <ResilientImage
              src={IMG_REMEDES}
              alt="Plantes médicinales et piment de Guinée — BO"
              className="w-full h-80 object-cover"
            />
          </div>

          <div className="lg:col-span-7 space-y-5 lg:order-2 order-1">
            <span className="inline-flex items-center gap-3 text-[11px] font-bold tracking-[0.32em] uppercase text-[#C4B5FD]">
              <span aria-hidden="true" className="w-7 h-[2px] bg-[#C4B5FD]" />
              Second Pilier · Le BO
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white leading-[1.06]">
              Piment de Guinée, plantes &amp; signes du Fa
            </h2>
            <p className="text-base text-white/80 leading-relaxed">
              Le BO est l’association sacrée du{' '}
              <strong className="text-white">piment de Guinée</strong>, de{' '}
              <strong className="text-white">plantes médicinales choisies</strong>{' '}
              et de <strong className="text-white">signes du Fa</strong> pour
              appeler les forces protectrices et renforcer en profondeur
              l’efficacité des médicaments traditionnels.
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-2">
              <div className="p-5 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
                <Sprout className="w-5 h-5 text-[#C4B5FD]" />
                <h3 className="font-bold text-base text-white">
                  Synergie naturelle
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Chaque plante est récoltée, séchée et assemblée selon la
                  tradition FAWABO.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white/10 border border-white/15 space-y-1.5">
                <Sparkles className="w-5 h-5 text-[#C4B5FD]" />
                <h3 className="font-bold text-base text-white">
                  Consécration ciblée
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  L’invocation du signe révélé par le Fa donne au remède sa
                  pleine portée spirituelle.
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onStartConsultation('voyance')}
                className="btn-primary"
              >
                <span>Réserver une consultation du Fa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePage('pharmacopee')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-white/30 text-white hover:bg-white hover:text-[#1B0F3A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Voir les 20 remèdes
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="ak-card p-7 space-y-3">
            <h3 className="font-display font-bold text-xl text-[var(--text)]">
              Pourquoi FAWABO unit les deux ?
            </h3>
            <p className="text-sm text-[var(--text-2)] leading-relaxed">
              Le Fa diagnostique sans hasard ; le BO agit ensuite sur la racine
              du problème. Cette alliance évite les démarches inutiles et offre
              à chaque consultant une orientation claire, honnête et
              respectueuse de son chemin.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden border border-[var(--border)]">
            <ResilientImage
              src={IMG_BOUTIQUE_BANNER}
              alt="Préparations consacrées Fa et BO"
              className="w-full h-56 object-cover"
            />
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="methode"
        nextPage="pharmacopee"
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}

/* =====================================================================
 * 4. PAGE DÉTAIL : FAQ COMPLÈTE CATÉGORISÉE
 * ===================================================================== */
export function FaqDetailPage({
  onNavigatePage,
  onStartConsultation,
}: DetailNavProps) {
  const [selectedCat, setSelectedCat] = useState<FaqCategory>('all');

  const filteredFaq = useMemo(() => {
    if (selectedCat === 'all') return FULL_FAQ_ITEMS;
    return FULL_FAQ_ITEMS.filter((item) => item.category === selectedCat);
  }, [selectedCat]);

  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <PageIntro
        pageId="faq"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Questions détaillées', value: `${FULL_FAQ_ITEMS.length} réponses` },
          { label: 'Thématiques', value: '5 catégories' },
          { label: 'Support direct', value: '7j/7 · 07h–19h' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[var(--bg)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCat(cat.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#6D28D9] text-white border-[#6D28D9]'
                      : 'bg-[var(--bg-card)] text-[var(--text-2)] border-[var(--border)] hover:border-ak-red hover:text-ak-red'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <AnimatedAccordion
            key={selectedCat}
            defaultOpenIndex={0}
            numbered
            items={filteredFaq.map((f) => ({
              id: f.id,
              question: f.question,
              answer: f.answer,
            }))}
          />

          <div className="ak-card p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div className="space-y-1">
              <h2 className="font-display font-bold text-xl text-[var(--text)]">
                Une question personnelle ne figure pas ici ?
              </h2>
              <p className="text-sm text-[var(--text-2)]">
                Écrivez directement à Maître FAWABO en toute confidentialité.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => onStartConsultation('voyance')}
                className="btn-primary"
              >
                Formulaire privé
              </button>
            </div>
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="blog"
        nextPage="contact"
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}

/* =====================================================================
 * 5. PAGE DÉTAIL : CONTACT DIRECT, HORAIRES & SANCTUAIRE
 * ===================================================================== */
export function ContactDetailPage({
  onNavigatePage,
  onStartConsultation,
}: DetailNavProps) {
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <PageIntro
        pageId="contact"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'WhatsApp direct', value: WHATSAPP_NUMBER_DISPLAY },
          { label: 'E-mail officiel', value: 'contact@fawabo.com' },
          { label: 'Ouverture', value: '7j/7 · 07h–19h' },
        ]}
      />

      <section className="py-14 sm:py-20 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Canaux directs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="ak-card p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[#16A34A]/10 border border-[#16A34A]/25 flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-[#16A34A]" />
                  </div>
                  <h2 className="font-display font-bold text-xl text-[var(--text)]">
                    WhatsApp Direct
                  </h2>
                  <p className="font-mono text-sm font-bold text-[var(--text)] tabular-nums">
                    {WHATSAPP_NUMBER_DISPLAY}
                  </p>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed">
                    Canal le plus rapide pour échanger en privé, commander une
                    préparation ou convenir d’un horaire.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <WhatsAppIcon className="w-4 h-4 shrink-0" />
                    <span>Écrire</span>
                  </a>
                  <CopyButton
                    text={WHATSAPP_NUMBER_DISPLAY}
                    label="Copier"
                    copiedLabel="Copié"
                    showText
                    className="btn-outline"
                  />
                </div>
              </div>

              <div className="ak-card p-7 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-xl bg-[var(--red-bg)] border border-[var(--red-border)] flex items-center justify-center">
                    <Mail className="w-5 h-5 text-ak-red" />
                  </div>
                  <h2 className="font-display font-bold text-xl text-[var(--text)]">
                    E-mail Officiel
                  </h2>
                  <p className="font-mono text-sm font-bold text-[var(--text)] break-all">
                    contact@fawabo.com
                  </p>
                  <p className="text-xs text-[var(--text-2)] leading-relaxed">
                    Pour exposer votre situation calmement par écrit ou joindre
                    des précisions avant votre consultation.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href="mailto:contact@fawabo.com"
                    className="btn-primary !py-2.5 !px-4 !text-xs"
                  >
                    <span>Envoyer</span>
                  </a>
                  <CopyButton
                    text="contact@fawabo.com"
                    label="Copier"
                    copiedLabel="Copié"
                    showText
                    className="btn-outline"
                  />
                </div>
              </div>
            </div>

            <div className="ak-card p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={IMG_LOGO}
                  alt="Emblème FAWABO"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover border border-[var(--border)] shrink-0"
                />
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-lg text-[var(--text)]">
                    Demande de rendez-vous structurée
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-2)]">
                    Remplissez le formulaire privé pour recevoir un numéro de
                    référence immédiat par e-mail.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onStartConsultation('voyance')}
                className="btn-primary shrink-0 w-full sm:w-auto"
              >
                Ouvrir le formulaire
              </button>
            </div>
          </div>

          {/* Horaires & Charte */}
          <div className="lg:col-span-5 space-y-6">
            <div className="ak-card p-7 space-y-4">
              <h2 className="font-display font-bold text-xl text-[var(--text)]">
                Horaires du Sanctuaire
              </h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
                  <span className="text-[var(--text-2)]">Lundi – Vendredi</span>
                  <span className="font-mono font-bold text-[var(--text)] tabular-nums">
                    07h00 — 19h00
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
                  <span className="text-[var(--text-2)]">Samedi</span>
                  <span className="font-mono font-bold text-[var(--text)] tabular-nums">
                    07h00 — 19h00
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
                  <span className="text-[var(--text-2)]">Dimanche</span>
                  <span className="font-mono font-bold text-[var(--text)] tabular-nums">
                    07h00 — 19h00
                  </span>
                </div>
                <div className="flex justify-between gap-4 border-b border-[var(--border)] pb-3">
                  <span className="text-[var(--text-2)]">Mode</span>
                  <span className="font-semibold text-[var(--text)] text-right">
                    En ligne ou au sanctuaire
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[var(--text-2)]">Honoraires</span>
                  <span className="font-bold text-ak-red text-right">
                    Discutés en privé
                  </span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-ak-obsidian text-white space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C4B5FD]">
                Charte de Discrétion
              </p>
              <p className="text-sm text-white/80 leading-relaxed">
                Aucun paiement en ligne n’est exigé sur le site. Toutes vos
                échanges, coordonnées et demandes demeurent strictement
                confidentiels entre vous et Maître FAWABO.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="faq"
        nextPage="consultation"
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}
