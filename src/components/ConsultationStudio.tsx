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
  PageId,
  PaymentMethod,
} from '../types';
import { PageBottomNav, PageIntro } from './PageIntro';

interface ConsultationStudioProps {
  user: User | null;
  authReady: boolean;
  preselectedType: ConsultationType;
  cartItems: CartItem[];
  onClearCart: () => void;
  onRemoveCartItem: (id: string) => void;
  onNavigatePage: (page: PageId) => void;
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
  onNavigatePage,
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
    <div className="bg-white text-[#091145]">
      <PageIntro
        pageId="consultation"
        onNavigatePage={onNavigatePage}
        metrics={[
          { label: 'Formules dédiées', value: '5 types de séances' },
          { label: 'Formats', value: 'En ligne · Sanctuaire' },
          { label: 'Paiement sécurisé', value: 'Mobile Money · Carte · PayPal' },
        ]}
      />

      {/* Présentation détaillée des 5 formules */}
      {!confirmedReceipt && activeTab === 'reserver' && (
        <section className="py-12 border-b border-slate-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                Guide des Séances Privées
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091145]">
                Détail des 5 Formules de Consultation
              </h2>
              <p className="text-sm text-slate-600">
                Sélectionnez la formule adaptée à votre situation : les points
                analysés et les éléments à préparer s’affichent ci-dessous.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CONSULTATION_OPTIONS.map((opt) => {
                const isSelected = consultationType === opt.id;
                return (
                  <article
                    key={opt.id}
                    className={`rounded-2xl border p-6 flex flex-col justify-between gap-4 transition-all ${
                      isSelected
                        ? 'bg-[#FBF5E6]/60 border-[#D4A843] shadow-sm'
                        : 'bg-[#F7F9FB] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-bold text-[#9B6F14] tabular-nums">
                          {formatFcfa(opt.priceFcfa)} · {formatEurApprox(opt.priceFcfa)}
                        </span>
                        <span className="font-mono text-slate-500">
                          {opt.duration}
                        </span>
                      </div>

                      <h3 className="text-lg font-bold text-[#091145]">
                        {opt.label}
                      </h3>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {opt.summary}
                      </p>

                      <ul className="space-y-1.5 pt-2.5 border-t border-slate-200 text-xs text-slate-700">
                        {opt.stepsIncluded.map((step) => (
                          <li key={step}>· {step}</li>
                        ))}
                      </ul>

                      <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-200/70">
                        <strong className="text-[#091145]">À préparer :</strong>{' '}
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
                      className={`w-full py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#091145] text-white border-[#091145]'
                          : 'bg-white text-[#091145] border-slate-200 hover:border-[#D4A843]'
                      }`}
                    >
                      {isSelected ? 'Formule sélectionnée ✓' : 'Choisir cette formule'}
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
        className="py-14 lg:py-16 bg-[#F7F9FB] text-[#091145]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* En-tête + Navigation d'onglets */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                Réservation &amp; Espace Personnel
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#091145]">
                Planifier votre séance et régler en toute sécurité
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                role="tablist"
                aria-label="Gestion des consultations"
                className="flex items-center gap-1 p-1 bg-white rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'reserver'}
                  onClick={() => setActiveTab('reserver')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'reserver'
                      ? 'bg-[#091145] text-white'
                      : 'text-slate-600 hover:text-[#091145]'
                  }`}
                >
                  Nouvelle Consultation
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'historique'}
                  onClick={() => setActiveTab('historique')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'historique'
                      ? 'bg-[#091145] text-white'
                      : 'text-slate-600 hover:text-[#091145]'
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
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'admin'
                        ? 'bg-[#091145] text-white'
                        : 'text-slate-600 hover:text-[#091145]'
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
                  className="px-3.5 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-[#091145] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Déconnexion ({user.displayName?.split(' ')[0] ?? 'Compte'})
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void handleGoogleLogin()}
                  disabled={authBusy}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#8C6210] bg-[#FBF5E6] border border-[#D4A843] hover:bg-[#D4A843] hover:text-[#091145] transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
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
                <div className="bg-white rounded-2xl border border-[#D4A843] shadow-xl shadow-[#091145]/[0.06] p-6 sm:p-10 space-y-6 max-w-3xl mx-auto">
                  <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
                    <div className="space-y-2">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#9B6F14]">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Consultation &amp; Paiement Confirmés</span>
                      </div>
                      <h3 className="text-2xl font-bold text-[#091145]">
                        Reçu Officiel du Sanctuaire FAWABO
                      </h3>
                      <p className="text-xs font-mono text-[#9B6F14] font-semibold tabular-nums">
                        Référence : {confirmedReceipt.paymentReference}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-[#F7F9FB] text-xs font-semibold text-[#091145] hover:border-[#D4A843] cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Imprimer</span>
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-6 text-sm">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                        Consultant
                      </p>
                      <p className="text-[#091145] font-bold">
                        {confirmedReceipt.clientName}
                      </p>
                      <p className="text-slate-600">
                        {confirmedReceipt.clientEmail}
                      </p>
                      <p className="text-slate-600">
                        {confirmedReceipt.clientPhone}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                        Rendez-vous
                      </p>
                      <p className="text-[#091145] font-bold">
                        {
                          CONSULTATION_OPTIONS.find(
                            (o) => o.id === confirmedReceipt.consultationType,
                          )?.label
                        }
                      </p>
                      <p className="font-mono text-[#9B6F14] font-semibold tabular-nums">
                        {confirmedReceipt.appointmentDate} ·{' '}
                        {confirmedReceipt.timeSlot}
                      </p>
                      <p className="text-slate-600">
                        {confirmedReceipt.mode === 'en_ligne'
                          ? 'En ligne (Vidéo / WhatsApp sécurisé)'
                          : 'En présentiel au Sanctuaire'}
                      </p>
                    </div>
                  </div>

                  {confirmedReceipt.selectedRemedies.length > 0 && (
                    <div className="pt-4 border-t border-slate-200 space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                        Préparations &amp; Remèdes Inclus
                      </p>
                      <ul className="space-y-1 text-sm text-slate-700">
                        {confirmedReceipt.selectedRemedies.map((rem) => (
                          <li key={rem}>· {rem}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Réglé via {confirmedReceipt.paymentProvider}
                      </p>
                      <p className="font-mono text-2xl font-bold text-[#091145] tabular-nums mt-1">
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
                        className="px-5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-xs font-semibold text-[#091145] hover:border-[#D4A843] cursor-pointer"
                      >
                        Voir dans Mes Rendez-vous
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmedReceipt(null)}
                        className="px-5 py-2.5 rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] cursor-pointer"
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
                  <div className="lg:col-span-7 space-y-8 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
                    {/* Étape 1 : Type de consultation */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold text-[#091145]">
                          01. Nature de la consultation
                        </h3>
                        <span className="font-mono text-xs font-semibold text-[#9B6F14] tabular-nums">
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
                              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                                selected
                                  ? 'bg-[#FBF5E6] border-[#D4A843]'
                                  : 'bg-[#F7F9FB] border-slate-200 hover:border-slate-300'
                              }`}
                            >
                              <span className="text-sm font-bold text-[#091145] block">
                                {opt.label}
                              </span>
                              <p className="font-mono text-xs text-[#9B6F14] font-semibold mt-1.5 tabular-nums">
                                {formatFcfa(opt.priceFcfa)}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {selectedConsultOption.summary}
                      </p>
                    </div>

                    {/* Étape 2 : Date, Heure & Format */}
                    <div className="pt-6 border-t border-slate-200 space-y-4">
                      <h3 className="text-xl font-bold text-[#091145]">
                        02. Date &amp; créneau de rendez-vous
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="consult-mode"
                            className="block text-xs font-semibold text-slate-600"
                          >
                            Mode de séance
                          </label>
                          <select
                            id="consult-mode"
                            value={mode}
                            onChange={(e) =>
                              setMode(e.target.value as ConsultationMode)
                            }
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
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
                            className="block text-xs font-semibold text-slate-600"
                          >
                            Date souhaitée
                          </label>
                          <div className="relative">
                            <Calendar className="w-4 h-4 text-[#9B6F14] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              id="consult-date"
                              value={appointmentDate}
                              onChange={(e) =>
                                setAppointmentDate(e.target.value)
                              }
                              className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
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
                        <span className="block text-xs font-semibold text-slate-600">
                          Créneau horaire disponible (GMT / UTC+1)
                        </span>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setTimeSlot(slot)}
                              className={`py-2 px-2 rounded-xl border font-mono text-xs tabular-nums transition-colors cursor-pointer flex items-center justify-center gap-1 ${
                                timeSlot === slot
                                  ? 'bg-[#091145] text-white border-[#091145] font-semibold'
                                  : 'bg-[#F7F9FB] text-[#091145] border-slate-200 hover:border-[#D4A843]'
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
                    <div className="pt-6 border-t border-slate-200 space-y-4">
                      <h3 className="text-xl font-bold text-[#091145]">
                        03. Dossier confidentiel du consultant
                      </h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-name"
                            className="block text-xs font-semibold text-slate-600"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-phone"
                            className="block text-xs font-semibold text-slate-600"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-email"
                            className="block text-xs font-semibold text-slate-600"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="client-birth"
                            className="block text-xs font-semibold text-slate-600"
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
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="situation-notes"
                          className="block text-xs font-semibold text-slate-600"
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
                          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Colonne droite : Récapitulatif + Paiement Sécurisé */}
                  <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-[#091145]/[0.07] p-6 sm:p-8 space-y-6 lg:sticky lg:top-24">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                      <div>
                        <h3 className="text-xl font-bold text-[#091145]">
                          04. Règlement Sécurisé
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          Validation immédiate de votre créneau
                        </p>
                      </div>
                      <ShieldCheck className="w-5 h-5 text-[#9B6F14]" />
                    </div>

                    {/* Récapitulatif des coûts */}
                    <div className="space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[#091145] font-medium">
                          {selectedConsultOption.label}
                        </span>
                        <span className="font-mono font-semibold text-[#091145] tabular-nums shrink-0">
                          {formatFcfa(selectedConsultOption.priceFcfa)}
                        </span>
                      </div>

                      {cartItems.length > 0 && (
                        <div className="pt-3 border-t border-slate-200 space-y-2">
                          <p className="text-xs font-semibold uppercase tracking-wider text-[#9B6F14]">
                            Préparations jointes ({cartItems.length}) :
                          </p>
                          {cartItems.map((item) => (
                            <div
                              key={item.id}
                              className="flex items-baseline justify-between gap-2 text-xs text-slate-600"
                            >
                              <span className="truncate">
                                {item.name} × {item.quantity}
                              </span>
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="font-mono font-medium tabular-nums text-[#091145]">
                                  {formatFcfa(item.priceFcfa * item.quantity)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onRemoveCartItem(item.id)}
                                  className="text-slate-400 hover:text-red-600 cursor-pointer"
                                >
                                  Retirer
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-3 border-t border-slate-200 flex items-baseline justify-between">
                        <span className="font-bold text-[#091145]">
                          Total à régler
                        </span>
                        <div className="text-right">
                          <p className="font-mono text-xl font-bold text-[#9B6F14] tabular-nums">
                            {formatFcfa(grandTotalFcfa)}
                          </p>
                          <p className="font-mono text-xs text-slate-500 tabular-nums">
                            {formatEurApprox(grandTotalFcfa)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Choix du moyen de paiement */}
                    <div className="space-y-3 pt-3 border-t border-slate-200">
                      <span className="block text-xs font-semibold text-slate-600">
                        Moyen de paiement
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod('mobile_money')}
                          className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                            paymentMethod === 'mobile_money'
                              ? 'bg-[#FBF5E6] border-[#D4A843] text-[#091145]'
                              : 'bg-[#F7F9FB] border-slate-200 text-slate-600'
                          }`}
                        >
                          <Smartphone className="w-4 h-4 text-[#9B6F14]" />
                          <span>Mobile Money</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('carte_bancaire')}
                          className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                            paymentMethod === 'carte_bancaire'
                              ? 'bg-[#FBF5E6] border-[#D4A843] text-[#091145]'
                              : 'bg-[#F7F9FB] border-slate-200 text-slate-600'
                          }`}
                        >
                          <CreditCard className="w-4 h-4 text-[#9B6F14]" />
                          <span>Carte</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setPaymentMethod('paypal')}
                          className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 cursor-pointer transition-colors ${
                            paymentMethod === 'paypal'
                              ? 'bg-[#FBF5E6] border-[#D4A843] text-[#091145]'
                              : 'bg-[#F7F9FB] border-slate-200 text-slate-600'
                          }`}
                        >
                          <Lock className="w-4 h-4 text-[#9B6F14]" />
                          <span>PayPal</span>
                        </button>
                      </div>

                      {paymentMethod === 'mobile_money' && (
                        <div className="space-y-3 pt-2">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="mm-operator"
                              className="block text-xs font-semibold text-slate-600"
                            >
                              Opérateur
                            </label>
                            <select
                              id="mm-operator"
                              value={mobileOperator}
                              onChange={(e) =>
                                setMobileOperator(e.target.value)
                              }
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] focus:bg-white focus:border-[#D4A843] focus:outline-none"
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
                              className="block text-xs font-semibold text-slate-600"
                            >
                              Numéro Mobile Money
                            </label>
                            <input
                              id="mm-number"
                              type="tel"
                              value={mobileNumber}
                              onChange={(e) => setMobileNumber(e.target.value)}
                              placeholder="+225 07 00 00 00 00"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm font-mono text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                            />
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'carte_bancaire' && (
                        <div className="space-y-3 pt-2">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="card-holder"
                              className="block text-xs font-semibold text-slate-600"
                            >
                              Titulaire de la carte
                            </label>
                            <input
                              id="card-holder"
                              type="text"
                              value={cardHolder}
                              onChange={(e) => setCardHolder(e.target.value)}
                              placeholder="Nom complet sur la carte"
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label
                              htmlFor="card-number"
                              className="block text-xs font-semibold text-slate-600"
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
                              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm font-mono text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-1.5">
                              <label
                                htmlFor="card-expiry"
                                className="block text-xs font-semibold text-slate-600"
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
                                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm font-mono text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label
                                htmlFor="card-cvc"
                                className="block text-xs font-semibold text-slate-600"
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
                                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm font-mono text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {paymentMethod === 'paypal' && (
                        <div className="space-y-1.5 pt-2">
                          <label
                            htmlFor="paypal-email"
                            className="block text-xs font-semibold text-slate-600"
                          >
                            Email du compte PayPal
                          </label>
                          <input
                            id="paypal-email"
                            type="email"
                            value={paypalEmail}
                            onChange={(e) => setPaypalEmail(e.target.value)}
                            placeholder="votre-email@paypal.com"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F7F9FB] border border-slate-200 text-sm text-[#091145] placeholder:text-slate-400 focus:bg-white focus:border-[#D4A843] focus:outline-none"
                          />
                        </div>
                      )}
                    </div>

                    {!user && (
                      <p className="text-xs text-slate-600 bg-[#F7F9FB] rounded-xl border border-slate-200 p-3 leading-relaxed">
                        Lors de la validation, une connexion rapide via Google
                        sécurisera votre dossier personnel pour retrouver votre
                        reçu et vos rendez-vous à tout moment.
                      </p>
                    )}

                    {formError && (
                      <div
                        role="alert"
                        className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium"
                      >
                        {formError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 px-5 rounded-xl bg-[#D4A843] text-[#091145] text-sm font-bold hover:bg-[#C2932B] transition-colors cursor-pointer disabled:opacity-60"
                    >
                      {submitting
                        ? 'Sécurisation et enregistrement...'
                        : `Payer ${formatFcfa(grandTotalFcfa)} & Confirmer`}
                    </button>

                    <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500">
                      <Lock className="w-3 h-3 text-[#9B6F14]" />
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
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              {!user ? (
                <div className="py-10 text-center space-y-4 max-w-md mx-auto">
                  <h3 className="text-2xl font-bold text-[#091145]">
                    Accédez à vos consultations privées
                  </h3>
                  <p className="text-sm text-slate-600">
                    Connectez-vous avec votre compte Google pour consulter vos
                    rendez-vous confirmés et vos reçus de paiement.
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleGoogleLogin()}
                    className="px-6 py-3 rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] cursor-pointer"
                  >
                    Se connecter avec Google
                  </button>
                </div>
              ) : loadingHistory ? (
                <p className="text-sm text-slate-600 py-8 text-center">
                  Chargement de vos rendez-vous...
                </p>
              ) : myConsultations.length === 0 ? (
                <div className="py-10 text-center space-y-4">
                  <p className="text-2xl font-bold text-[#091145]">
                    Aucun rendez-vous enregistré
                  </p>
                  <p className="text-sm text-slate-600">
                    Réservez votre première consultation spirituelle pour la
                    voir apparaître ici.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('reserver')}
                    className="px-6 py-3 rounded-xl bg-[#D4A843] text-[#091145] text-xs font-semibold hover:bg-[#C2932B] cursor-pointer"
                  >
                    Prendre rendez-vous
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {myConsultations.map((item) => (
                    <div
                      key={item.id}
                      className="bg-[#F7F9FB] rounded-xl border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                    >
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-mono text-[#9B6F14] font-semibold">
                            {item.paymentReference}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {item.appointmentDate} à {item.timeSlot}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#091145]">
                            {item.status === 'confirmee'
                              ? 'Confirmée'
                              : item.status === 'terminee'
                                ? 'Terminée'
                                : 'Annulée'}
                          </span>
                        </div>
                        <h4 className="text-lg font-bold text-[#091145]">
                          {
                            CONSULTATION_OPTIONS.find(
                              (o) => o.id === item.consultationType,
                            )?.label
                          }
                        </h4>
                        <p className="text-xs text-slate-600">
                          {item.mode === 'en_ligne'
                            ? 'Consultation en ligne'
                            : 'Au Sanctuaire'}{' '}
                          · Réglé par {item.paymentProvider}
                        </p>
                        {item.selectedRemedies.length > 0 && (
                          <p className="text-xs text-slate-500">
                            Préparations : {item.selectedRemedies.join(', ')}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <p className="font-mono text-base font-bold text-[#091145] tabular-nums">
                          {formatFcfa(item.totalAmountFcfa)}
                        </p>
                        {item.status === 'confirmee' && (
                          <button
                            type="button"
                            onClick={() => void handleCancelConsultation(item.id)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-red-200 text-red-700 hover:bg-red-50 cursor-pointer"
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
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-[#091145]">
                    Registre des Consultations — Maître FAWABO
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Suivi des rendez-vous confirmés et des demandes de remèdes
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => void loadAdminConsultations()}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F7F9FB] border border-slate-200 text-[#091145] hover:border-[#D4A843] cursor-pointer"
                >
                  Actualiser
                </button>
              </div>

              {loadingHistory ? (
                <p className="text-sm text-slate-600 py-6">Chargement...</p>
              ) : adminConsultations.length === 0 ? (
                <p className="text-sm text-slate-600 py-6">
                  Aucune consultation enregistrée pour le moment.
                </p>
              ) : (
                <div className="space-y-4">
                  {adminConsultations.map((c) => (
                    <div
                      key={c.id}
                      className="bg-[#F7F9FB] rounded-xl border border-slate-200 p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs text-slate-600 flex flex-wrap items-center gap-2">
                          <span className="font-mono text-[#9B6F14] font-semibold">
                            {c.paymentReference}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#091145]">
                            {c.clientName}
                          </span>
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
                            className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs text-[#091145]"
                          >
                            <option value="confirmee">Confirmée</option>
                            <option value="terminee">Terminée</option>
                            <option value="annulee">Annulée</option>
                          </select>
                          <span className="font-mono text-xs text-[#091145] font-bold tabular-nums">
                            {formatFcfa(c.totalAmountFcfa)}
                          </span>
                        </div>
                      </div>

                      <p className="text-sm text-[#091145]">{c.situationNotes}</p>
                      {c.selectedRemedies.length > 0 && (
                        <p className="text-xs text-slate-500">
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
