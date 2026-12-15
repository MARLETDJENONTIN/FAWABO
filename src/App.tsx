/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { onAuthStateChanged, type User } from 'firebase/auth';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlogSection } from './components/BlogSection';
import { CartDrawer } from './components/CartDrawer';
import { ConsultationStudio } from './components/ConsultationStudio';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { LoveSanctuarySection } from './components/LoveSanctuarySection';
import { PrologueSection } from './components/PrologueSection';
import { RemediesCatalog } from './components/RemediesCatalog';
import { SavarraHero } from './components/SavarraHero';
import { SoundToggle } from './components/SoundToggle';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyFawaboSection } from './components/WhyFawaboSection';
import { auth } from './lib/firebase';
import {
  BP,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
} from './lib/gsapSetup';
import type { CartItem, ConsultationType, RemedyItem } from './types';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [darkInkToggle, setDarkInkToggle] = useState(false);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [preselectedType, setPreselectedType] =
    useState<ConsultationType>('voyance');

  const lenisRef = useRef<Lenis | null>(null);

  // Firebase Auth listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  // Wait for Syncopate 700, Cormorant Garamond 600, and Krona One 400 before GSAP + Slat init
  useEffect(() => {
    let active = true;
    const loadFonts = async () => {
      try {
        await Promise.race([
          Promise.all([
            document.fonts.load('700 100px Syncopate'),
            document.fonts.load('600 40px "Cormorant Garamond"'),
            document.fonts.load('20px "Krona One"'),
          ]),
          new Promise((resolve) => window.setTimeout(resolve, 2500)),
        ]);
      } catch {
        // Proceed with fallback fonts if font loading throws
      }
      if (active) {
        setFontsReady(true);
        window.requestAnimationFrame(() => {
          ScrollTrigger.refresh();
        });
      }
    };
    void loadFonts();
    return () => {
      active = false;
    };
  }, []);

  // Lenis smooth scroll + GSAP ticker + BP breakpoint reload + SoundToggle contrast detector
  useEffect(() => {
    const reduced = prefersReducedMotion();
    let wasDesktop = window.innerWidth >= BP;

    const updateSoundInk = () => {
      // Only while hovering at top over the full-screen dark hero photo use light bars;
      // everywhere else on the white background use dark ink bars.
      setDarkInkToggle(window.scrollY > window.innerHeight * 0.72);
    };

    if (!reduced) {
      const lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        infinite: false,
        autoRaf: false,
      });
      lenisRef.current = lenis;

      const onTick = (time: number) => {
        lenis.raf(time * 1000);
      };

      const onLenisScroll = () => {
        ScrollTrigger.update();
        updateSoundInk();
      };

      lenis.on('scroll', onLenisScroll);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      const onResize = () => {
        const isDesktop = window.innerWidth >= BP;
        if (isDesktop !== wasDesktop) {
          window.location.reload();
          return;
        }
        wasDesktop = isDesktop;
        updateSoundInk();
      };

      window.addEventListener('resize', onResize);
      updateSoundInk();

      return () => {
        window.removeEventListener('resize', onResize);
        gsap.ticker.remove(onTick);
        lenis.off('scroll', onLenisScroll);
        lenis.destroy();
        lenisRef.current = null;
      };
    }

    const onScrollSimple = () => updateSoundInk();
    const onResizeSimple = () => {
      const isDesktop = window.innerWidth >= BP;
      if (isDesktop !== wasDesktop) {
        window.location.reload();
        return;
      }
      wasDesktop = isDesktop;
      updateSoundInk();
    };
    window.addEventListener('scroll', onScrollSimple, { passive: true });
    window.addEventListener('resize', onResizeSimple);
    updateSoundInk();

    return () => {
      window.removeEventListener('scroll', onScrollSimple);
      window.removeEventListener('resize', onResizeSimple);
    };
  }, []);

  // Refresh ScrollTrigger once fonts settle
  useEffect(() => {
    if (!fontsReady) return;
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
    return () => window.clearTimeout(id);
  }, [fontsReady]);

  const handleScrollTo = useCallback((selector: string) => {
    const cleanTarget = selector.startsWith('#') ? selector : `#${selector}`;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(cleanTarget, { duration: 1.6 });
    } else {
      const el = document.querySelector(cleanTarget);
      if (el) {
        el.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    }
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
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      if (prev.length >= 15) {
        return prev;
      }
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
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const handleBookConsultation = useCallback(
    (type?: ConsultationType) => {
      if (type) {
        setPreselectedType(type);
      }
      handleScrollTo('#consultation');
    },
    [handleScrollTo],
  );

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#ffffff] text-[#141216] flex flex-col relative selection:bg-[#8A621E]/20 selection:text-[#141216]">
          <main className="flex-1">
            <SavarraHero
              fontsReady={fontsReady}
              cartCount={cartCount}
              onOpenCart={() => setCartOpen(true)}
              onScrollTo={handleScrollTo}
            />

            <PrologueSection fontsReady={fontsReady} />

            <WhyFawaboSection
              fontsReady={fontsReady}
              onScrollTo={handleScrollTo}
            />

            <RemediesCatalog
              onAddToCart={handleAddToCart}
              cartCount={cartCount}
              onOpenCart={() => setCartOpen(true)}
              cartIds={cartIds}
            />

            <LoveSanctuarySection
              onSelectLoveConsultation={() => handleBookConsultation('amour')}
              onAddToCart={(item) => {
                handleAddToCart(item);
                setCartOpen(true);
              }}
            />

            <ConsultationStudio
              user={user}
              authReady={authReady}
              preselectedType={preselectedType}
              cartItems={cartItems}
              onClearCart={handleClearCart}
              onRemoveCartItem={handleRemoveCartItem}
            />

            <TestimonialsSection user={user} />

            <BlogSection
              user={user}
              onBookClick={() => handleBookConsultation()}
            />
          </main>

          <Footer onScrollTo={handleScrollTo} />

          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            items={cartItems}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveCartItem}
            onProceedToBooking={() => handleBookConsultation()}
          />

          <SoundToggle darkInk={darkInkToggle} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
