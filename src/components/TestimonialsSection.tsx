import {
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { DEFAULT_TESTIMONIALS, DOMAIN_LABELS } from '../data/catalog';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { PageId, TestimonialDomain, TestimonialRecord } from '../types';
import { NumberTicker } from './NumberTicker';
import { PageBottomNav, PageIntro } from './PageIntro';

interface TestimonialsSectionProps {
  onNavigatePage: (page: PageId) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TestimonialsSection({
  onNavigatePage,
}: TestimonialsSectionProps) {
  const [filter, setFilter] = useState<'all' | TestimonialDomain>('all');
  const [remoteItems, setRemoteItems] = useState<TestimonialRecord[]>([]);
  const [showForm, setShowForm] = useState(false);

  const [authorName, setAuthorName] = useState('');
  const [city, setCity] = useState('');
  const [domain, setDomain] = useState<TestimonialDomain>('amour');
  const [beforeSituation, setBeforeSituation] = useState('');
  const [outcome, setOutcome] = useState('');
  const [rating, setRating] = useState(5);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'authorName' | 'city' | 'beforeSituation' | 'outcome', string>>
  >({});
  const [shakeTick, setShakeTick] = useState(0);

  const loadTestimonials = useCallback(async () => {
    try {
      const q = query(
        collection(db, 'testimonials'),
        where('approved', '==', true),
        limit(30),
      );
      const snap = await getDocs(q);
      const list = snap.docs.map(
        (d) =>
          ({
            id: d.id,
            ...d.data(),
            displayDate: 'Témoignage vérifié',
          }) as TestimonialRecord,
      );
      setRemoteItems(list);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'testimonials');
    }
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

  const allMerged = useMemo(
    () => [...remoteItems, ...DEFAULT_TESTIMONIALS],
    [remoteItems],
  );

  const allTestimonials = useMemo(() => {
    return filter === 'all'
      ? allMerged
      : allMerged.filter((item) => item.domain === filter);
  }, [allMerged, filter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const cleanName = authorName.trim();
    const cleanCity = city.trim();
    const cleanBefore = beforeSituation.trim();
    const cleanOutcome = outcome.trim();

    const nextErrors: Partial<
      Record<'authorName' | 'city' | 'beforeSituation' | 'outcome', string>
    > = {};

    if (cleanName.length < 2 || cleanName.length > 80) {
      nextErrors.authorName = 'Nom requis (2 à 80 caractères).';
    }
    if (cleanCity.length < 2 || cleanCity.length > 80) {
      nextErrors.city = 'Ville ou pays requis (2 à 80 caractères).';
    }
    if (cleanBefore.length < 10 || cleanBefore.length > 400) {
      nextErrors.beforeSituation =
        'Situation initiale requise (10 à 400 caractères).';
    }
    if (cleanOutcome.length < 10 || cleanOutcome.length > 600) {
      nextErrors.outcome = 'Résultat constaté requis (10 à 600 caractères).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setShakeTick((prev) => prev + 1);
      setFeedback('Veuillez corriger les champs signalés en rouge.');
      return;
    }

    setFieldErrors({});

    setSubmitting(true);
    try {
      const id = `tem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const payload = {
        authorName: cleanName,
        city: cleanCity,
        domain,
        beforeSituation: cleanBefore,
        outcome: cleanOutcome,
        rating,
        approved: true,
        createdAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'testimonials', id), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `testimonials/${id}`);
      }

      setBeforeSituation('');
      setOutcome('');
      setCity('');
      setShowForm(false);
      setFeedback('Merci, votre témoignage a été publié avec succès.');
      toast.success('Témoignage publié', {
        description: 'Merci pour votre retour d’expérience.',
      });
      await loadTestimonials();
    } catch (err) {
      setFeedback(
        err instanceof Error
          ? err.message
          : 'Impossible d’enregistrer le témoignage.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[var(--surface-1)] text-[var(--light)]">
      <PageIntro
        pageId="temoignages"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Retours publiés', value: `${allMerged.length} témoignages` },
          { label: 'Domaines suivis', value: 'Amour, Santé, Chance, Protection' },
          { label: 'Satisfaction', value: '5 / 5 moyenne' },
        ]}
      />

      <section className="py-10 sm:py-14 lg:py-16 bg-[var(--surface-2)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 sm:pb-6 border-b border-[var(--hairline)]">
            <div
              role="tablist"
              aria-label="Filtrer les témoignages par domaine"
              className="flex sm:inline-flex overflow-x-auto no-scrollbar items-center gap-1 p-1 bg-[var(--surface-1)] rounded-xl border border-[var(--hairline)] w-full sm:w-auto"
            >
              {(
                [
                  { id: 'all', label: `Tous (${allMerged.length})` },
                  ...(Object.keys(DOMAIN_LABELS) as TestimonialDomain[]).map(
                    (key) => ({ id: key, label: DOMAIN_LABELS[key] }),
                  ),
                ] as { id: 'all' | TestimonialDomain; label: string }[]
              ).map((tab) => {
                const active = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(tab.id)}
                    className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'text-[var(--muted)] hover:text-[var(--light)]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="testimonial-tab-active"
                        transition={{
                          type: 'spring',
                          stiffness: 340,
                          damping: 30,
                        }}
                        className="absolute inset-0 bg-[var(--accent)] rounded-lg"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="px-5 py-3 min-h-[44px] rounded-xl bg-[var(--accent)] text-white text-xs font-semibold hover:bg-[var(--accent-hover)] transition-colors whitespace-nowrap shrink-0 cursor-pointer w-full sm:w-auto text-center"
            >
              {showForm ? 'Fermer le formulaire' : 'Partager votre témoignage'}
            </button>
          </div>

          {/* Formulaire d'ajout */}
          {showForm && (
            <form
              onSubmit={handleSubmit}
              className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] shadow-sm p-4 sm:p-8 space-y-5 max-w-3xl"
            >
              <h2 className="text-xl sm:text-2xl font-bold text-[var(--light)]">
                Publier un retour d’expérience
              </h2>

              <div className="grid sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="tem-name"
                    className="block text-xs font-semibold text-[var(--muted)]"
                  >
                    Prénom ou nom affiché *
                  </label>
                  <div
                    key={fieldErrors.authorName ? `tn-${shakeTick}` : 'tn-ok'}
                    className={fieldErrors.authorName ? 'animate-shake-error' : ''}
                  >
                    <input
                      id="tem-name"
                      type="text"
                      maxLength={80}
                      value={authorName}
                      onChange={(e) => {
                        setAuthorName(e.target.value);
                        if (fieldErrors.authorName) {
                          setFieldErrors((p) => ({ ...p, authorName: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.authorName)}
                      placeholder="Ex. Aminata B."
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:outline-none ${
                        fieldErrors.authorName
                          ? 'border-[#3B0764] ring-1 ring-[#3B0764]'
                          : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                      }`}
                    />
                  </div>
                  {fieldErrors.authorName && (
                    <p role="alert" aria-live="polite" className="text-xs text-[#3B0764] font-semibold">
                      {fieldErrors.authorName}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="tem-city"
                    className="block text-xs font-semibold text-[var(--muted)]"
                  >
                    Ville &amp; pays *
                  </label>
                  <div
                    key={fieldErrors.city ? `tc-${shakeTick}` : 'tc-ok'}
                    className={fieldErrors.city ? 'animate-shake-error' : ''}
                  >
                    <input
                      id="tem-city"
                      type="text"
                      maxLength={80}
                      value={city}
                      onChange={(e) => {
                        setCity(e.target.value);
                        if (fieldErrors.city) {
                          setFieldErrors((p) => ({ ...p, city: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.city)}
                      placeholder="Ex. Lomé, Togo"
                      className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:outline-none ${
                        fieldErrors.city
                          ? 'border-[#3B0764] ring-1 ring-[#3B0764]'
                          : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                      }`}
                    />
                  </div>
                  {fieldErrors.city && (
                    <p role="alert" aria-live="polite" className="text-xs text-[#3B0764] font-semibold">
                      {fieldErrors.city}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="tem-domain"
                    className="block text-xs font-semibold text-[var(--muted)]"
                  >
                    Domaine concerné *
                  </label>
                  <select
                    id="tem-domain"
                    value={domain}
                    onChange={(e) =>
                      setDomain(e.target.value as TestimonialDomain)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:border-[var(--gold)] focus:outline-none"
                  >
                    {(Object.keys(DOMAIN_LABELS) as TestimonialDomain[]).map(
                      (key) => (
                        <option key={key} value={key}>
                          {DOMAIN_LABELS[key]}
                        </option>
                      ),
                    )}
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="tem-before"
                  className="block text-xs font-semibold text-[var(--muted)]"
                >
                  Situation avant votre démarche *
                </label>
                <div
                  key={fieldErrors.beforeSituation ? `tb-${shakeTick}` : 'tb-ok'}
                  className={fieldErrors.beforeSituation ? 'animate-shake-error' : ''}
                >
                  <textarea
                    id="tem-before"
                    rows={2}
                    maxLength={400}
                    value={beforeSituation}
                    onChange={(e) => {
                      setBeforeSituation(e.target.value);
                      if (fieldErrors.beforeSituation) {
                        setFieldErrors((p) => ({
                          ...p,
                          beforeSituation: undefined,
                        }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.beforeSituation)}
                    placeholder="Expliquez brièvement la difficulté que vous rencontriez..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:outline-none ${
                      fieldErrors.beforeSituation
                        ? 'border-[#3B0764] ring-1 ring-[#3B0764]'
                        : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                    }`}
                  />
                </div>
                {fieldErrors.beforeSituation && (
                  <p role="alert" aria-live="polite" className="text-xs text-[#3B0764] font-semibold">
                    {fieldErrors.beforeSituation}
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="tem-outcome"
                  className="block text-xs font-semibold text-[var(--muted)]"
                >
                  Résultat constaté après l’accompagnement *
                </label>
                <div
                  key={fieldErrors.outcome ? `to-${shakeTick}` : 'to-ok'}
                  className={fieldErrors.outcome ? 'animate-shake-error' : ''}
                >
                  <textarea
                    id="tem-outcome"
                    rows={3}
                    maxLength={600}
                    value={outcome}
                    onChange={(e) => {
                      setOutcome(e.target.value);
                      if (fieldErrors.outcome) {
                        setFieldErrors((p) => ({ ...p, outcome: undefined }));
                      }
                    }}
                    aria-invalid={Boolean(fieldErrors.outcome)}
                    placeholder="Décrivez les améliorations obtenues..."
                    className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:outline-none ${
                      fieldErrors.outcome
                        ? 'border-[#3B0764] ring-1 ring-[#3B0764]'
                        : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                    }`}
                  />
                </div>
                {fieldErrors.outcome && (
                  <p role="alert" aria-live="polite" className="text-xs text-[#3B0764] font-semibold">
                    {fieldErrors.outcome}
                  </p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-medium text-[var(--muted)] mr-1">
                    Évaluation :
                  </span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} étoiles`}
                      className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center cursor-pointer"
                    >
                      <Star
                        className={`w-4 h-4 ${
                          star <= rating
                            ? 'fill-[var(--gold)] text-[var(--gold)]'
                            : 'text-[var(--muted)]'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-5 py-3 min-h-[44px] rounded-xl bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] text-xs font-semibold hover:bg-[var(--surface-3)] cursor-pointer disabled:opacity-50"
                >
                  {submitting ? 'Publication...' : 'Publier le témoignage'}
                </button>
              </div>

              {feedback && (
                <p className="text-xs text-[var(--gold-soft)] font-semibold">
                  {feedback}
                </p>
              )}
            </form>
          )}

          {!showForm && feedback && (
            <p className="text-sm text-[var(--gold-soft)] font-semibold">{feedback}</p>
          )}

          {/* Grille des témoignages */}
          <div className="flex items-center justify-between text-xs text-[var(--muted)]">
            <span>Retours affichés</span>
            <span className="font-mono font-semibold text-[var(--light)] tabular-nums inline-flex items-center gap-1">
              <NumberTicker value={allTestimonials.length} />
              <span>témoignage(s)</span>
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {allTestimonials.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx, 8) * 0.06,
                  ease: EASE_OUT,
                }}
              >
                <article className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] hover:border-[var(--hairline-strong)] hover:shadow-lg hover:shadow-[#5B21B6]/10 p-5 sm:p-7 h-full flex flex-col justify-between gap-5 sm:gap-6 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 text-xs text-[var(--muted)]">
                        <span className="font-semibold text-[var(--gold-soft)]">
                          {DOMAIN_LABELS[item.domain]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.displayDate ?? 'Témoignage vérifié'}</span>
                      </div>

                      <div
                        className="flex items-center gap-0.5"
                        aria-label={`${item.rating} sur 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, starIdx) => (
                          <Star
                            key={starIdx}
                            className="w-3.5 h-3.5 fill-[var(--gold)] text-[var(--gold)]"
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3 text-sm leading-relaxed">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--grey-stmt)] mb-1">
                          Situation initiale
                        </p>
                        <p className="text-[var(--muted)]">{item.beforeSituation}</p>
                      </div>
                      <div className="pt-3 border-t border-[var(--hairline)]">
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)] mb-1">
                          Résultat constaté
                        </p>
                        <p className="text-[var(--light)] font-medium">
                          {item.outcome}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--hairline)] flex items-center justify-between text-xs">
                    <span className="font-bold text-[var(--light)]">
                      {item.authorName}
                    </span>
                    <span className="text-[var(--muted)]">{item.city}</span>
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="consultation"
        nextPage="blog"
        onNavigatePage={onNavigatePage}
      />
    </div>
  );
}
