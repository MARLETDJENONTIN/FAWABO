import { type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Lock,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { CONSULTATION_OPTIONS } from '../data/catalog';
import {
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
} from '../lib/firebase';
import type {
  CartItem,
  ConsultationMode,
  ConsultationRecord,
  ConsultationStatus,
  ConsultationType,
  PageId,
} from '../types';
import { AnimatedAccordion } from './AnimatedAccordion';
import { CopyButton } from './CopyButton';
import { PageBottomNav, PageIntro } from './PageIntro';
import { SwipeToDeleteItem } from './SwipeToDeleteItem';
import {
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL,
  WhatsAppIcon,
} from './WhatsAppButton';

interface ConsultationStudioProps {
  user: User | null;
  authReady: boolean;
  preselectedType: ConsultationType;
  cartItems: CartItem[];
  onClearCart: () => void;
  onRemoveCartItem: (id: string) => void;
  onNavigatePage: (page: PageId) => void;
}

const TIME_SLOTS = ['07:00', '09:00', '11:00', '14:00', '16:00', '18:00'];

function getNext14Days(): { iso: string; label: string }[] {
  const days: { iso: string; label: string }[] = [];
  const base = new Date();
  for (let i = 1; i <= 14; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const iso = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
    days.push({ iso, label });
  }
  return days;
}

const STATUS_LABELS: Record<ConsultationStatus, string> = {
  en_attente: 'En attente',
  confirmee: 'Confirmée',
  terminee: 'Terminée',
  annulee: 'Annulée',
};

export function ConsultationStudio({
  user,
  authReady,
  preselectedType,
  cartItems,
  onClearCart,
  onRemoveCartItem,
  onNavigatePage,
}: ConsultationStudioProps) {
  const availableDates = useMemo(() => getNext14Days(), []);
  const isAdmin = isAdminUser(user);

  const [activeTab, setActiveTab] = useState<'reserver' | 'admin'>('reserver');

  const [consultationType, setConsultationType] =
    useState<ConsultationType>(preselectedType);
  const [mode, setMode] = useState<ConsultationMode>('en_ligne');
  const [appointmentDate, setAppointmentDate] = useState(
    availableDates[0]?.iso ?? '2026-12-16',
  );
  const [timeSlot, setTimeSlot] = useState('09:00');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [situationNotes, setSituationNotes] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<'name' | 'phone' | 'email' | 'notes', string>>
  >({});
  const [shakeTick, setShakeTick] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedReceipt, setConfirmedReceipt] =
    useState<ConsultationRecord | null>(null);
  const [emailNotice, setEmailNotice] = useState<{
    sent: boolean;
    configured: boolean;
    adminEmail: string;
    message?: string;
  } | null>(null);
  const [smtpStatus, setSmtpStatus] = useState<{
    configured: boolean;
    host: string;
    port: number;
    adminEmail: string;
  } | null>(null);

  const [adminConsultations, setAdminConsultations] = useState<
    ConsultationRecord[]
  >([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  useEffect(() => {
    setConsultationType(preselectedType);
  }, [preselectedType]);

  useEffect(() => {
    if (!isAdmin && activeTab === 'admin') {
      setActiveTab('reserver');
    }
  }, [isAdmin, activeTab]);

  const selectedConsultOption = useMemo(
    () =>
      CONSULTATION_OPTIONS.find((opt) => opt.id === consultationType) ??
      CONSULTATION_OPTIONS[0],
    [consultationType],
  );

  const loadAdminConsultations = useCallback(async () => {
    if (!authReady || !user || !isAdmin) {
      setAdminConsultations([]);
      return;
    }
    setLoadingAdmin(true);
    try {
      const q = query(
        collection(db, 'consultations'),
        orderBy('createdAt', 'desc'),
        limit(50),
      );
      const snap = await getDocs(q);
      const list = snap.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as ConsultationRecord,
      );
      setAdminConsultations(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'consultations');
    } finally {
      setLoadingAdmin(false);
    }
  }, [authReady, user, isAdmin]);

  const loadEmailStatus = useCallback(async () => {
    if (!authReady || !user || !isAdmin) {
      return;
    }
    try {
      const idToken = await user.getIdToken();
      const resp = await fetch('/api/email-status', {
        headers: { Authorization: `Bearer ${idToken}` },
      });
      if (resp.ok) {
        const data = (await resp.json()) as {
          configured: boolean;
          host: string;
          port: number;
          adminEmail: string;
        };
        setSmtpStatus(data);
      }
    } catch {
      // Ignore network status read failure
    }
  }, [authReady, user, isAdmin]);

  useEffect(() => {
    if (activeTab === 'admin' && isAdmin) {
      void loadAdminConsultations();
      void loadEmailStatus();
    }
  }, [activeTab, isAdmin, loadAdminConsultations, loadEmailStatus]);

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedPhone = clientPhone.trim();
    const trimmedBirth = birthDate.trim();
    const trimmedNotes = situationNotes.trim();

    const nextFieldErrors: Partial<
      Record<'name' | 'phone' | 'email' | 'notes', string>
    > = {};

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      nextFieldErrors.name =
        'Veuillez saisir votre nom complet (2 à 120 caractères).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextFieldErrors.email = 'Veuillez saisir une adresse email valide.';
    }
    if (trimmedPhone.length < 6 || trimmedPhone.length > 40) {
      nextFieldErrors.phone =
        'Veuillez saisir un numéro de téléphone ou WhatsApp valide.';
    }
    if (trimmedNotes.length < 10 || trimmedNotes.length > 2000) {
      nextFieldErrors.notes =
        'Veuillez décrire votre situation ou besoin (minimum 10 caractères).';
    }

    if (Object.keys(nextFieldErrors).length > 0) {
      setFieldErrors(nextFieldErrors);
      setShakeTick((prev) => prev + 1);
      setFormError('Veuillez corriger les champs signalés en rouge.');
      toast.error('Formulaire incomplet', {
        description: 'Vérifiez les champs indiqués en rouge.',
      });
      return;
    }

    setFieldErrors({});

    setSubmitting(true);
    try {
      const remediesList = cartItems
        .slice(0, 15)
        .map((item) => `${item.name} x${item.quantity}`.slice(0, 120));

      const docId = `cons_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 7)}`;
      const referenceCode = `FAW-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;

      const payload = {
        referenceCode,
        clientName: trimmedName,
        clientEmail: trimmedEmail,
        clientPhone: trimmedPhone,
        birthDate: trimmedBirth.slice(0, 20),
        consultationType,
        mode,
        appointmentDate,
        timeSlot,
        situationNotes: trimmedNotes,
        selectedRemedies: remediesList,
        status: 'en_attente' as const,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      try {
        await setDoc(doc(db, 'consultations', docId), payload);
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.CREATE,
          `consultations/${docId}`,
        );
      }

      try {
        const emailResp = await fetch('/api/send-consultation-emails', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            referenceCode,
            clientName: trimmedName,
            clientEmail: trimmedEmail,
            clientPhone: trimmedPhone,
            birthDate: trimmedBirth.slice(0, 20),
            consultationType,
            mode,
            appointmentDate,
            timeSlot,
            situationNotes: trimmedNotes,
            selectedRemedies: remediesList,
          }),
        });
        if (emailResp.ok) {
          const emailJson = (await emailResp.json()) as {
            sent: boolean;
            configured: boolean;
            adminEmail: string;
            message?: string;
          };
          setEmailNotice(emailJson);
        } else {
          setEmailNotice({
            sent: false,
            configured: true,
            adminEmail: 'contact@fawabo.com',
            message:
              'Votre demande est bien enregistrée, mais la confirmation par email n’a pas pu être expédiée immédiatement.',
          });
        }
      } catch {
        setEmailNotice({
          sent: false,
          configured: false,
          adminEmail: 'contact@fawabo.com',
          message:
            'Votre demande est bien enregistrée. Envoi email temporairement indisponible.',
        });
      }

      setConfirmedReceipt({
        id: docId,
        ...payload,
      });
      toast.success('Demande de rendez-vous enregistrée', {
        description: `Référence ${referenceCode}`,
      });
      onClearCart();
      setSituationNotes('');
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Impossible d’enregistrer votre demande pour le moment.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdminStatusChange = async (
    id: string,
    nextStatus: ConsultationStatus,
  ) => {
    try {
      await updateDoc(doc(db, 'consultations', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      toast.success('Statut mis à jour', {
        description: STATUS_LABELS[nextStatus],
      });
      await loadAdminConsultations();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `consultations/${id}`);
    }
  };

  return (
    <div className="bg-[var(--surface-1)] text-[var(--light)]">
      <PageIntro
        pageId="consultation"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Formules dédiées', value: '5 types de séances' },
          { label: 'Formats', value: 'En ligne · Sanctuaire' },
          { label: 'Honoraires', value: 'Discutés en privé' },
        ]}
      />

      {/* Présentation détaillée des 5 formules */}
      {!confirmedReceipt && activeTab === 'reserver' && (
        <section className="py-10 sm:py-12 border-b border-[var(--hairline)] bg-[var(--surface-1)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                Guide des Séances Privées
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
                Détail des 5 Formules de Consultation
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Sélectionnez la formule adaptée à votre situation : les points
                analysés et les éléments à préparer s’affichent ci-dessous. Le
                tarif se discute en privé avec Maître FAWABO.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {CONSULTATION_OPTIONS.map((opt) => {
                const isSelected = consultationType === opt.id;
                return (
                  <article
                    key={opt.id}
                    className={`rounded-2xl border p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all ${
                      isSelected
                        ? 'bg-[var(--accent)]/15/60 border-[var(--gold)] shadow-sm'
                        : 'bg-[var(--surface-2)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--gold-soft)]">
                          Tarif convenu en privé
                        </span>
                        <span className="font-mono text-[var(--muted)]">
                          {opt.duration}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[var(--light)]">
                        {opt.label}
                      </h3>

                      <p className="text-xs text-[var(--muted)] leading-relaxed">
                        {opt.summary}
                      </p>

                      <ul className="space-y-1.5 pt-2.5 border-t border-[var(--hairline)] text-xs text-[var(--light)]/85">
                        {opt.stepsIncluded.map((step) => (
                          <li key={step}>· {step}</li>
                        ))}
                      </ul>

                      <p className="text-[11px] text-[var(--muted)] pt-2 border-t border-[var(--hairline)]">
                        <strong className="text-[var(--light)]">À préparer :</strong>{' '}
                        {opt.toPrepare}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setConsultationType(opt.id);
                        document
                          .getElementById('consultation-form-anchor')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className={`w-full min-h-[44px] py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] border-[var(--gold)]'
                          : 'bg-[var(--surface-1)] text-[var(--light)] border-[var(--hairline)] hover:border-[var(--gold)]'
                      }`}
                    >
                      {isSelected
                        ? 'Formule sélectionnée ✓'
                        : 'Choisir cette formule'}
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section
        id="consultation-form-anchor"
        className="py-10 sm:py-14 lg:py-16 bg-[var(--surface-2)] text-[var(--light)]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          {/* En-tête + Bascule Admin uniquement si connecté en tant que Maître */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 sm:pb-6 border-b border-[var(--hairline)]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                Demande de Rendez-vous Directe
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--light)]">
                Planifier votre séance par formulaire
              </h2>
            </div>

            {isAdmin && (
              <div
                role="tablist"
                aria-label="Gestion des consultations"
                className="flex items-center gap-1 p-1 bg-[var(--surface-1)] rounded-xl border border-[var(--hairline)] w-full sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'reserver'}
                  onClick={() => setActiveTab('reserver')}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'reserver'
                      ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)]'
                      : 'text-[var(--muted)] hover:text-[var(--light)]'
                  }`}
                >
                  Formulaire Public
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'admin'}
                  onClick={() => setActiveTab('admin')}
                  className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeTab === 'admin'
                      ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)]'
                      : 'text-[var(--muted)] hover:text-[var(--light)]'
                  }`}
                >
                  Espace Maître
                </button>
              </div>
            )}
          </div>

          {/* FORMULAIRE DE RÉSERVATION DIRECT */}
          {activeTab === 'reserver' && (
            <>
              {confirmedReceipt ? (
                <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border)] p-5 sm:p-10 space-y-6 max-w-3xl mx-auto">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline)] pb-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--gold-soft)]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Demande de Rendez-vous Enregistrée</span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-bold text-[var(--light)]">
                        Récapitulatif de Votre Demande — Sanctuaire FAWABO
                      </h3>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-xs font-mono text-[var(--gold-soft)] font-semibold tabular-nums">
                          Référence : {confirmedReceipt.referenceCode}
                        </p>
                        <CopyButton
                          text={confirmedReceipt.referenceCode}
                          label="Copier"
                          copiedLabel="Copié"
                          showText
                          className="px-2.5 py-1 rounded-lg bg-[var(--accent)]/15 border border-[var(--hairline-strong)] text-[11px] font-semibold text-[var(--light)] hover:border-[var(--gold)]"
                        />
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[42px] rounded-lg border border-[var(--border)] bg-[var(--bg-card)] text-xs font-medium text-[#6D28D9] hover:border-[#6D28D9] cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Imprimer</span>
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                        Consultant
                      </p>
                      <p className="text-[var(--light)] font-bold">
                        {confirmedReceipt.clientName}
                      </p>
                      <p className="text-[var(--muted)]">
                        {confirmedReceipt.clientEmail}
                      </p>
                      <p className="text-[var(--muted)]">
                        {confirmedReceipt.clientPhone}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                        Rendez-vous souhaité
                      </p>
                      <p className="text-[var(--light)] font-bold">
                        {
                          CONSULTATION_OPTIONS.find(
                            (o) => o.id === confirmedReceipt.consultationType,
                          )?.label
                        }
                      </p>
                      <p className="font-mono text-[var(--gold-soft)] font-semibold tabular-nums">
                        {confirmedReceipt.appointmentDate} ·{' '}
                        {confirmedReceipt.timeSlot}
                      </p>
                      <p className="text-[var(--muted)]">
                        {confirmedReceipt.mode === 'en_ligne'
                          ? 'En ligne (Vidéo / WhatsApp privé)'
                          : 'En présentiel au Sanctuaire'}
                      </p>
                    </div>
                  </div>

                  {confirmedReceipt.selectedRemedies.length > 0 && (
                    <div className="pt-4 border-t border-[var(--hairline)] space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                        Préparations &amp; Remèdes Demandés
                      </p>
                      <ul className="space-y-1 text-sm text-[var(--light)]/85">
                        {confirmedReceipt.selectedRemedies.map((rem) => (
                          <li key={rem}>· {rem}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {emailNotice && (
                    <div
                      className={`rounded-xl border p-4 text-xs leading-relaxed ${
                        emailNotice.sent
                          ? 'bg-[var(--accent)]/15 border-[var(--gold)] text-[var(--light)]'
                          : 'bg-[var(--surface-2)] border-[var(--hairline)] text-[var(--muted)]'
                      }`}
                    >
                      {emailNotice.sent ? (
                        <p>
                          Confirmation envoyée par email à{' '}
                          <strong className="font-semibold">
                            {confirmedReceipt.clientEmail}
                          </strong>{' '}
                          et notification transmise à{' '}
                          <strong className="font-semibold">
                            {emailNotice.adminEmail}
                          </strong>
                          .
                        </p>
                      ) : (
                        <p>
                          {emailNotice.message ??
                            'Votre demande de rendez-vous a bien été enregistrée.'}
                        </p>
                      )}
                    </div>
                  )}

                  <div className="pt-4 border-t border-[var(--hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                        Honoraires &amp; Modalités
                      </p>
                      <p className="text-sm font-bold text-[var(--light)] mt-1">
                        À discuter directement en privé avec Maître FAWABO
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setConfirmedReceipt(null)}
                      className="px-6 py-2.5 min-h-[42px] rounded-lg bg-[#6D28D9] text-white text-xs font-medium hover:bg-[#5B21B6] cursor-pointer w-full sm:w-auto text-center"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmitBooking}
                  className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start"
                >
                  {/* Colonne gauche : Formulaire Consultation + Créneau */}
                  <div className="lg:col-span-7 space-y-7 sm:space-y-8 bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] shadow-sm p-4 sm:p-8">
                    {/* Étape 1 : Type de consultation */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--light)]">
                          01. Nature de la consultation
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[var(--gold-soft)] tabular-nums shrink-0">
                          {selectedConsultOption.duration}
                        </span>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-3">
                        {CONSULTATION_OPTIONS.map((opt) => {
                          const selected = consultationType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setConsultationType(opt.id)}
                              className={`text-left p-3.5 sm:p-4 min-h-[44px] rounded-xl border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[var(--accent)]/15 border-[var(--gold)]'
                                  : 'bg-[var(--surface-2)] border-[var(--hairline)] hover:border-[var(--hairline-strong)]'
                              }`}
                            >
                              <span className="text-sm font-bold text-[var(--light)] block">
                                {opt.label}
                              </span>
                              <p className="font-mono text-xs text-[var(--gold-soft)] font-semibold mt-1.5 tabular-nums">
                                {opt.duration}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">
                        {selectedConsultOption.summary}
                      </p>
                    </div>

                    {/* Étape 2 : Date, Heure & Format */}
                    <div className="pt-6 border-t border-[var(--hairline)] space-y-4">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--light)]">
                        02. Date &amp; créneau de rendez-vous
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="consult-mode"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Mode de séance
                          </label>
                          <select
                            id="consult-mode"
                            value={mode}
                            onChange={(e) =>
                              setMode(e.target.value as ConsultationMode)
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:border-[var(--gold)] focus:outline-none"
                          >
                            <option value="en_ligne">
                              En ligne (Appel vidéo ou WhatsApp privé)
                            </option>
                            <option value="presentiel">
                              En présentiel (Au Sanctuaire FAWABO)
                            </option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="consult-date"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Date souhaitée
                          </label>
                          <div className="relative">
                            <Calendar className="w-4 h-4 text-[var(--gold-soft)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              id="consult-date"
                              value={appointmentDate}
                              onChange={(e) =>
                                setAppointmentDate(e.target.value)
                              }
                              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] focus:bg-[var(--surface-1)] focus:border-[var(--gold)] focus:outline-none"
                            >
                              {availableDates.map((d) => (
                                <option key={d.iso} value={d.iso}>
                                  {d.label} ({d.iso})
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <span className="block text-xs font-semibold text-[var(--muted)]">
                          Créneau horaire disponible (07h–19h · GMT / UTC+1)
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`min-h-[44px] py-2.5 px-2 rounded-xl border font-mono text-xs tabular-nums transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                                timeSlot === slot
                                  ? 'bg-[var(--surface-2)] text-[var(--light)] border border-[var(--hairline-strong)] border-[var(--gold)] font-semibold'
                                  : 'bg-[var(--surface-2)] text-[var(--light)] border-[var(--hairline)] hover:border-[var(--gold)]'
                              }`}
                            >
                              <Clock className="w-3 h-3" />
                              <span>{slot}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Étape 3 : Coordonnées confidentielles */}
                    <div className="pt-6 border-t border-[var(--hairline)] space-y-4">
                      <h3 className="text-lg sm:text-xl font-bold text-[var(--light)]">
                        03. Vos coordonnées confidentielles
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-name"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Nom et prénoms complets *
                          </label>
                          <div
                            key={fieldErrors.name ? `name-err-${shakeTick}` : 'name-ok'}
                            className={fieldErrors.name ? 'animate-shake-error' : ''}
                          >
                            <input
                              id="client-name"
                              type="text"
                              maxLength={120}
                              value={clientName}
                              onChange={(e) => {
                                setClientName(e.target.value);
                                if (fieldErrors.name) {
                                  setFieldErrors((prev) => ({ ...prev, name: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(fieldErrors.name)}
                              placeholder="Ex. Kouassi Koffi"
                              className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:bg-[var(--surface-1)] focus:outline-none ${
                                fieldErrors.name
                                  ? 'border-[#1A1033] ring-1 ring-[#1A1033]'
                                  : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                              }`}
                            />
                          </div>
                          {fieldErrors.name && (
                            <p
                              role="alert"
                              aria-live="polite"
                              className="text-xs text-[var(--text)] font-semibold"
                            >
                              {fieldErrors.name}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-phone"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Téléphone / WhatsApp *
                          </label>
                          <div
                            key={fieldErrors.phone ? `phone-err-${shakeTick}` : 'phone-ok'}
                            className={fieldErrors.phone ? 'animate-shake-error' : ''}
                          >
                            <input
                              id="client-phone"
                              type="tel"
                              maxLength={40}
                              value={clientPhone}
                              onChange={(e) => {
                                setClientPhone(e.target.value);
                                if (fieldErrors.phone) {
                                  setFieldErrors((prev) => ({ ...prev, phone: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(fieldErrors.phone)}
                              placeholder="+229 01 00 00 00 00"
                              className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:bg-[var(--surface-1)] focus:outline-none ${
                                fieldErrors.phone
                                  ? 'border-[#1A1033] ring-1 ring-[#1A1033]'
                                  : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                              }`}
                            />
                          </div>
                          {fieldErrors.phone && (
                            <p
                              role="alert"
                              aria-live="polite"
                              className="text-xs text-[var(--text)] font-semibold"
                            >
                              {fieldErrors.phone}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-email"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Adresse email *
                          </label>
                          <div
                            key={fieldErrors.email ? `email-err-${shakeTick}` : 'email-ok'}
                            className={fieldErrors.email ? 'animate-shake-error' : ''}
                          >
                            <input
                              id="client-email"
                              type="email"
                              maxLength={160}
                              value={clientEmail}
                              onChange={(e) => {
                                setClientEmail(e.target.value);
                                if (fieldErrors.email) {
                                  setFieldErrors((prev) => ({ ...prev, email: undefined }));
                                }
                              }}
                              aria-invalid={Boolean(fieldErrors.email)}
                              placeholder="nom@exemple.com"
                              className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:bg-[var(--surface-1)] focus:outline-none ${
                                fieldErrors.email
                                  ? 'border-[#1A1033] ring-1 ring-[#1A1033]'
                                  : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                              }`}
                            />
                          </div>
                          {fieldErrors.email && (
                            <p
                              role="alert"
                              aria-live="polite"
                              className="text-xs text-[var(--text)] font-semibold"
                            >
                              {fieldErrors.email}
                            </p>
                          )}
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-birth"
                            className="block text-xs font-semibold text-[var(--muted)]"
                          >
                            Date de naissance (optionnel)
                          </label>
                          <input
                            id="client-birth"
                            type="text"
                            maxLength={20}
                            value={birthDate}
                            onChange={(e) => setBirthDate(e.target.value)}
                            placeholder="JJ/MM/AAAA"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--hairline)] text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:bg-[var(--surface-1)] focus:border-[var(--gold)] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="situation-notes"
                          className="block text-xs font-semibold text-[var(--muted)]"
                        >
                          Exposé de votre situation, prénoms ou symptômes *
                        </label>
                        <div
                          key={fieldErrors.notes ? `notes-err-${shakeTick}` : 'notes-ok'}
                          className={fieldErrors.notes ? 'animate-shake-error' : ''}
                        >
                          <textarea
                            id="situation-notes"
                            rows={4}
                            maxLength={2000}
                            value={situationNotes}
                            onChange={(e) => {
                              setSituationNotes(e.target.value);
                              if (fieldErrors.notes) {
                                setFieldErrors((prev) => ({ ...prev, notes: undefined }));
                              }
                            }}
                            aria-invalid={Boolean(fieldErrors.notes)}
                            placeholder="Décrivez librement ce que vous traversez, vos attentes ou les préparations souhaitées..."
                            className={`w-full px-3.5 py-2.5 rounded-xl bg-[var(--surface-2)] border text-base sm:text-sm text-[var(--light)] placeholder:text-[var(--grey-stmt)] focus:bg-[var(--surface-1)] focus:outline-none ${
                              fieldErrors.notes
                                ? 'border-[#1A1033] ring-1 ring-[#1A1033]'
                                : 'border-[var(--hairline)] focus:border-[var(--gold)]'
                            }`}
                          />
                        </div>
                        {fieldErrors.notes && (
                          <p
                            role="alert"
                            aria-live="polite"
                            className="text-xs text-[var(--text)] font-semibold"
                          >
                            {fieldErrors.notes}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Colonne droite : Récapitulatif & Envoi de la demande */}
                  <div className="lg:col-span-5 bg-[var(--bg-card)] rounded-xl border border-[var(--border)] p-4 sm:p-8 space-y-6 lg:sticky lg:top-24">
                    <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-4">
                      <div>
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--light)]">
                          04. Récapitulatif &amp; Envoi
                        </h3>
                        <p className="text-xs text-[var(--muted)] mt-0.5">
                          Confirmation par email immédiate
                        </p>
                      </div>
                      <ShieldCheck className="w-5 h-5 text-[var(--gold-soft)]" />
                    </div>

                    {/* Récapitulatif de la demande */}
                    <div className="space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[var(--light)] font-semibold">
                          {selectedConsultOption.label}
                        </span>
                        <span className="font-mono text-xs font-semibold text-[var(--gold-soft)] tabular-nums shrink-0">
                          {selectedConsultOption.duration}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                        <span>Créneau souhaité</span>
                        <span className="font-mono font-medium text-[var(--light)] tabular-nums">
                          {appointmentDate} · {timeSlot}
                        </span>
                      </div>

                      <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                        <span>Format</span>
                        <span className="font-medium text-[var(--light)]">
                          {mode === 'en_ligne'
                            ? 'En ligne (Vidéo / WhatsApp)'
                            : 'Au Sanctuaire'}
                        </span>
                      </div>

                      {cartItems.length > 0 && (
                        <div className="pt-3 border-t border-[var(--hairline)] space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                            Préparations jointes ({cartItems.length}) :
                          </p>
                          <AnimatePresence initial={false}>
                            {cartItems.map((item) => (
                              <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 6 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.22 }}
                              >
                                <SwipeToDeleteItem
                                  onDelete={() => onRemoveCartItem(item.id)}
                                  deleteLabel="Retirer"
                                >
                                  <div className="flex items-center justify-between gap-2 text-xs text-[var(--light)]/85 bg-[var(--surface-2)] border border-[var(--hairline)] rounded-xl px-3 py-2.5">
                                    <span className="truncate font-medium">
                                      {item.name} × {item.quantity}
                                    </span>
                                    <button
                                      type="button"
                                      onClick={() => onRemoveCartItem(item.id)}
                                      className="text-[var(--muted)] hover:text-[var(--text)] font-semibold cursor-pointer shrink-0"
                                    >
                                      Retirer
                                    </button>
                                  </div>
                                </SwipeToDeleteItem>
                              </motion.div>
                            ))}
                          </AnimatePresence>
                        </div>
                      )}
                    </div>

                    <div className="rounded-xl bg-[var(--accent)]/15 border border-[var(--gold)] p-4 space-y-1.5">
                      <p className="text-xs font-bold text-[var(--light)]">
                        Tarif discuté en privé avec le spiritualiste
                      </p>
                      <p className="text-xs text-[var(--light)]/85 leading-relaxed">
                        Aucun paiement en ligne : le prix et les modalités
                        seront discutés directement en privé avec Maître FAWABO
                        lors de votre échange.
                      </p>
                    </div>

                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-[var(--red-bg)] border border-[#1A1033] text-xs text-[var(--text)] font-semibold"
                      >
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full min-h-[48px] py-3 px-6 rounded-lg bg-[#6D28D9] text-white text-sm font-medium hover:bg-[#5B21B6] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {submitting
                        ? 'Enregistrement et envoi...'
                        : 'Envoyer ma demande de rendez-vous'}
                    </button>

                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] py-2.5 px-5 rounded-lg border border-[#6D28D9]/35 text-[#6D28D9] text-xs sm:text-sm font-bold hover:bg-[var(--red-bg)] transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <WhatsAppIcon className="w-4 h-4 shrink-0" />
                      <span>Écrire sur WhatsApp : {WHATSAPP_NUMBER_DISPLAY}</span>
                    </a>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-[var(--muted)] text-center">
                      <Lock className="w-3 h-3 text-[var(--gold-soft)] shrink-0" />
                      <span>
                        Sans création de compte · Confirmation envoyée par
                        e-mail
                      </span>
                    </p>
                  </div>
                </form>
              )}
            </>
          )}

          {/* ONGLET ADMIN : ESPACE MAÎTRE */}
          {activeTab === 'admin' && isAdmin && (
            <div className="bg-[var(--surface-1)] rounded-2xl border border-[var(--hairline)] p-4 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--light)]">
                    Registre des Demandes — Maître FAWABO
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-1">
                    Suivi des rendez-vous et demandes de préparations reçues par
                    formulaire
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void loadAdminConsultations();
                    void loadEmailStatus();
                  }}
                  className="px-4 py-2.5 min-h-[40px] rounded-xl text-xs font-semibold bg-[var(--surface-2)] border border-[var(--hairline)] text-[var(--light)] hover:border-[var(--gold)] cursor-pointer"
                >
                  Actualiser
                </button>
              </div>

              {smtpStatus && (
                <div
                  className={`rounded-xl border p-4 text-xs flex flex-wrap items-center justify-between gap-2 ${
                    smtpStatus.configured
                      ? 'bg-[var(--accent)]/15 border-[var(--gold)] text-[var(--light)]'
                      : 'bg-[var(--surface-2)] border-[var(--hairline)] text-[var(--light)]/85'
                  }`}
                >
                  <span>
                    Messagerie Hostinger ({smtpStatus.host}:{smtpStatus.port} →{' '}
                    <strong>{smtpStatus.adminEmail}</strong>) :{' '}
                    <strong>
                      {smtpStatus.configured
                        ? 'Active et prête pour les notifications'
                        : 'En attente de SMTP_USER et SMTP_PASS dans les Secrets'}
                    </strong>
                  </span>
                </div>
              )}

              {loadingAdmin ? (
                <p className="text-sm text-[var(--muted)] py-6">Chargement...</p>
              ) : adminConsultations.length === 0 ? (
                <p className="text-sm text-[var(--muted)] py-6">
                  Aucune demande enregistrée pour le moment.
                </p>
              ) : (
                <div className="space-y-4">
                  {adminConsultations.map((c) => (
                    <div
                      key={c.id}
                      className="bg-[var(--surface-2)] rounded-xl border border-[var(--hairline)] p-4 sm:p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-[var(--muted)] flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[var(--gold-soft)] font-semibold">
                            {c.referenceCode}
                          </span>
                          <CopyButton
                            text={`${c.referenceCode} — ${c.clientName} (${c.clientPhone} / ${c.clientEmail})`}
                            ariaLabel={`Copier la référence ${c.referenceCode}`}
                            className="p-1 rounded-md border border-[var(--hairline)] bg-[var(--surface-1)] text-[var(--muted)] hover:text-[var(--light)] hover:border-[var(--gold)]"
                          />
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[var(--light)]">
                            {c.clientName}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{c.clientPhone}</span>
                          <span aria-hidden="true">·</span>
                          <span>{c.clientEmail}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {c.appointmentDate} {c.timeSlot}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Statut pour ${c.clientName}`}
                            value={c.status}
                            onChange={(e) =>
                              void handleAdminStatusChange(
                                c.id,
                                e.target.value as ConsultationStatus,
                              )
                            }
                            className="px-2.5 py-1.5 min-h-[38px] rounded-lg bg-[var(--surface-1)] border border-[var(--hairline)] text-base sm:text-xs text-[var(--light)]"
                          >
                            {(
                              Object.keys(STATUS_LABELS) as ConsultationStatus[]
                            ).map((st) => (
                              <option key={st} value={st}>
                                {STATUS_LABELS[st]}
                              </option>
                            ))}
                          </select>
                          <span className="text-xs font-semibold text-[var(--gold-soft)]">
                            Tarif en privé
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-[var(--light)]">
                        {c.situationNotes}
                      </p>
                      {c.selectedRemedies.length > 0 && (
                        <p className="text-xs text-[var(--muted)]">
                          Préparations : {c.selectedRemedies.join(' · ')}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* FAQ Accordéon sur la réservation */}
          <div className="pt-8 border-t border-[var(--hairline)] space-y-5 max-w-4xl">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--gold-soft)]">
                Questions Fréquentes
              </p>
              <h3 className="text-2xl font-extrabold text-[var(--light)]">
                Avant d’envoyer votre demande
              </h3>
            </div>
            <AnimatedAccordion
              defaultOpenIndex={0}
              items={[
                {
                  question: 'Dois-je créer un compte ou payer en ligne ?',
                  answer:
                    'Non. Il suffit de remplir le formulaire ci-dessus sans aucune inscription ni carte bancaire. Les honoraires sont discutés directement en privé avec Maître FAWABO.',
                },
                {
                  question: 'Vais-je recevoir une confirmation immédiate ?',
                  answer:
                    'Oui, un e-mail récapitulatif contenant votre numéro de référence est envoyé à votre adresse ainsi qu’au secrétariat du sanctuaire (contact@fawabo.com).',
                },
                {
                  question: 'Mes informations personnelles restent-elles confidentielles ?',
                  answer:
                    'Absolument. Seul Maître FAWABO a accès au contenu de votre demande ; aucune coordonnée n’est affichée publiquement.',
                },
              ]}
            />
          </div>
        </div>
      </section>

      <PageBottomNav
        prevPage="amour"
        nextPage="temoignages"
        onNavigatePage={onNavigatePage}
        ctaLabel="Voir les témoignages vérifiés"
        onPrimaryCta={() => onNavigatePage('temoignages')}
      />
    </div>
  );
}
