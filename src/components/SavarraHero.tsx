import { ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { IMG_HERO, IMG_REMEDES } from '../data/catalog';
import {
  BP,
  durL,
  gsap,
  prefersReducedMotion,
  SplitText,
  stagger,
} from '../lib/gsapSetup';
import {
  createBirdsTexture,
  createHillsTexture,
  createMistTexture,
  createSacredTreeTexture,
  createWordmarkTexture,
  slatCanvas,
} from '../lib/slatRenderer';

interface SavarraHeroProps {
  fontsReady: boolean;
  cartCount: number;
  onOpenCart: () => void;
  onScrollTo: (selector: string) => void;
}

export function SavarraHero({
  fontsReady,
  cartCount,
  onOpenCart,
  onScrollTo,
}: SavarraHeroProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const heroWRef = useRef<HTMLDivElement>(null);
  const heroSRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const wordmarkCanvasRef = useRef<HTMLCanvasElement>(null);
  const introBgCanvasRef = useRef<HTMLCanvasElement>(null);
  const introOverCanvasRef = useRef<HTMLCanvasElement>(null);

  const labelRef = useRef<HTMLParagraphElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const infoRowRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLAnchorElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const consultBtnRef = useRef<HTMLAnchorElement>(null);

  const [menuOpen, setMenuOpen] = useState(false);

  // Wordmark & Intro WebGL Slat Renderers + GSAP Choreography
  useEffect(() => {
    if (!fontsReady) return;
    const reduced = prefersReducedMotion();
    const isDesktop = window.innerWidth >= BP;

    const cleanups: (() => void)[] = [];

    // 1. Giant FAWABO Slat Wordmark
    if (wordmarkCanvasRef.current) {
      const cols = isDesktop ? 240 : 150;
      const tex = createWordmarkTexture('FAWABO', cols);
      const ctrl = slatCanvas(
        wordmarkCanvasRef.current,
        [
          {
            type: 'canvas',
            el: tex,
            config: {
              xSquares: cols,
              ySquares: 60,
              blackPoint: 255,
              whitePoint: reduced ? 0 : 255.5,
              bgOpacity: 0,
              fillOpacity: 1,
            },
          },
        ],
        { bg: '#120c07', fill: '#f0e2d4' },
      );

      if (!reduced && ctrl.layers[0]) {
        const tween = gsap.to(ctrl.layers[0].config, {
          whitePoint: 0,
          duration: 1.6,
          delay: 0.35,
          ease: 'Out',
          onUpdate: () => ctrl.render(),
        });
        cleanups.push(() => tween.kill());
      }
      cleanups.push(() => ctrl.destroy());
    }

    // 2. Intro Over & Bg Slat Scenes (on #c09272 sand stage)
    if (introOverCanvasRef.current) {
      const hillsTex = createHillsTexture();
      const mistTex = createMistTexture();
      const treeTex = createSacredTreeTexture();
      const birdsTex = createBirdsTexture();

      const layers = [
        {
          type: 'canvas' as const,
          el: hillsTex,
          cut: 0.003,
          config: {
            x: 0,
            y: '40%',
            width: '100%',
            height: '60%',
            blackPoint: 25,
            whitePoint: 200,
            xSquares: 140,
            ySquares: 90,
          },
        },
        ...(isDesktop
          ? [
              {
                type: 'canvas' as const,
                el: treeTex,
                config: {
                  x: '70%',
                  y: '42%',
                  width: '43.5%',
                  height: '52%',
                  blackPoint: 55,
                  whitePoint: 175,
                  xSquares: 150,
                  ySquares: 100,
                },
              },
              {
                type: 'image' as const,
                src: IMG_REMEDES,
                cut: 0.04,
                config: {
                  x: '4%',
                  y: '72%',
                  width: '54%',
                  height: '28%',
                  blackPoint: 35,
                  whitePoint: 235,
                  xSquares: 180,
                  ySquares: 120,
                },
              },
              {
                type: 'canvas' as const,
                el: mistTex,
                config: {
                  x: '5%',
                  y: '25%',
                  width: '65%',
                  height: '45vw',
                  gamma: 0.55,
                  blackPoint: 25,
                  whitePoint: 255,
                  xSquares: 120,
                  ySquares: 80,
                },
              },
            ]
          : []),
        {
          type: 'canvas' as const,
          el: birdsTex,
          config: {
            x: '-33.33%',
            y: '30%',
            width: isDesktop ? '33.33%' : '66.66%',
            height: isDesktop ? '33.33vw' : '66.66vw',
            blackPoint: 255,
            whitePoint: 0,
            xSquares: 110,
            ySquares: 90,
          },
        },
      ];

      const overCtrl = slatCanvas(introOverCanvasRef.current, layers, {
        bg: '#ffffff',
        fill: '#141216',
      });

      if (!reduced && areaRef.current) {
        const hillsLayer = overCtrl.layers[0];
        if (hillsLayer) {
          const st1 = gsap.to(hillsLayer.config, {
            blackPoint: 45,
            whitePoint: 175,
            ease: 'none',
            scrollTrigger: {
              trigger: areaRef.current,
              start: '50% bottom',
              end: 'bottom top',
              scrub: true,
            },
            onUpdate: () => overCtrl.render(),
          });
          cleanups.push(() => st1.kill());
        }

        const mistLayer = overCtrl.layers.find((l) => l.input.el === mistTex);
        if (mistLayer) {
          const stMist = gsap.to(mistLayer.config, {
            x: '-30%',
            ease: 'none',
            scrollTrigger: {
              trigger: areaRef.current,
              start: 'top bottom',
              end: 'bottom 50%',
              scrub: true,
            },
            onUpdate: () => overCtrl.render(),
          });
          cleanups.push(() => stMist.kill());
        }

        const birdsLayer = overCtrl.layers.find((l) => l.input.el === birdsTex);
        if (birdsLayer) {
          const flyTl = gsap.to(birdsLayer.config, {
            x: '100%',
            duration: 5,
            ease: 'none',
            delay: 2,
            repeat: -1,
            repeatDelay: 4,
            onUpdate: () => overCtrl.render(),
          });
          cleanups.push(() => flyTl.kill());
        }
      }

      cleanups.push(() => overCtrl.destroy());
    }

    if (introBgCanvasRef.current && isDesktop) {
      const hillsTex = createHillsTexture();
      const mistTex = createMistTexture();
      const bgCtrl = slatCanvas(
        introBgCanvasRef.current,
        [
          {
            type: 'canvas',
            el: hillsTex,
            cut: 0.003,
            config: {
              x: 0,
              y: '45%',
              width: '100%',
              height: '60%',
              blackPoint: 0,
              whitePoint: 255,
              xSquares: 130,
              ySquares: 80,
            },
          },
          {
            type: 'canvas',
            el: mistTex,
            flipX: true,
            config: {
              x: '30%',
              y: 0,
              width: '65%',
              height: '45vw',
              gamma: 0.55,
              blackPoint: 25,
              whitePoint: 255,
            },
          },
        ],
        { bg: '#ffffff', fill: '#141216' },
      );

      if (!reduced && bgCtrl.layers[1] && areaRef.current) {
        const stBg = gsap.to(bgCtrl.layers[1].config, {
          x: '60%',
          ease: 'none',
          scrollTrigger: {
            trigger: areaRef.current,
            start: 'top bottom',
            end: 'bottom 50%',
            scrub: true,
          },
          onUpdate: () => bgCtrl.render(),
        });
        cleanups.push(() => stBg.kill());
      }
      cleanups.push(() => bgCtrl.destroy());
    }

    // 3. Hero Entrance & Scroll Choreography
    const ctx = gsap.context(() => {
      if (!reduced) {
        if (labelRef.current) {
          const split = new SplitText(labelRef.current, { type: 'words' });
          gsap.from(split.words, {
            scale: 0,
            opacity: 0,
            yPercent: gsap.utils.wrap([-150, 75, -75, 150]),
            duration: durL,
            delay: 0.25,
            stagger: { each: 0.04, from: 'random' },
            ease: 'Out',
          });
        }

        if (navRef.current) {
          gsap.from(navRef.current.children, {
            yPercent: 60,
            opacity: 0,
            duration: durL,
            delay: 0.3,
            stagger,
            ease: 'Out',
          });
        }

        if (infoRowRef.current) {
          gsap.from(infoRowRef.current.children, {
            yPercent: 60,
            opacity: 0,
            duration: durL,
            delay: 0.35,
            stagger,
            ease: 'Out',
          });
        }

        if (badgeRef.current) {
          gsap.from(badgeRef.current, {
            scale: 0,
            rotation: -25,
            opacity: 0,
            duration: durL,
            delay: 0.5,
            ease: 'Out',
          });
        }

        if (areaRef.current) {
          // Camera push on background courtyard photo
          if (heroImgRef.current) {
            gsap.to(heroImgRef.current, {
              scale: 1.18,
              ease: 'none',
              scrollTrigger: {
                trigger: areaRef.current,
                start: 'top top',
                end: '75% bottom',
                scrub: 0.25,
              },
            });
          }

          // Label + wordmark rise and scale down
          if (labelRef.current && wordmarkCanvasRef.current) {
            gsap.to([labelRef.current, wordmarkCanvasRef.current], {
              yPercent: isDesktop ? -90 : -60,
              scale: 0.55,
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: areaRef.current,
                start: 'top top',
                end: '48% bottom',
                scrub: 0.25,
              },
            });
          }

          // Whole hero shrinks into sand stage
          if (heroWRef.current) {
            gsap.to(heroWRef.current, {
              scale: isDesktop ? 0.34 : 0.55,
              ease: 'Out',
              scrollTrigger: {
                trigger: areaRef.current,
                start: isDesktop ? '65% bottom' : '50% bottom',
                end: 'bottom bottom',
                scrub: 1,
              },
            });
          }

          if (heroSRef.current) {
            gsap.to(heroSRef.current, {
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: areaRef.current,
                start: '60% bottom',
                end: '82% bottom',
                scrub: true,
              },
            });
          }
        }
      }
    }, areaRef);

    // 4. Magnetic buttons (hover-capable devices only)
    const canHover = window.matchMedia('(hover: hover)').matches;
    const magnetics: (HTMLElement | null)[] = [
      menuBtnRef.current,
      consultBtnRef.current,
      badgeRef.current,
    ];
    if (canHover && !reduced) {
      magnetics.forEach((el) => {
        if (!el) return;
        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) / rect.width;
          const dy = (e.clientY - (rect.top + rect.height / 2)) / rect.height;
          gsap.to(el, {
            x: (e.clientX - (rect.left + rect.width / 2)) * 0.35,
            y: (e.clientY - (rect.top + rect.height / 2)) * 0.35,
            rotation: dx * 4,
            duration: 0.6,
            ease: 'power3.out',
          });
          void dy;
        };
        const onLeave = () => {
          gsap.to(el, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 1.2,
            ease: 'elastic.out(1, 0.3)',
          });
        };
        el.addEventListener('mousemove', onMove);
        el.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          el.removeEventListener('mousemove', onMove);
          el.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [fontsReady]);

  const handleLink = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    setMenuOpen(false);
    onScrollTo(target);
  };

  return (
    <section
      id="top"
      ref={areaRef}
      className="hero-scroll-area relative bg-[#ffffff] h-[200vh] lg:h-[320vh]"
    >
      {/* Background Slat Scene (desktop) */}
      <canvas
        ref={introBgCanvasRef}
        className="hidden lg:block absolute top-[140vh] left-0 w-full h-[180vh] z-0 pointer-events-none"
      />

      {/* Sticky Hero Frame */}
      <div
        ref={heroWRef}
        className="hero-w sticky top-0 h-screen w-full overflow-hidden z-[1] bg-[#141216]"
      >
        <img
          ref={heroImgRef}
          src={IMG_HERO}
          alt="Sanctuaire spirituel de Maître FAWABO éclairé à la bougie"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover will-change-transform"
        />

        <div
          ref={heroSRef}
          className="hero-s hero-scrim relative z-[2] w-full h-full"
        >
          {/* Top Navigation Bar */}
          <nav
            ref={navRef}
            aria-label="Navigation principale"
            className="absolute top-[calc(22*var(--u))] lg:top-[calc(30*var(--u))] inset-x-0 h-[calc(40*var(--u))] px-[calc(18*var(--u))] lg:px-[calc(36*var(--u))] flex items-center justify-between z-20"
          >
            {/* Left */}
            <div className="flex items-center gap-[calc(24*var(--u))] lg:gap-[calc(42*var(--u))]">
              <button
                ref={menuBtnRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                className="inline-flex items-center gap-[calc(12*var(--u))] lg:gap-[calc(14*var(--u))] text-[#f0e2d4] cursor-pointer py-2"
              >
                <span
                  aria-hidden="true"
                  className="w-[calc(24*var(--u))] lg:w-[calc(30*var(--u))] h-[calc(13*var(--u))] border-t-[calc(2*var(--u))] border-b-[calc(2*var(--u))] border-[#f0e2d4]"
                />
                <span className="lbl text-[max(11px,calc(13*var(--u)))] whitespace-nowrap">
                  MENU
                </span>
              </button>

              <a
                href="#remedes"
                onClick={(e) => handleLink(e, '#remedes')}
                className="hidden lg:inline-block lbl text-[max(11px,calc(13*var(--u)))] text-[#f0e2d4] hover:text-[#c9926a] transition-colors whitespace-nowrap"
              >
                REMÈDES
              </a>

              <a
                href="#blog"
                onClick={(e) => handleLink(e, '#blog')}
                className="hidden lg:inline-block lbl text-[max(11px,calc(13*var(--u)))] text-[#f0e2d4] hover:text-[#c9926a] transition-colors whitespace-nowrap"
              >
                BLOG
              </a>
            </div>

            {/* Center Brand Wordmark */}
            <a
              href="#top"
              onClick={(e) => handleLink(e, '#top')}
              className="font-wide font-bold text-[calc(18*var(--u))] lg:text-[calc(30*var(--u))] tracking-[0.01em] text-[#f0e2d4] whitespace-nowrap"
            >
              FAWABO
            </a>

            {/* Right */}
            <div className="flex items-center gap-[calc(14*var(--u))] lg:gap-[calc(26*var(--u))]">
              {cartCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex items-center gap-1.5 lbl text-[max(11px,calc(12*var(--u)))] text-[#f0e2d4] hover:text-[#c9926a] cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-[#c9926a]" />
                  <span>({cartCount})</span>
                </button>
              )}

              <a
                href="#temoignages"
                onClick={(e) => handleLink(e, '#temoignages')}
                className="hidden lg:inline-block lbl text-[max(11px,calc(13*var(--u)))] text-[#f0e2d4] hover:text-[#c9926a] transition-colors whitespace-nowrap"
              >
                AVIS
              </a>

              <a
                ref={consultBtnRef}
                href="#consultation"
                onClick={(e) => handleLink(e, '#consultation')}
                className="lbl inline-flex items-center justify-center h-[calc(32*var(--u))] lg:h-[calc(35*var(--u))] px-[calc(14*var(--u))] lg:px-[calc(22*var(--u))] rounded-full bg-[#c9926a] text-[#f0e2d4] text-[max(11px,calc(12.5*var(--u)))] hover:bg-[#b57e56] transition-colors whitespace-nowrap"
              >
                CONSULTATION
              </a>
            </div>
          </nav>

          {/* Left Kicker Label */}
          <p
            ref={labelRef}
            className="lbl absolute left-[calc(20*var(--u))] top-[calc(78*var(--u))] lg:left-[calc(52*var(--u))] lg:top-[calc(132*var(--u))] text-[max(11px,calc(13*var(--u)))] lg:text-[calc(22*var(--u))] tracking-[0.09em] text-[#f0e2d4] z-10"
          >
            SANCTUAIRE SPIRITUEL
          </p>

          {/* Circular Seal Badge */}
          <a
            ref={badgeRef}
            href="#consultation"
            onClick={(e) => handleLink(e, '#consultation')}
            className="lbl absolute left-1/2 -translate-x-1/2 top-[calc(128*var(--u))] lg:top-auto lg:left-[calc(50%-58*var(--u))] lg:translate-x-0 lg:bottom-[max(calc(372*var(--u)),calc(18px+182*var(--u)))] w-[calc(100*var(--u))] h-[calc(100*var(--u))] lg:w-[calc(146*var(--u))] lg:h-[calc(146*var(--u))] rounded-full border-[calc(1.5*var(--u))] border-[#f0e2d4]/90 flex flex-col items-center justify-center text-center text-[max(11px,calc(12*var(--u)))] leading-[1.35] text-[#f0e2d4] hover:border-[#c9926a] hover:bg-[#120c07]/40 transition-colors z-10"
          >
            <span>CONSULTER</span>
            <span>FAWABO</span>
          </a>

          {/* Giant WebGL Slat Wordmark */}
          <div className="wordmark-w wordmark-glow absolute left-1/2 -translate-x-1/2 bottom-[calc(44px+92*var(--u))] lg:bottom-[max(calc(176*var(--u)),8px)] w-[calc(358*var(--u))] h-[calc(70*var(--u))] lg:w-[calc(980*var(--u))] lg:h-[calc(182*var(--u))] z-10 pointer-events-none">
            <canvas
              ref={wordmarkCanvasRef}
              className="w-full h-full block"
              aria-label="FAWABO"
            />
          </div>

          {/* Bottom 3-Column Info Row */}
          <div
            ref={infoRowRef}
            className="absolute left-[calc(14*var(--u))] right-[calc(14*var(--u))] bottom-[34px] lg:left-[calc(425*var(--u))] lg:right-[calc(10*var(--u))] lg:bottom-[calc(52*var(--u))] grid grid-cols-3 text-center text-[#f0e2d4] z-10"
          >
            <div className="px-2">
              <p className="lbl text-[max(11px,calc(13.5*var(--u)))] tracking-[0.06em]">
                VOYANCE SACRÉE
              </p>
              <p className="lbl text-[max(11px,calc(9.5*var(--u)))] tracking-[0.08em] opacity-90 mt-1 hidden sm:block">
                CLARTÉ &amp; LECTURE
              </p>
            </div>

            <div className="relative px-2">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[calc(-6*var(--u))] bottom-[calc(-6*var(--u))] w-[calc(1.5*var(--u))] bg-[#f0e2d4]/80"
              />
              <p className="lbl text-[max(11px,calc(13.5*var(--u)))] tracking-[0.06em]">
                GUÉRISON PURE
              </p>
              <p className="lbl text-[max(11px,calc(9.5*var(--u)))] tracking-[0.08em] opacity-90 mt-1 hidden sm:block">
                SAVONS &amp; PLANTES
              </p>
            </div>

            <div className="relative px-2">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[calc(-6*var(--u))] bottom-[calc(-6*var(--u))] w-[calc(1.5*var(--u))] bg-[#f0e2d4]/80"
              />
              <p className="lbl text-[max(11px,calc(13.5*var(--u)))] tracking-[0.06em]">
                AMOUR ÉTERNEL
              </p>
              <p className="lbl text-[max(11px,calc(9.5*var(--u)))] tracking-[0.08em] opacity-90 mt-1 hidden sm:block">
                RETOUR &amp; UNIONS
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Foreground Intro WebGL Slat Scene */}
      <canvas
        ref={introOverCanvasRef}
        className="absolute top-[100vh] lg:top-[140vh] left-0 w-full h-[100vh] lg:h-[180vh] z-[2] pointer-events-none"
      />

      {/* Slide-out Sanctuary Navigation Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#ffffff]/97 backdrop-blur-md flex flex-col justify-between p-6 sm:p-12 text-[#141216]"
          role="dialog"
          aria-modal="true"
          aria-label="Menu du sanctuaire FAWABO"
        >
          <div className="flex items-center justify-between">
            <span className="font-wide font-bold text-2xl text-[#141216]">
              FAWABO
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fermer le menu"
              className="w-11 h-11 rounded-full border border-stone-300 text-[#141216] flex items-center justify-center hover:border-[#8A621E] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex flex-col space-y-4 sm:space-y-6 my-auto">
            {[
              { href: '#prologue', label: '01 · Prologue Spirituel' },
              { href: '#univers', label: '02 · L’Art de FAWABO' },
              { href: '#remedes', label: '03 · Savons, Parfums & Pharmacopée' },
              { href: '#amour', label: '04 · Côté Amour & Unions' },
              { href: '#consultation', label: '05 · Rendez-vous & Paiement' },
              { href: '#temoignages', label: '06 · Témoignages Vérifiés' },
              { href: '#blog', label: '07 · Blog & Rituels' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, item.href)}
                className="font-serif text-3xl sm:text-5xl font-semibold text-[#141216] hover:text-[#8A621E] transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6">
            <p className="lbl text-xs text-[#8A621E]">
              Consultations confidentielles · 7j/7
            </p>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenCart();
              }}
              className="lbl text-xs px-5 py-2.5 rounded-full border border-stone-300 text-[#141216] hover:border-[#8A621E] cursor-pointer"
            >
              Ma Sélection ({cartCount})
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
