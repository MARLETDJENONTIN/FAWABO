import { type User } from 'firebase/auth';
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
import { DEFAULT_TESTIMONIALS, DOMAIN_LABELS } from '../data/catalog';
import {
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
} from '../lib/firebase';
import type { TestimonialDomain, TestimonialRecord } from '../types';

interface TestimonialsSectionProps {
  user: User | null;
}

const SAVARRA_EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

export function TestimonialsSection({ user }: TestimonialsSectionProps) {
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

  useEffect(() => {
    if (user?.displayName && !authorName) {
      setAuthorName(user.displayName);
    }
  }, [user, authorName]);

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

  const allTestimonials = useMemo(() => {
    const merged = [...remoteItems, ...DEFAULT_TESTIMONIALS];
    return filter === 'all'
      ? merged
      : merged.filter((item) => item.domain === filter);
  }, [remoteItems, filter]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    const cleanName = authorName.trim();
    const cleanCity = city.trim();
    const cleanBefore = beforeSituation.trim();
    const cleanOutcome = outcome.trim();

    if (cleanName.length < 2 || cleanName.length > 80) {
      setFeedback('Nom requis (2 à 80 caractères).');
      return;
    }
    if (cleanCity.length < 2 || cleanCity.length > 80) {
      setFeedback('Ville ou pays requis (2 à 80 caractères).');
      return;
    }
    if (cleanBefore.length < 10 || cleanBefore.length > 400) {
      setFeedback('Situation initiale requise (10 à 400 caractères).');
      return;
    }
    if (cleanOutcome.length < 10 || cleanOutcome.length > 600) {
      setFeedback('Résultat constaté requis (10 à 600 caractères).');
      return;
    }

    setSubmitting(true);
    try {
      let currentUser = user;
      if (!currentUser) {
        currentUser = await signInWithGoogle();
      }
      if (!currentUser.emailVerified) {
        setFeedback('Votre compte Google doit être vérifié.');
        setSubmitting(false);
        return;
      }

      const id = `tem_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const payload = {
        authorUid: currentUser.uid,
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
    <section
      id="temoignages"
      className="py-20 lg:py-28 bg-[#ffffff] text-[#141216] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: SAVARRA_EASE }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <p className="lbl text-[11px] text-[#8A621E]">
              Paroles &amp; Retours Vérifiés
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141216] leading-[0.95]">
              Ils ont retrouvé la paix, la santé et l’équilibre
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Chaque témoignage relate une situation vécue avant l’intervention
              de Maître FAWABO et le changement concret observé après le travail
              spirituel ou la cure traditionnelle.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="lbl text-[11px] px-6 py-3 rounded-full border border-stone-300 text-[#141216] hover:bg-[#141216] hover:text-white hover:border-[#141216] transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start lg:self-auto"
          >
            {showForm ? 'Fermer le formulaire' : 'Partager votre témoignage'}
          </button>
        </motion.div>

        {/* Formulaire d'ajout de témoignage */}
        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8 space-y-5 max-w-3xl"
          >
            <h3 className="font-serif text-3xl font-semibold text-[#141216]">
              Publier un retour d’expérience
            </h3>

            <div className="grid sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="tem-name"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Prénom ou nom affiché *
                </label>
                <input
                  id="tem-name"
                  type="text"
                  required
                  maxLength={80}
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="Ex. Aminata B."
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="tem-city"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Ville &amp; pays *
                </label>
                <input
                  id="tem-city"
                  type="text"
                  required
                  maxLength={80}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex. Lomé, Togo"
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="tem-domain"
                  className="block text-xs text-stone-600 font-medium"
                >
                  Domaine concerné *
                </label>
                <select
                  id="tem-domain"
                  value={domain}
                  onChange={(e) =>
                    setDomain(e.target.value as TestimonialDomain)
                  }
                  className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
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
                className="block text-xs text-stone-600 font-medium"
              >
                Situation avant votre démarche *
              </label>
              <textarea
                id="tem-before"
                rows={2}
                required
                maxLength={400}
                value={beforeSituation}
                onChange={(e) => setBeforeSituation(e.target.value)}
                placeholder="Expliquez brièvement la difficulté que vous rencontriez..."
                className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="tem-outcome"
                className="block text-xs text-stone-600 font-medium"
              >
                Résultat constaté après l’accompagnement *
              </label>
              <textarea
                id="tem-outcome"
                rows={3}
                required
                maxLength={600}
                value={outcome}
                onChange={(e) => setOutcome(e.target.value)}
                placeholder="Décrivez les améliorations obtenues..."
                className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-stone-600">Évaluation :</span>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`${star} étoiles`}
                    className="p-1 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        star <= rating
                          ? 'fill-[#B88B3E] text-[#B88B3E]'
                          : 'text-stone-300'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="lbl text-[11px] px-5 py-3 bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer disabled:opacity-50"
              >
                {submitting
                  ? 'Publication...'
                  : user
                    ? 'Publier le témoignage'
                    : 'Se connecter avec Google & Publier'}
              </button>
            </div>

            {feedback && (
              <p className="text-xs text-[#8A621E] font-medium">{feedback}</p>
            )}
          </form>
        )}

        {!showForm && feedback && (
          <p className="text-sm text-[#8A621E] font-medium">{feedback}</p>
        )}

        {/* Filtres par domaine */}
        <div
          role="tablist"
          aria-label="Filtrer les témoignages par domaine"
          className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF9F7] border border-stone-200"
        >
          {(
            [
              { id: 'all', label: 'Tous les domaines' },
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
                className={`relative px-3.5 py-2 lbl text-[11px] transition-colors cursor-pointer ${
                  active
                    ? 'text-white'
                    : 'text-stone-600 hover:text-[#141216]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="testimonial-tab-active"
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

        {/* Grille des témoignages */}
        <div className="grid md:grid-cols-2 gap-6">
          {allTestimonials.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: SAVARRA_EASE }}
            >
              <article className="bg-[#FAF9F7] border border-stone-200 hover:border-[#8A621E]/50 p-6 sm:p-7 h-full flex flex-col justify-between gap-6 transition-colors">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="lbl text-[11px] text-[#8A621E]">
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
                          className="w-3.5 h-3.5 fill-[#B88B3E] text-[#B88B3E]"
                        />
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 text-sm leading-relaxed">
                    <div>
                      <p className="lbl text-[11px] text-stone-500 mb-1">
                        Situation initiale
                      </p>
                      <p className="text-stone-600">{item.beforeSituation}</p>
                    </div>
                    <div className="pt-3 border-t border-stone-200">
                      <p className="lbl text-[11px] text-[#8A621E] mb-1">
                        Résultat constaté
                      </p>
                      <p className="text-[#141216] font-medium">{item.outcome}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#141216]">
                    {item.authorName}
                  </span>
                  <span className="text-stone-500">{item.city}</span>
                </div>
              </article>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
