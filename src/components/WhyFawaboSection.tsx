import { useEffect, useRef } from 'react';
import { IMG_AMOUR, IMG_REMEDES, IMG_SAVONS } from '../data/catalog';
import {
  BP,
  durL,
  gsap,
  prefersReducedMotion,
  SplitText,
} from '../lib/gsapSetup';
import {
  createBirdsTexture,
  createSacredTreeTexture,
  slatCanvas,
} from '../lib/slatRenderer';

interface WhyFawaboSectionProps {
  fontsReady: boolean;
  onScrollTo: (selector: string) => void;
}

function seededRand(seed: number) {
  let s = seed % 2147483647;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function WhyFawaboSection({
  fontsReady,
  onScrollTo,
}: WhyFawaboSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const titleBlockRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const card1Ref = useRef<HTMLAnchorElement>(null);
  const card2Ref = useRef<HTMLAnchorElement>(null);
  const card3Ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!fontsReady) return;
    const reduced = prefersReducedMotion();
    const isDesktop = window.innerWidth >= BP;
    const cleanups: (() => void)[] = [];

    // 1. WebGL Slat Canvas (#edd9cf cream stage, #29190c umber bars)
    if (canvasRef.current) {
      const birdsTex = createBirdsTexture();
      const treeTex = createSacredTreeTexture();

      const getDesktopPct = (rect: [number, number, number, number]) => ({
        x: `${(rect[0] / 1440) * 100}%`,
        y: `${(rect[1] / 900) * 100}%`,
        width: `${(rect[2] / 1440) * 100}%`,
        height: `${(rect[3] / 900) * 100}%`,
      });

      const egretsRect = isDesktop
        ? getDesktopPct([130, 102, 317, 316])
        : { x: '52%', y: '0%', width: '46%', height: '18%' };
      const topTreeRect = isDesktop
        ? getDesktopPct([1110, 35, 300, 452])
        : { x: '62%', y: '1%', width: '34%', height: '13%' };
      const botTreeRect = isDesktop
        ? getDesktopPct([15, 560, 200, 301])
        : { x: '2%', y: '86%', width: '30%', height: '12%' };

      const ctrl = slatCanvas(
        canvasRef.current,
        [
          {
            type: 'canvas',
            el: birdsTex,
            config: {
              ...egretsRect,
              xSquares: 140,
              ySquares: 120,
              blackPoint: reduced ? 200 : 256,
              whitePoint: reduced ? 55 : 255,
              bgOpacity: 0,
            },
          },
          {
            type: 'canvas',
            el: treeTex,
            flipX: true,
            config: {
              ...topTreeRect,
              gamma: 0.6,
              xSquares: 170,
              ySquares: 150,
              blackPoint: reduced ? 30 : 256,
              whitePoint: reduced ? 235 : 255,
              bgOpacity: 0,
            },
          },
          {
            type: 'canvas',
            el: treeTex,
            config: {
              ...botTreeRect,
              gamma: 0.6,
              xSquares: 170,
              ySquares: 150,
              blackPoint: reduced ? 30 : 256,
              whitePoint: reduced ? 235 : 255,
              bgOpacity: 0,
            },
          },
        ],
        { bg: '#ffffff', fill: '#141216' },
      );

      if (!reduced && sectionRef.current) {
        // Draw-in tween on scroll
        const [birdsLayer, topTreeLayer, botTreeLayer] = ctrl.layers;
        if (birdsLayer) {
          const t1 = gsap.to(birdsLayer.config, {
            blackPoint: 200,
            whitePoint: 55,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top -60%',
              scrub: true,
            },
            onUpdate: () => ctrl.render(),
          });
          cleanups.push(() => t1.kill());

          const fly = gsap.to(birdsLayer.config, {
            x: '100%',
            duration: 7,
            ease: 'none',
            repeat: -1,
            repeatDelay: 2,
            paused: true,
            onUpdate: () => ctrl.render(),
          });
          const io = new IntersectionObserver(
            (entries) => {
              if (entries.some((e) => e.isIntersecting)) fly.play();
              else fly.pause();
            },
            { threshold: 0.05 },
          );
          io.observe(sectionRef.current);
          cleanups.push(() => {
            fly.kill();
            io.disconnect();
          });
        }

        [topTreeLayer, botTreeLayer].forEach((layer) => {
          if (!layer) return;
          const t = gsap.to(layer.config, {
            blackPoint: 30,
            whitePoint: 235,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 80%',
              end: 'top -60%',
              scrub: true,
            },
            onUpdate: () => ctrl.render(),
          });
          cleanups.push(() => t.kill());
        });
      }

      cleanups.push(() => ctrl.destroy());
    }

    // 2. Title & Flying Cards Motion
    const ctx = gsap.context(() => {
      if (!reduced && sectionRef.current) {
        if (labelRef.current) {
          const split = new SplitText(labelRef.current, { type: 'words' });
          gsap.from(split.words, {
            scale: 0,
            opacity: 0,
            duration: durL,
            stagger: 0.05,
            ease: 'Out',
            scrollTrigger: {
              trigger: labelRef.current,
              start: 'top 90%',
              once: true,
            },
          });
        }

        const cards = [card1Ref.current, card2Ref.current, card3Ref.current];

        if (isDesktop) {
          if (titleBlockRef.current) {
            gsap.fromTo(
              titleBlockRef.current,
              { scale: 0 },
              {
                scale: 1,
                ease: 'InOut',
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: 'top 70%',
                  end: 'top -40%',
                  scrub: true,
                },
              },
            );
          }

          const rand = seededRand(3);
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
            },
          });

          cards.forEach((card, i) => {
            if (!card) return;
            const signX = rand() > 0.5 ? 1 : -1;
            const signY = rand() > 0.5 ? 1 : -1;
            const signR = rand() > 0.5 ? 1 : -1;
            const rx = (10 * rand() + 20) * signX;
            const ry = 5 * signY + 75 + (i % 2 === 0 ? 15 : -15);
            const rrot = (5 * rand() + 5) * signR;

            const rect = card.getBoundingClientRect();
            const startX = window.innerWidth - rect.left + 40;

            tl.fromTo(
              card,
              {
                x: startX,
                xPercent: rx,
                yPercent: ry,
                rotation: rrot,
              },
              {
                x: 0,
                xPercent: 0,
                yPercent: 0,
                rotation: 0,
                ease: 'Out',
                duration: 1,
              },
              i * 0.45,
            );
          });
          tl.to({}, { duration: 0.35 });
        } else {
          cards.forEach((card) => {
            if (!card) return;
            gsap.from(card, {
              scale: 0,
              rotateY: -90,
              rotation: -25,
              transformPerspective: 1000,
              duration: durL,
              delay: 0.2,
              ease: 'Out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                toggleActions: 'play none none reset',
              },
            });
          });
        }
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [fontsReady]);

  const handleCardClick = (e: React.MouseEvent, target: string) => {
    e.preventDefault();
    onScrollTo(target);
  };

  return (
    <section
      id="univers"
      ref={sectionRef}
      className="relative bg-[#ffffff] text-[#141216] lg:h-[260vh]"
    >
      <div className="why-sticky relative lg:sticky lg:top-0 lg:h-screen w-full overflow-hidden py-[calc(64*var(--u))] lg:py-0">
        {/* Full-bleed White Slat Canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        {/* Desktop 1440u x 790u Frame / Mobile Flow */}
        <div className="why-frame relative z-10 px-[calc(20*var(--u))] lg:px-0 lg:absolute lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[calc(1440*var(--u))] lg:h-[calc(790*var(--u))]">
          {/* Title Block */}
          <div
            ref={titleBlockRef}
            className="mb-10 lg:mb-0 lg:absolute lg:left-[calc(165*var(--u))] lg:top-[calc(375*var(--u))] origin-[40%_60%]"
          >
            <p
              ref={labelRef}
              className="lbl prologue-dots text-[max(11px,calc(11.5*var(--u)))] text-[#8A621E] lg:ml-[calc(172*var(--u))] mb-4"
            >
              SINGULARITÉ
            </p>
            <h2 className="font-serif font-semibold uppercase text-[#141216] text-[calc(42*var(--u))] lg:text-[calc(86*var(--u))] leading-[0.76] tracking-[-0.012em]">
              <span className="block">POURQUOI FAWABO</span>
              <span className="block lg:pl-[calc(107*var(--u))] mt-2 lg:mt-3">
                TRANSFORME
              </span>
            </h2>
          </div>

          {/* 3 Flying Editorial Cards */}
          <div className="flex flex-col gap-6 lg:block">
            <a
              ref={card1Ref}
              href="#remedes"
              onClick={(e) => handleCardClick(e, '#remedes')}
              aria-label="Savons sacrés et parfums rituels"
              className="savarra-card relative block w-full aspect-[3/2] lg:aspect-auto lg:absolute lg:left-[calc(628*var(--u))] lg:top-[calc(93*var(--u))] lg:w-[calc(408*var(--u))] lg:h-[calc(275*var(--u))] z-[3] overflow-hidden shadow-[0_calc(10*var(--u))_calc(30*var(--u))_rgba(60,35,15,0.22)]"
            >
              <img
                src={IMG_SAVONS}
                alt="Savons sacrés et parfums rituels FAWABO"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#120c07]/80 to-transparent">
                <span className="lbl text-[max(11px,calc(11*var(--u)))] text-[#f0e2d4]">
                  Savons &amp; Parfums Rituels
                </span>
              </div>
              <span className="savarra-card-arrow" aria-hidden="true">
                <span className="savarra-card-chevron" />
              </span>
            </a>

            <a
              ref={card2Ref}
              href="#remedes"
              onClick={(e) => handleCardClick(e, '#remedes')}
              aria-label="Pharmacopée traditionnelle FAWABO"
              className="savarra-card relative block w-[78%] self-end lg:self-auto aspect-[3/2] lg:aspect-auto lg:absolute lg:left-[calc(1050*var(--u))] lg:top-[calc(143*var(--u))] lg:w-[calc(275*var(--u))] lg:h-[calc(182*var(--u))] z-[2] overflow-hidden shadow-[0_calc(10*var(--u))_calc(30*var(--u))_rgba(60,35,15,0.22)]"
            >
              <img
                src={IMG_REMEDES}
                alt="Médicaments traditionnels et racines sacrées FAWABO"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#120c07]/80 to-transparent">
                <span className="lbl text-[max(11px,calc(10*var(--u)))] text-[#f0e2d4]">
                  Pharmacopée
                </span>
              </div>
              <span className="savarra-card-arrow" aria-hidden="true">
                <span className="savarra-card-chevron" />
              </span>
            </a>

            <a
              ref={card3Ref}
              href="#amour"
              onClick={(e) => handleCardClick(e, '#amour')}
              aria-label="Retour d'affection et unions éternelles"
              className="savarra-card relative block w-full aspect-[3/2] lg:aspect-auto lg:absolute lg:left-[calc(964*var(--u))] lg:top-[calc(340*var(--u))] lg:w-[calc(409*var(--u))] lg:h-[calc(203*var(--u))] z-[2] overflow-hidden shadow-[0_calc(10*var(--u))_calc(30*var(--u))_rgba(60,35,15,0.22)]"
            >
              <img
                src={IMG_AMOUR}
                alt="Rituels d'amour et unions éternelles FAWABO"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#120c07]/80 to-transparent">
                <span className="lbl text-[max(11px,calc(11*var(--u)))] text-[#f0e2d4]">
                  Amour &amp; Unions Éternelles
                </span>
              </div>
              <span className="savarra-card-arrow" aria-hidden="true">
                <span className="savarra-card-chevron" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
