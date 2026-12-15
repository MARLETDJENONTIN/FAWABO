import { useEffect, useRef } from 'react';
import { IMG_HERO } from '../data/catalog';
import {
  BP,
  durL,
  gsap,
  prefersReducedMotion,
  SplitText,
} from '../lib/gsapSetup';
import {
  createBandStripTexture,
  createBirdsTexture,
  createSacredTreeTexture,
  slatCanvas,
} from '../lib/slatRenderer';

interface PrologueSectionProps {
  fontsReady: boolean;
}

export function PrologueSection({ fontsReady }: PrologueSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneCanvasRef = useRef<HTMLCanvasElement>(null);
  const bandCanvasRef = useRef<HTMLCanvasElement>(null);
  const quoteRef = useRef<HTMLHeadingElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!fontsReady) return;
    const reduced = prefersReducedMotion();
    const isDesktop = window.innerWidth >= BP;
    const cleanups: (() => void)[] = [];

    // 1. Prologue Full Slat Scene (bg #120c07, fill #f0e2d4)
    if (sceneCanvasRef.current) {
      const treeTex = createSacredTreeTexture();
      const birdsTex = createBirdsTexture();

      const ctrl = slatCanvas(
        sceneCanvasRef.current,
        [
          {
            type: 'canvas',
            el: treeTex,
            config: {
              x: isDesktop ? '-8%' : '-22%',
              y: isDesktop ? '8%' : '52%',
              width: isDesktop ? '36%' : '70%',
              height: isDesktop ? '90%' : '48%',
              blackPoint: 200,
              whitePoint: 25,
              xSquares: 125,
              ySquares: 150,
            },
          },
          {
            type: 'canvas',
            el: treeTex,
            flipX: true,
            config: {
              x: isDesktop ? '62%' : '52%',
              y: isDesktop ? '40%' : '64%',
              width: isDesktop ? '24%' : '52%',
              height: isDesktop ? '58%' : '36%',
              blackPoint: 200,
              whitePoint: 25,
              xSquares: 110,
              ySquares: 130,
            },
          },
          {
            type: 'image',
            src: IMG_HERO,
            cut: 0.04,
            config: {
              x: isDesktop ? '6%' : '-4%',
              y: isDesktop ? '52%' : '72%',
              width: isDesktop ? '48%' : '92%',
              height: isDesktop ? '38%' : '26%',
              blackPoint: 215,
              whitePoint: 30,
              xSquares: 190,
              ySquares: 120,
            },
          },
          {
            type: 'canvas',
            el: birdsTex,
            config: {
              x: isDesktop ? '-20%' : '-50%',
              y: isDesktop ? '39%' : '40%',
              width: isDesktop ? '20%' : '50%',
              height: isDesktop ? '20vw' : '50vw',
              blackPoint: 255,
              whitePoint: 0,
              xSquares: 140,
              ySquares: 140,
            },
          },
        ],
        { bg: '#ffffff', fill: '#141216' },
      );

      if (!reduced && ctrl.layers[3] && sectionRef.current) {
        const flight = gsap.to(ctrl.layers[3].config, {
          x: '100%',
          duration: isDesktop ? 7 : 5,
          ease: 'none',
          repeat: -1,
          repeatDelay: 2,
          paused: true,
          onUpdate: () => ctrl.render(),
        });

        const io = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              flight.play();
            } else {
              flight.pause();
            }
          },
          { threshold: 0.05 },
        );
        io.observe(sectionRef.current);
        cleanups.push(() => {
          flight.kill();
          io.disconnect();
        });
      }

      cleanups.push(() => ctrl.destroy());
    }

    // 2. Band Strip Transition Canvas (dark #120c07 -> cream #edd9cf)
    if (bandCanvasRef.current) {
      const stripTex = createBandStripTexture();
      const stripCtrl = slatCanvas(
        bandCanvasRef.current,
        [
          {
            type: 'canvas',
            el: stripTex,
            cut: 0.002,
            config: {
              x: 0,
              y: 0,
              width: '100%',
              height: '100%',
              xSquares: 150,
              ySquares: 40,
              blackPoint: 255,
              whitePoint: 0,
            },
          },
        ],
        { bg: '#ffffff', fill: '#f3efe8' },
      );
      cleanups.push(() => stripCtrl.destroy());
    }

    // 3. SplitText Quote Scrub & Label Reveal
    const ctx = gsap.context(() => {
      if (!reduced) {
        if (quoteRef.current && sectionRef.current) {
          const split = new SplitText(quoteRef.current, { type: 'chars' });
          gsap.from(split.chars, {
            opacity: 0.12,
            stagger: 0.1,
            ease: 'Out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 60%',
              scrub: true,
            },
          });
        }

        if (labelRef.current) {
          const splitL = new SplitText(labelRef.current, { type: 'words' });
          gsap.from(splitL.words, {
            scale: 0,
            opacity: 0,
            duration: durL,
            stagger: 0.06,
            ease: 'Out',
            scrollTrigger: {
              trigger: labelRef.current,
              start: 'top bottom',
              once: true,
            },
          });
        }
      }
    }, sectionRef);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [fontsReady]);

  return (
    <div className="relative z-[3] bg-[#ffffff] border-t border-stone-200/70">
      <section
        id="prologue"
        ref={sectionRef}
        className="relative min-h-[100vh] lg:h-[118vh] bg-[#ffffff] overflow-hidden pt-[calc(70*var(--u))] pb-[calc(280*var(--u))] lg:py-0"
      >
        <canvas
          ref={sceneCanvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />

        <div className="relative z-10 px-[calc(20*var(--u))] lg:px-0 lg:absolute lg:right-[calc(52*var(--u))] lg:top-[calc(110*var(--u))] lg:w-[calc(620*var(--u))] lg:text-right">
          <h2
            ref={quoteRef}
            className="font-serif font-semibold uppercase text-[#141216] text-[calc(25*var(--u))] lg:text-[calc(44*var(--u))] leading-[1.03] tracking-[-0.005em]"
          >
            LÀ OÙ LES TRADITIONS VEILLENT DANS LE SILENCE DE LA NUIT ET OÙ LES
            PLANTES SACRÉES RÉPARENT LES DESTINS, FAWABO OUVRE UNE VOIE DE
            LUMIÈRE ET DE GUÉRISON
          </h2>
        </div>

        <p
          ref={labelRef}
          className="lbl prologue-dots absolute bottom-[calc(30*var(--u))] left-1/2 -translate-x-1/2 text-[max(11px,calc(11.5*var(--u)))] text-[#8A621E] whitespace-nowrap z-10"
        >
          PROLOGUE
        </p>
      </section>

      {/* Slat Band Strip Transition (#ffffff -> #f3efe8 -> #ffffff) */}
      <div className="band-strip relative w-full h-[10vh] lg:h-[16vh] bg-[#ffffff] overflow-hidden">
        <canvas
          ref={bandCanvasRef}
          className="w-full h-full block pointer-events-none"
        />
      </div>
    </div>
  );
}
