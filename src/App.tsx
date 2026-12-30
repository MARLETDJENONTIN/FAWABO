/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { onAuthStateChanged, type User } from 'firebase/auth';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Toaster, toast } from 'sonner';
import { BlogSection } from './components/BlogSection';
import { BoutiquePage } from './components/BoutiquePage';
import { CartDrawer } from './components/CartDrawer';
import { ConsultationStudio } from './components/ConsultationStudio';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LoveSanctuarySection } from './components/LoveSanctuarySection';
import { MobileBottomNav } from './components/MobileBottomNav';
import { PharmacopeePage } from './components/PharmacopeePage';
import { SavonsParfumsPage } from './components/SavonsParfumsPage';
import {
  CoffretsDetailPage,
  ContactDetailPage,
  FaBoDetailPage,
  FaqDetailPage,
  MethodeDetailPage,
} from './components/SectionDetailPages';
import { SiteHeader } from './components/SiteHeader';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppButton } from './components/WhatsAppButton';
import {
  auth,
  isAdminUser,
  signInWithGoogle,
  signOutUser,
} from './lib/firebase';
import {
  applyPageSeo,
  getPagePath,
  resolvePageFromLegacyHash,
  resolvePageFromPath,
} from './lib/seo';
import { runViewTransition } from './lib/viewTransition';
import type { CartItem, ConsultationType, PageId, RemedyItem } from './types';

function getInitialPage(): PageId {
  if (typeof window === 'undefined') return 'accueil';
  const fromHash = resolvePageFromLegacyHash(window.location.hash);
  if (fromHash) {
    return fromHash;
  }
  return resolvePageFromPath(window.location.pathname);
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [activePage, setActivePage] = useState<PageId>(() => getInitialPage());

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [preselectedType, setPreselectedType] =
    useState<ConsultationType>('voyance');
  const [adminNotice, setAdminNotice] = useState<string | null>(null);

  useEffect(() => {
    // Migration douce d'anciennes URLs à hash (#/page) vers des URLs propres
    const fromHash = resolvePageFromLegacyHash(window.location.hash);
    if (fromHash) {
      const cleanPath = getPagePath(fromHash);
      window.history.replaceState(null, '', cleanPath);
      setActivePage(fromHash);
    }

    const onPopState = () => {
      const next = resolvePageFromPath(window.location.pathname);
      setActivePage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    applyPageSeo(activePage);
  }, [activePage]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const handleNavigatePage = useCallback((page: PageId) => {
    runViewTransition(() => {
      setActivePage(page);
      setCartOpen(false);
    });
    const nextPath = getPagePath(page);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const cartIds = useMemo(
    () => new Set(cartItems.map((item) => item.id)),
    [cartItems],
  );

  const handleAddToCart = useCallback((item: RemedyItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        toast.success('Quantité mise à jour', {
          description: `${item.name} (× ${existing.quantity + 1})`,
        });
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      if (prev.length >= 15) {
        toast.error('Limite atteinte', {
          description: 'Maximum 15 préparations par demande.',
        });
        return prev;
      }
      toast.success('Ajouté à votre sélection', {
        description: item.name,
      });
      return [...prev, { ...item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveCartItem = useCallback((id: string) => {
    setCartItems((prev) => {
      const removed = prev.find((i) => i.id === id);
      if (removed) {
        toast('Préparation retirée', {
          description: removed.name,
        });
      }
      return prev.filter((item) => item.id !== id);
    });
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleBookConsultation = useCallback(
    (type?: ConsultationType) => {
      if (type) {
        setPreselectedType(type);
      }
      handleNavigatePage('consultation');
    },
    [handleNavigatePage],
  );

  const handleAdminLogin = useCallback(async () => {
    setAdminNotice(null);
    try {
      const signedUser = await signInWithGoogle();
      if (!isAdminUser(signedUser)) {
        await signOutUser();
        setAdminNotice('Accès réservé à l’administrateur du sanctuaire.');
        return;
      }
      handleNavigatePage('consultation');
    } catch {
      setAdminNotice('Connexion administrateur annulée.');
    }
  }, [handleNavigatePage]);

  const handleAdminLogout = useCallback(async () => {
    setAdminNotice(null);
    await signOutUser();
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[var(--black)] text-[var(--light)] flex flex-col relative">
          <SiteHeader
            activePage={activePage}
            onNavigatePage={handleNavigatePage}
            cartCount={cartCount}
            onOpenCart={() => setCartOpen(true)}
          />

          <main className="flex-1">
            {activePage === 'accueil' && (
              <HomePage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
                onAddToCart={handleAddToCart}
              />
            )}

            {activePage === 'boutique' && (
              <BoutiquePage
                onNavigatePage={handleNavigatePage}
                onAddToCart={handleAddToCart}
                onOpenCart={() => setCartOpen(true)}
                cartIds={cartIds}
                cartCount={cartCount}
              />
            )}

            {activePage === 'savons-parfums' && (
              <SavonsParfumsPage
                onNavigatePage={handleNavigatePage}
                onAddToCart={handleAddToCart}
                onOpenCart={() => setCartOpen(true)}
                cartIds={cartIds}
              />
            )}

            {activePage === 'pharmacopee' && (
              <PharmacopeePage
                onNavigatePage={handleNavigatePage}
                onAddToCart={handleAddToCart}
                cartIds={cartIds}
              />
            )}

            {activePage === 'amour' && (
              <LoveSanctuarySection
                onNavigatePage={handleNavigatePage}
                onSelectLoveConsultation={() => handleBookConsultation('amour')}
                onAddToCart={(item) => {
                  handleAddToCart(item);
                  setCartOpen(true);
                }}
                cartIds={cartIds}
              />
            )}

            {activePage === 'consultation' && (
              <ConsultationStudio
                user={user}
                authReady={authReady}
                preselectedType={preselectedType}
                cartItems={cartItems}
                onClearCart={handleClearCart}
                onRemoveCartItem={handleRemoveCartItem}
                onNavigatePage={handleNavigatePage}
              />
            )}

            {activePage === 'temoignages' && (
              <TestimonialsSection onNavigatePage={handleNavigatePage} />
            )}

            {activePage === 'blog' && (
              <BlogSection
                user={user}
                onNavigatePage={handleNavigatePage}
                onBookClick={() => handleBookConsultation()}
              />
            )}

            {activePage === 'methode' && (
              <MethodeDetailPage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
              />
            )}

            {activePage === 'coffrets' && (
              <CoffretsDetailPage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
                onAddToCart={handleAddToCart}
                cartIds={cartIds}
              />
            )}

            {activePage === 'fa-bo' && (
              <FaBoDetailPage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
              />
            )}

            {activePage === 'faq' && (
              <FaqDetailPage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
              />
            )}

            {activePage === 'contact' && (
              <ContactDetailPage
                onNavigatePage={handleNavigatePage}
                onStartConsultation={handleBookConsultation}
              />
            )}
          </main>

          <Footer
            onNavigatePage={handleNavigatePage}
            isAdmin={isAdminUser(user)}
            onAdminLogin={() => void handleAdminLogin()}
            onAdminLogout={() => void handleAdminLogout()}
            adminNotice={adminNotice}
          />

          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            items={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveCartItem}
            onProceedToBooking={() => handleBookConsultation()}
          />

          <MobileBottomNav
            activePage={activePage}
            onNavigatePage={handleNavigatePage}
          />

          <WhatsAppButton onNavigatePage={handleNavigatePage} />

          <Toaster
            position="bottom-left"
            expand={false}
            visibleToasts={4}
            duration={4000}
            toastOptions={{
              classNames: {
                toast:
                  'bg-ak-obsidian text-white border border-ak-red/50 shadow-2xl rounded-xl font-sans',
                title: 'text-sm font-bold text-white',
                description: 'text-xs text-white/75',
                success: 'border-[#16A34A]',
                error: 'border-ak-red',
              },
            }}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
