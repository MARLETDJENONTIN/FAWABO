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
  where,
} from 'firebase/firestore';
import {
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  Lock,
  Printer,
  ShieldCheck,
  Smartphone,
  UserCheck,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CONSULTATION_OPTIONS,
  formatEurApprox,
  formatFcfa,
} from '../data/catalog';
import {
  db,
  handleFirestoreError,
  isAdminUser,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import type {
  CartItem,
  ConsultationMode,
  ConsultationRecord,
  ConsultationStatus,
  ConsultationType,
  PaymentMethod,
} from '../types';

interface ConsultationStudioProps {
  user: User | null;
  authReady: boolean;
  preselectedType: ConsultationType;
  cartItems: CartItem[];
  onClearCart: () => void;
  onRemoveCartItem: (id: string) => void;
}

const TIME_SLOTS = ['09:00', '10:30', '14:00', '16:00', '18:30', '20:00'];

const MOBILE_OPERATORS = [
  'Orange Money',
  'MTN Mobile Money',
  'Wave',
  'Moov Money',
];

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

function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length >= 3) {
    return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  }
  return digits;
}

export function ConsultationStudio({
  user,
  authReady,
  preselectedType,
  cartItems,
  onClearCart,
  onRemoveCartItem,
}: ConsultationStudioProps) {
  const availableDates = useMemo(() => getNext14Days(), []);
  const isAdmin = isAdminUser(user);

  const [activeTab, setActiveTab] = useState<'reserver' | 'historique' | 'admin'>(
    'reserver',
  );

  const [consultationType, setConsultationType] =
    useState<ConsultationType>(preselectedType);
  const [mode, setMode] = useState<ConsultationMode>('en_ligne');
  const [appointmentDate, setAppointmentDate] = useState(
    availableDates[0]?.iso ?? '2026-12-16',
  );
  const [timeSlot, setTimeSlot] = useState('10:30');
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [situationNotes, setSituationNotes] = useState('');

  const [paymentMethod, setPaymentMethod] =
    useState<PaymentMethod>('mobile_money');
  const [mobileOperator, setMobileOperator] = useState(MOBILE_OPERATORS[0]);
  const [mobileNumber, setMobileNumber] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedReceipt, setConfirmedReceipt] =
    useState<ConsultationRecord | null>(null);

  const [myConsultations, setMyConsultations] = useState<ConsultationRecord[]>(
    [],
  );
  const [adminConsultations, setAdminConsultations] = useState<
    ConsultationRecord[]
  >([]);
  const [loadingHistory, setLoadingHistory] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    setConsultationType(preselectedType);
  }, [preselectedType]);

  useEffect(() => {
    if (user) {
      if (!clientName && user.displayName) setClientName(user.displayName);
      if (!clientEmail && user.email) setClientEmail(user.email);
      if (!paypalEmail && user.email) setPaypalEmail(user.email);
    }
  }, [user, clientName, clientEmail, paypalEmail]);

  const selectedConsultOption = useMemo(
    () =>
      CONSULTATION_OPTIONS.find((opt) => opt.id === consultationType) ??
      CONSULTATION_OPTIONS[0],
    [consultationType],
  );

  const remediesTotalFcfa = useMemo(
    () =>
      cartItems.reduce((sum, item) => sum + item.priceFcfa * item.quantity, 0),
    [cartItems],
  );

  const grandTotalFcfa = selectedConsultOption.priceFcfa + remediesTotalFcfa;

  const loadMyConsultations = useCallback(async () => {
    if (!authReady || !user) {
      setMyConsultations([]);
      return;
    }
    setLoadingHistory(true);
    try {
      const q = query(
        collection(db, 'consultations'),
        where('userId', '==', user.uid),
        limit(50),
      );
      const snap = await getDocs(q);
      const list = snap.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as ConsultationRecord,
      );
      list.sort((a, b) =>
        b.appointmentDate.localeCompare(a.appointmentDate),
      );
      setMyConsultations(list);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'consultations');
    } finally {
      setLoadingHistory(false);
    }
  }, [authReady, user]);

  const loadAdminConsultations = useCallback(async () => {
    if (!authReady || !user || !isAdmin) {
      setAdminConsultations([]);
      return;
    }
    setLoadingHistory(true);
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
      setLoadingHistory(false);
    }
  }, [authReady, user, isAdmin]);

  useEffect(() => {
    if (activeTab === 'historique' && user) {
      void loadMyConsultations();
    } else if (activeTab === 'admin' && isAdmin) {
      void loadAdminConsultations();
    }
  }, [activeTab, user, isAdmin, loadMyConsultations, loadAdminConsultations]);

  const handleGoogleLogin = async () => {
    setFormError(null);
    setAuthBusy(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Connexion Google interrompue. Veuillez réessayer.',
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = clientName.trim();
    const trimmedEmail = clientEmail.trim();
    const trimmedPhone = clientPhone.trim();
    const trimmedBirth = birthDate.trim();
    const trimmedNotes = situationNotes.trim();

    if (trimmedName.length < 2 || trimmedName.length > 120) {
      setFormError('Veuillez saisir votre nom complet (2 à 120 caractères).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Veuillez saisir une adresse email valide.');
      return;
    }
    if (trimmedPhone.length < 6 || trimmedPhone.length > 40) {
      setFormError('Veuillez saisir un numéro de téléphone ou WhatsApp valide.');
      return;
    }
    if (trimmedNotes.length < 10 || trimmedNotes.length > 2000) {
      setFormError(
        'Veuillez décrire votre situation ou besoin (minimum 10 caractères).',
      );
      return;
    }

    let providerLabel = '';
    if (paymentMethod === 'carte_bancaire') {
      const digits = cardNumber.replace(/\D/g, '');
      if (cardHolder.trim().length < 2) {
        setFormError('Veuillez indiquer le nom figurant sur la carte.');
        return;
      }
      if (digits.length < 13 || digits.length > 16) {
        setFormError('Veuillez saisir un numéro de carte bancaire valide.');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardExpiry)) {
        setFormError('Veuillez saisir une date d’expiration au format MM/AA.');
        return;
      }
      if (!/^\d{3,4}$/.test(cardCvc.trim())) {
        setFormError('Veuillez saisir un code CVC valide (3 ou 4 chiffres).');
        return;
      }
      providerLabel = `Carte Bancaire (•••• ${digits.slice(-4)})`;
    } else if (paymentMethod === 'mobile_money') {
      if (mobileNumber.trim().length < 6) {
        setFormError('Veuillez saisir votre numéro Mobile Money.');
        return;
      }
      providerLabel = `${mobileOperator} (${mobileNumber.trim().slice(0, 20)})`;
    } else {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(paypalEmail.trim())) {
        setFormError('Veuillez saisir votre email PayPal.');
        return;
      }
      providerLabel = `PayPal (${paypalEmail.trim().slice(0, 40)})`;
    }

    setSubmitting(true);
    try {
      let currentUser = user;
      if (!currentUser) {
        currentUser = await signInWithGoogle();
      }
      if (!currentUser.emailVerified) {
        setFormError(
          'Votre adresse Google doit être vérifiée pour enregistrer un dossier confidentiel.',
        );
        setSubmitting(false);
        return;
      }

      const remediesList = cartItems
        .slice(0, 15)
        .map((item) => `${item.name} x${item.quantity}`.slice(0, 120));

      const docId = `cons_${Date.now()}_${Math.random()
        .toString(36)
        .slice(2, 7)}`;
      const paymentRef = `FAW-${Date.now().toString(36).toUpperCase()}-${Math.random()
        .toString(36)
        .slice(2, 6)
        .toUpperCase()}`;

      const payload = {
        userId: currentUser.uid,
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
        totalAmountFcfa: grandTotalFcfa,
        paymentMethod,
        paymentProvider: providerLabel.slice(0, 60),
        paymentReference: paymentRef,
        paymentStatus: 'paye' as const,
        status: 'confirmee' as const,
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

      setConfirmedReceipt({
        id: docId,
        ...payload,
      });
      onClearCart();
      setSituationNotes('');
      void loadMyConsultations();
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : 'Impossible de finaliser la réservation pour le moment.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancelConsultation = async (id: string) => {
    try {
      await updateDoc(doc(db, 'consultations', id), {
        status: 'annulee',
        updatedAt: serverTimestamp(),
      });
      await loadMyConsultations();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `consultations/${id}`);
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
      await loadAdminConsultations();
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `consultations/${id}`);
    }
  };

  return (
    <section
      id="consultation"
      className="py-20 lg:py-28 bg-[#ffffff] text-[#141216] border-t border-stone-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* En-tête + Navigation d'onglets */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="lbl text-[11px] text-[#8A621E]">
              Consultations Privées · Paiement Sécurisé
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#141216] leading-[0.95]">
              Prenez rendez-vous en ligne avec Maître FAWABO
            </h2>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Choisissez votre domaine spirituel, réservez votre créneau
              horaire et réglez votre consultation ou vos préparations en toute
              confidentialité.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Gestion des consultations"
              className="flex items-center gap-1 p-1 bg-[#FAF9F7] border border-stone-200"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'reserver'}
                onClick={() => setActiveTab('reserver')}
                className={`px-3.5 py-2 lbl text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'reserver'
                    ? 'bg-[#141216] text-white'
                    : 'text-stone-600 hover:text-[#141216]'
                }`}
              >
                Nouvelle Consultation
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'historique'}
                onClick={() => setActiveTab('historique')}
                className={`px-3.5 py-2 lbl text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'historique'
                    ? 'bg-[#141216] text-white'
                    : 'text-stone-600 hover:text-[#141216]'
                }`}
              >
                Mes Rendez-vous
              </button>
              {isAdmin && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'admin'}
                  onClick={() => setActiveTab('admin')}
                  className={`px-3.5 py-2 lbl text-[11px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'admin'
                      ? 'bg-[#141216] text-white'
                      : 'text-stone-600 hover:text-[#141216]'
                  }`}
                >
                  Espace Maître
                </button>
              )}
            </div>

            {user ? (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="px-3.5 py-2.5 text-xs text-stone-700 bg-white border border-stone-300 hover:border-[#8A621E] hover:text-[#141216] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Déconnexion ({user.displayName?.split(' ')[0] ?? 'Compte'})
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleGoogleLogin()}
                disabled={authBusy}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium text-[#8A621E] bg-white border border-[#8A621E]/40 hover:bg-[#8A621E] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>{authBusy ? 'Connexion...' : 'Connexion Client'}</span>
              </button>
            )}
          </div>
        </div>

        {/* ONGLET 1 : RÉSERVER & PAYER */}
        {activeTab === 'reserver' && (
          <>
            {confirmedReceipt ? (
              <div className="bg-[#FAF9F7] border border-[#8A621E]/50 p-6 sm:p-10 space-y-6 max-w-3xl mx-auto">
                <div className="flex items-start justify-between gap-4 border-b border-stone-200 pb-6">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-700">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Consultation &amp; Paiement Confirmés</span>
                    </div>
                    <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                      Reçu Officiel du Sanctuaire FAWABO
                    </h3>
                    <p className="text-xs font-mono text-[#8A621E] font-medium tabular-nums">
                      Référence : {confirmedReceipt.paymentReference}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2 border border-stone-300 bg-white text-xs text-[#141216] hover:border-[#8A621E] cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimer</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-6 text-sm">
                  <div className="space-y-2">
                    <p className="lbl text-[11px] text-[#8A621E]">
                      Consultant
                    </p>
                    <p className="text-[#141216] font-medium">
                      {confirmedReceipt.clientName}
                    </p>
                    <p className="text-stone-600">
                      {confirmedReceipt.clientEmail}
                    </p>
                    <p className="text-stone-600">
                      {confirmedReceipt.clientPhone}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="lbl text-[11px] text-[#8A621E]">
                      Rendez-vous
                    </p>
                    <p className="text-[#141216] font-medium">
                      {
                        CONSULTATION_OPTIONS.find(
                          (o) => o.id === confirmedReceipt.consultationType,
                        )?.label
                      }
                    </p>
                    <p className="font-mono text-[#8A621E] font-medium tabular-nums">
                      {confirmedReceipt.appointmentDate} ·{' '}
                      {confirmedReceipt.timeSlot}
                    </p>
                    <p className="text-stone-600">
                      {confirmedReceipt.mode === 'en_ligne'
                        ? 'En ligne (Vidéo / WhatsApp sécurisé)'
                        : 'En présentiel au Sanctuaire'}
                    </p>
                  </div>
                </div>

                {confirmedReceipt.selectedRemedies.length > 0 && (
                  <div className="pt-4 border-t border-stone-200 space-y-2">
                    <p className="lbl text-[11px] text-[#8A621E]">
                      Préparations &amp; Remèdes Inclus
                    </p>
                    <ul className="space-y-1 text-sm text-stone-700">
                      {confirmedReceipt.selectedRemedies.map((rem) => (
                        <li key={rem}>• {rem}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-stone-500">
                      Réglé via {confirmedReceipt.paymentProvider}
                    </p>
                    <p className="font-mono text-2xl font-semibold text-[#8A621E] tabular-nums mt-1">
                      {formatFcfa(confirmedReceipt.totalAmountFcfa)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedReceipt(null);
                        setActiveTab('historique');
                      }}
                      className="lbl text-[11px] px-5 py-2.5 bg-white border border-stone-300 text-[#141216] hover:border-[#8A621E] cursor-pointer"
                    >
                      Voir dans Mes Rendez-vous
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmedReceipt(null)}
                      className="lbl text-[11px] px-5 py-2.5 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer"
                    >
                      Nouvelle demande
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmitBooking}
                className="grid lg:grid-cols-12 gap-8 items-start"
              >
                {/* Colonne gauche : Formulaire Consultation + Créneau */}
                <div className="lg:col-span-7 space-y-8 bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8">
                  {/* Étape 1 : Type de consultation */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                        01. Nature de la consultation
                      </h3>
                      <span className="font-mono text-xs text-[#8A621E] font-medium tabular-nums">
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
                            className={`text-left p-4 border transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[#F5EFE6] border-[#8A621E] ring-1 ring-[#8A621E]/30'
                                : 'bg-white border-stone-200 hover:border-[#8A621E]/50'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="text-sm font-semibold text-[#141216]">
                                {opt.label}
                              </span>
                            </div>
                            <p className="font-mono text-xs text-[#8A621E] font-medium mt-2 tabular-nums">
                              {formatFcfa(opt.priceFcfa)}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {selectedConsultOption.summary}
                    </p>
                  </div>

                  {/* Étape 2 : Date, Heure & Format */}
                  <div className="pt-6 border-t border-stone-200 space-y-4">
                    <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                      02. Date &amp; créneau de rendez-vous
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="consult-mode"
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Mode de séance
                        </label>
                        <select
                          id="consult-mode"
                          value={mode}
                          onChange={(e) =>
                            setMode(e.target.value as ConsultationMode)
                          }
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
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
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Date souhaitée
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#8A621E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            id="consult-date"
                            value={appointmentDate}
                            onChange={(e) => setAppointmentDate(e.target.value)}
                            className="w-full pl-10 pr-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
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
                      <span className="block text-xs text-stone-600 font-medium">
                        Créneau horaire disponible (GMT / UTC+1)
                      </span>
                      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className={`py-2 px-2 border font-mono text-xs tabular-nums transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                              timeSlot === slot
                                ? 'bg-[#141216] text-white border-[#141216] font-semibold'
                                : 'bg-white text-[#141216] border-stone-300 hover:border-[#8A621E]'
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
                  <div className="pt-6 border-t border-stone-200 space-y-4">
                    <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                      03. Dossier confidentiel du consultant
                    </h3>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-name"
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Nom et prénoms complets *
                        </label>
                        <input
                          id="client-name"
                          type="text"
                          required
                          maxLength={120}
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ex. Kouassi Koffi"
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-phone"
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Téléphone / WhatsApp *
                        </label>
                        <input
                          id="client-phone"
                          type="tel"
                          required
                          maxLength={40}
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="+229 01 00 00 00 00"
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-email"
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Adresse email *
                        </label>
                        <input
                          id="client-email"
                          type="email"
                          required
                          maxLength={160}
                          value={clientEmail}
                          onChange={(e) => setClientEmail(e.target.value)}
                          placeholder="nom@exemple.com"
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="client-birth"
                          className="block text-xs text-stone-600 font-medium"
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
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="situation-notes"
                        className="block text-xs text-stone-600 font-medium"
                      >
                        Exposé de votre situation, prénoms ou symptômes *
                      </label>
                      <textarea
                        id="situation-notes"
                        required
                        rows={4}
                        maxLength={2000}
                        value={situationNotes}
                        onChange={(e) => setSituationNotes(e.target.value)}
                        placeholder="Décrivez librement ce que vous traversez, vos attentes ou les préparations souhaitées..."
                        className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Colonne droite : Récapitulatif + Module de Paiement Sécurisé */}
                <div className="lg:col-span-5 bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8 space-y-6 lg:sticky lg:top-8">
                  <div className="flex items-center justify-between border-b border-stone-200 pb-4">
                    <div>
                      <h3 className="font-serif text-3xl font-semibold text-[#141216]">
                        04. Règlement Sécurisé
                      </h3>
                      <p className="text-xs text-stone-500">
                        Validation immédiate de votre créneau
                      </p>
                    </div>
                    <ShieldCheck className="w-5 h-5 text-[#8A621E]" />
                  </div>

                  {/* Récapitulatif des coûts */}
                  <div className="space-y-3 text-sm">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[#141216]">
                        {selectedConsultOption.label}
                      </span>
                      <span className="font-mono font-medium text-[#141216] tabular-nums shrink-0">
                        {formatFcfa(selectedConsultOption.priceFcfa)}
                      </span>
                    </div>

                    {cartItems.length > 0 && (
                      <div className="pt-3 border-t border-stone-200 space-y-2">
                        <p className="lbl text-[11px] text-[#8A621E]">
                          Préparations jointes ({cartItems.length}) :
                        </p>
                        {cartItems.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-baseline justify-between gap-2 text-xs text-stone-600"
                          >
                            <span className="truncate">
                              {item.name} × {item.quantity}
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="font-mono tabular-nums text-[#141216]">
                                {formatFcfa(item.priceFcfa * item.quantity)}
                              </span>
                              <button
                                type="button"
                                onClick={() => onRemoveCartItem(item.id)}
                                className="text-stone-400 hover:text-red-600 cursor-pointer"
                              >
                                Retirer
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="pt-3 border-t border-stone-200 flex items-baseline justify-between">
                      <span className="font-semibold text-[#141216]">
                        Total à régler
                      </span>
                      <div className="text-right">
                        <p className="font-mono text-xl font-semibold text-[#8A621E] tabular-nums">
                          {formatFcfa(grandTotalFcfa)}
                        </p>
                        <p className="font-mono text-xs text-stone-500 tabular-nums">
                          {formatEurApprox(grandTotalFcfa)}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Choix du moyen de paiement */}
                  <div className="space-y-3 pt-2 border-t border-stone-200">
                    <span className="block text-xs text-stone-600 font-medium">
                      Moyen de paiement
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('mobile_money')}
                        className={`p-2.5 border text-xs font-medium flex flex-col items-center gap-1.5 cursor-pointer ${
                          paymentMethod === 'mobile_money'
                            ? 'bg-[#F5EFE6] border-[#8A621E] text-[#8A621E]'
                            : 'bg-white border-stone-200 text-stone-600'
                        }`}
                      >
                        <Smartphone className="w-4 h-4" />
                        <span>Mobile Money</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('carte_bancaire')}
                        className={`p-2.5 border text-xs font-medium flex flex-col items-center gap-1.5 cursor-pointer ${
                          paymentMethod === 'carte_bancaire'
                            ? 'bg-[#F5EFE6] border-[#8A621E] text-[#8A621E]'
                            : 'bg-white border-stone-200 text-stone-600'
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Carte</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('paypal')}
                        className={`p-2.5 border text-xs font-medium flex flex-col items-center gap-1.5 cursor-pointer ${
                          paymentMethod === 'paypal'
                            ? 'bg-[#F5EFE6] border-[#8A621E] text-[#8A621E]'
                            : 'bg-white border-stone-200 text-stone-600'
                        }`}
                      >
                        <Lock className="w-4 h-4" />
                        <span>PayPal</span>
                      </button>
                    </div>

                    {paymentMethod === 'mobile_money' && (
                      <div className="space-y-3 pt-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="mm-operator"
                            className="block text-xs text-stone-600 font-medium"
                          >
                            Opérateur
                          </label>
                          <select
                            id="mm-operator"
                            value={mobileOperator}
                            onChange={(e) => setMobileOperator(e.target.value)}
                            className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] focus:border-[#8A621E] focus:outline-none"
                          >
                            {MOBILE_OPERATORS.map((op) => (
                              <option key={op} value={op}>
                                {op}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="mm-number"
                            className="block text-xs text-stone-600 font-medium"
                          >
                            Numéro Mobile Money
                          </label>
                          <input
                            id="mm-number"
                            type="tel"
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            placeholder="+225 07 00 00 00 00"
                            className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm font-mono text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                          />
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'carte_bancaire' && (
                      <div className="space-y-3 pt-2">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="card-holder"
                            className="block text-xs text-stone-600 font-medium"
                          >
                            Titulaire de la carte
                          </label>
                          <input
                            id="card-holder"
                            type="text"
                            value={cardHolder}
                            onChange={(e) => setCardHolder(e.target.value)}
                            placeholder="Nom complet sur la carte"
                            className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="card-number"
                            className="block text-xs text-stone-600 font-medium"
                          >
                            Numéro de carte (Visa / Mastercard)
                          </label>
                          <input
                            id="card-number"
                            type="text"
                            inputMode="numeric"
                            value={cardNumber}
                            onChange={(e) =>
                              setCardNumber(formatCardNumber(e.target.value))
                            }
                            placeholder="4532 0000 0000 0000"
                            className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm font-mono text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="card-expiry"
                              className="block text-xs text-stone-600 font-medium"
                            >
                              Expiration (MM/AA)
                            </label>
                            <input
                              id="card-expiry"
                              type="text"
                              inputMode="numeric"
                              value={cardExpiry}
                              onChange={(e) =>
                                setCardExpiry(formatExpiry(e.target.value))
                              }
                              placeholder="08/28"
                              className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm font-mono text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label
                              htmlFor="card-cvc"
                              className="block text-xs text-stone-600 font-medium"
                            >
                              CVC
                            </label>
                            <input
                              id="card-cvc"
                              type="password"
                              inputMode="numeric"
                              maxLength={4}
                              value={cardCvc}
                              onChange={(e) =>
                                setCardCvc(e.target.value.replace(/\D/g, ''))
                              }
                              placeholder="123"
                              className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm font-mono text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'paypal' && (
                      <div className="space-y-1.5 pt-2">
                        <label
                          htmlFor="paypal-email"
                          className="block text-xs text-stone-600 font-medium"
                        >
                          Email du compte PayPal
                        </label>
                        <input
                          id="paypal-email"
                          type="email"
                          value={paypalEmail}
                          onChange={(e) => setPaypalEmail(e.target.value)}
                          placeholder="votre-email@paypal.com"
                          className="w-full px-3.5 py-2.5 bg-white border border-stone-300 text-sm text-[#141216] placeholder:text-stone-400 focus:border-[#8A621E] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {!user && (
                    <p className="text-xs text-stone-600 bg-white border border-stone-200 p-3 leading-relaxed">
                      Lors de la validation, une connexion rapide via Google
                      sécurisera votre dossier personnel pour retrouver votre
                      reçu et vos rendez-vous à tout moment.
                    </p>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 bg-red-50 border border-red-300 text-xs text-red-800"
                    >
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="lbl text-[11px] w-full py-4 px-5 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {submitting
                      ? 'Sécurisation et enregistrement...'
                      : `Payer ${formatFcfa(grandTotalFcfa)} & Confirmer`}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[11px] text-stone-500">
                    <Lock className="w-3 h-3 text-[#8A621E]" />
                    <span>
                      Transmission chiffrée · Confidentialité stricte garantie
                    </span>
                  </p>
                </div>
              </form>
            )}
          </>
        )}

        {/* ONGLET 2 : MES RENDEZ-VOUS */}
        {activeTab === 'historique' && (
          <div className="bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8 space-y-6">
            {!user ? (
              <div className="py-10 text-center space-y-4 max-w-md mx-auto">
                <h3 className="font-serif text-3xl text-[#141216]">
                  Accédez à vos consultations privées
                </h3>
                <p className="text-sm text-stone-600">
                  Connectez-vous avec votre compte Google pour consulter vos
                  rendez-vous confirmés et vos reçus de paiement.
                </p>
                <button
                  type="button"
                  onClick={() => void handleGoogleLogin()}
                  className="lbl text-[11px] px-6 py-3 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer"
                >
                  Se connecter avec Google
                </button>
              </div>
            ) : loadingHistory ? (
              <p className="text-sm text-stone-600 py-8 text-center">
                Chargement de vos rendez-vous...
              </p>
            ) : myConsultations.length === 0 ? (
              <div className="py-10 text-center space-y-4">
                <p className="font-serif text-3xl text-[#141216]">
                  Aucun rendez-vous enregistré
                </p>
                <p className="text-sm text-stone-600">
                  Réservez votre première consultation spirituelle pour la voir
                  apparaître ici.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('reserver')}
                  className="lbl text-[11px] px-6 py-3 rounded-full bg-[#141216] text-white hover:bg-[#8A621E] cursor-pointer"
                >
                  Prendre rendez-vous
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {myConsultations.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border border-stone-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                        <span className="font-mono text-[#8A621E] font-medium">
                          {item.paymentReference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {item.appointmentDate} à {item.timeSlot}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {item.status === 'confirmee'
                            ? 'Confirmée'
                            : item.status === 'terminee'
                              ? 'Terminée'
                              : 'Annulée'}
                        </span>
                      </div>
                      <h4 className="font-serif text-2xl text-[#141216]">
                        {
                          CONSULTATION_OPTIONS.find(
                            (o) => o.id === item.consultationType,
                          )?.label
                        }
                      </h4>
                      <p className="text-xs text-stone-600">
                        {item.mode === 'en_ligne'
                          ? 'Consultation en ligne'
                          : 'Au Sanctuaire'}{' '}
                        · Réglé par {item.paymentProvider}
                      </p>
                      {item.selectedRemedies.length > 0 && (
                        <p className="text-xs text-stone-500">
                          Préparations : {item.selectedRemedies.join(', ')}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <p className="font-mono text-base font-semibold text-[#8A621E] tabular-nums">
                        {formatFcfa(item.totalAmountFcfa)}
                      </p>
                      {item.status === 'confirmee' && (
                        <button
                          type="button"
                          onClick={() => void handleCancelConsultation(item.id)}
                          className="px-3 py-1.5 text-xs border border-red-300 text-red-700 hover:bg-red-50 cursor-pointer"
                        >
                          Annuler
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ONGLET 3 : ESPACE MAÎTRE (ADMIN) */}
        {activeTab === 'admin' && isAdmin && (
          <div className="bg-[#FAF9F7] border border-stone-200 p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-serif text-3xl text-[#141216]">
                  Registre des Consultations — Maître FAWABO
                </h3>
                <p className="text-xs text-stone-500">
                  Suivi des rendez-vous confirmés et des demandes de remèdes
                </p>
              </div>
              <button
                type="button"
                onClick={() => void loadAdminConsultations()}
                className="px-3.5 py-2 text-xs bg-white border border-stone-300 text-[#141216] hover:border-[#8A621E] cursor-pointer"
              >
                Actualiser
              </button>
            </div>

            {loadingHistory ? (
              <p className="text-sm text-stone-600 py-6">Chargement...</p>
            ) : adminConsultations.length === 0 ? (
              <p className="text-sm text-stone-600 py-6">
                Aucune consultation enregistrée pour le moment.
              </p>
            ) : (
              <div className="space-y-4">
                {adminConsultations.map((c) => (
                  <div
                    key={c.id}
                    className="bg-white border border-stone-200 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="text-xs text-stone-600 flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[#8A621E] font-medium">
                          {c.paymentReference}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{c.clientName}</span>
                        <span aria-hidden="true">·</span>
                        <span>{c.clientPhone}</span>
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
                          className="px-2.5 py-1 bg-white border border-stone-300 text-xs text-[#141216]"
                        >
                          <option value="confirmee">Confirmée</option>
                          <option value="terminee">Terminée</option>
                          <option value="annulee">Annulée</option>
                        </select>
                        <span className="font-mono text-xs text-[#8A621E] font-medium tabular-nums">
                          {formatFcfa(c.totalAmountFcfa)}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-[#141216]">{c.situationNotes}</p>
                    {c.selectedRemedies.length > 0 && (
                      <p className="text-xs text-stone-500">
                        Remèdes : {c.selectedRemedies.join(' · ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
