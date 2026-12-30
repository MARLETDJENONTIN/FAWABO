import { RotateCcw } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

interface FawaboAnimatedHeroProps {
  children: (emblem: ReactNode, replayButton: ReactNode) => ReactNode;
  className?: string;
}

const THEME = {
  aura1: [147, 51, 234] as const,
  aura2: [192, 132, 252] as const,
  aura3: [109, 40, 217] as const,
  spark: [242, 228, 255] as const,
  fg0: '#ffffff',
  fg1: '#f3e8ff',
  fg2: '#ffffff',
};

const LEAF_SPECS = [
  { x: -70, y: -45, rot: -92, s: 1.05 },
  { x: 70, y: -45, rot: 92, s: 1.05 },
  { x: -58, y: -66, rot: -45, s: 0.96 },
  { x: -48, y: -79, rot: -26, s: 1.04 },
  { x: -35, y: -72, rot: -55, s: 0.88 },
  { x: 58, y: -66, rot: 45, s: 0.96 },
  { x: 48, y: -79, rot: 26, s: 1.04 },
  { x: 35, y: -72, rot: 55, s: 0.88 },
  { x: -29, y: -85, rot: -22, s: 1.04 },
  { x: -18, y: -89, rot: -6, s: 1.1 },
  { x: -11, y: -76, rot: -38, s: 0.86 },
  { x: 29, y: -85, rot: 22, s: 1.04 },
  { x: 18, y: -89, rot: 6, s: 1.1 },
  { x: 11, y: -76, rot: 38, s: 0.86 },
  { x: 0, y: -88, rot: 0, s: 1.14 },
  { x: -7, y: -82, rot: -18, s: 0.88 },
  { x: 7, y: -82, rot: 18, s: 0.88 },
];

const OUTER_R = 166;
const INNER_R = 148;
const SEAL_CY = 192;
const OUTER_C = 2 * Math.PI * OUTER_R;
const INNER_C = 2 * Math.PI * INNER_R;
const TAIL_O = 115;
const TAIL_I = 90;
const NUM_DOTS = 72;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const prog = (time: number, a: number, b: number) => clamp01((time - a) / (b - a));
const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);
const easeOutQuint = (p: number) => 1 - Math.pow(1 - p, 5);
const easeInOutCubic = (p: number) =>
  p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

const NS = 'http://www.w3.org/2000/svg';
function createSvgEl(
  tag: string,
  attrs: Record<string, string | number>,
  parent: Element,
): SVGElement {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    n.setAttribute(k, String(v));
  }
  parent.appendChild(n);
  return n;
}

export function FawaboAnimatedHero({
  children,
  className = '',
}: FawaboAnimatedHeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const replayFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const svg = svgRef.current;
    if (!hero || !stage || !canvas || !svg) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const q = <T extends Element = SVGElement>(sel: string) =>
      svg.querySelector<T>(sel);

    const sacredHalo = q('#fw-sacred-halo');
    const sacredPetals = q('#fw-sacred-petals');
    const sacredTicks = q('#fw-sacred-ticks');
    const pulseLayer = q('#fw-pulse-layer');
    const outerRing = q('#fw-outer-ring');
    const innerRing = q('#fw-inner-ring');
    const cometOuterTail = q('#fw-comet-outer-tail');
    const cometInnerTail = q('#fw-comet-inner-tail');
    const sparkOuter = q('#fw-spark-outer');
    const sparkInner = q('#fw-spark-inner');
    const dotsLayer = q('#fw-dots-layer');
    const treeSeed = q('#fw-tree-seed');
    const treeTrunk = q('#fw-tree-trunk');
    const treeLeavesLayer = q('#fw-tree-leaves');
    const fawaboGroup = q('#fw-fawabo-group');
    const fawaboText = q('#fw-fawabo-text');
    const titleBlur = q('#fw-title-blur');
    const subGroup = q('#fw-sub-group');
    const subText = q('#fw-sub-text');
    const lineLeft = q('#fw-line-left');
    const lineRight = q('#fw-line-right');
    const diamondGroup = q('#fw-diamond-group');
    const diamondFlare = q('#fw-diamond-flare');
    const sheenRect = q('#fw-sheen-rect');
    const sheenText = q('#fw-sheen-text');

    if (
      !sacredHalo ||
      !sacredPetals ||
      !sacredTicks ||
      !pulseLayer ||
      !outerRing ||
      !innerRing ||
      !cometOuterTail ||
      !cometInnerTail ||
      !sparkOuter ||
      !sparkInner ||
      !dotsLayer ||
      !treeSeed ||
      !treeTrunk ||
      !treeLeavesLayer ||
      !fawaboGroup ||
      !fawaboText ||
      !titleBlur ||
      !subGroup ||
      !subText ||
      !lineLeft ||
      !lineRight ||
      !diamondGroup ||
      !diamondFlare ||
      !sheenRect ||
      !sheenText
    ) {
      return;
    }

    // Clear dynamic layers (safe for React StrictMode double-mount)
    sacredPetals.innerHTML = '';
    sacredTicks.innerHTML = '';
    pulseLayer.innerHTML = '';
    dotsLayer.innerHTML = '';
    treeLeavesLayer.innerHTML = '';

    // 1. Géométrie sacrée rotative
    for (let i = 0; i < 12; i++) {
      createSvgEl(
        'ellipse',
        {
          cx: '0',
          cy: '-176',
          rx: '28',
          ry: '62',
          fill: 'none',
          stroke: 'url(#fw-logo-grad)',
          'stroke-width': '0.65',
          transform: `rotate(${i * 30})`,
        },
        sacredPetals,
      );
    }
    for (let i = 0; i < 48; i++) {
      const rad = (i * Math.PI * 2) / 48;
      const r1 = i % 4 === 0 ? 182 : 187;
      const r2 = i % 4 === 0 ? 199 : 194;
      createSvgEl(
        'line',
        {
          x1: (Math.cos(rad) * r1).toFixed(1),
          y1: (Math.sin(rad) * r1).toFixed(1),
          x2: (Math.cos(rad) * r2).toFixed(1),
          y2: (Math.sin(rad) * r2).toFixed(1),
          stroke: 'url(#fw-logo-grad)',
          'stroke-width': i % 4 === 0 ? '1.1' : '0.6',
        },
        sacredTicks,
      );
    }

    const introWave1 = createSvgEl(
      'circle',
      { r: 10, fill: 'none', stroke: THEME.fg0, 'stroke-width': 2.4, opacity: 0 },
      pulseLayer,
    );
    const introWave2 = createSvgEl(
      'circle',
      { r: 10, fill: 'none', stroke: THEME.fg1, 'stroke-width': 1.3, opacity: 0 },
      pulseLayer,
    );

    outerRing.setAttribute('stroke-dasharray', String(OUTER_C));
    innerRing.setAttribute('stroke-dasharray', String(INNER_C));
    cometOuterTail.setAttribute('stroke-dasharray', `${TAIL_O} ${OUTER_C}`);
    cometInnerTail.setAttribute('stroke-dasharray', `${TAIL_I} ${INNER_C}`);

    const rootMeta = Array.from(
      svg.querySelectorAll<SVGPathElement>('#fw-tree-roots path'),
    ).map((p) => {
      const len = p.getTotalLength();
      p.setAttribute('stroke-dasharray', String(len));
      p.setAttribute('stroke-dashoffset', String(len));
      return { el: p, len };
    });

    const branchMeta = Array.from(
      svg.querySelectorAll<SVGPathElement>('#fw-tree-branches path'),
    ).map((p) => {
      const len = p.getTotalLength();
      p.setAttribute('stroke-dasharray', String(len));
      p.setAttribute('stroke-dashoffset', String(len));
      return { el: p, len };
    });

    const dots: { el: SVGElement; angle: number; baseR: number }[] = [];
    for (let i = 0; i < NUM_DOTS; i++) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / NUM_DOTS;
      const baseR = i % 6 === 0 ? 2.8 : 1.95;
      const c = createSvgEl(
        'circle',
        {
          cx: (400 + 157 * Math.cos(ang)).toFixed(2),
          cy: (SEAL_CY + 157 * Math.sin(ang)).toFixed(2),
          r: baseR,
          fill: 'url(#fw-logo-grad)',
          opacity: '0',
        },
        dotsLayer,
      );
      dots.push({ el: c, angle: (i * 2 * Math.PI) / NUM_DOTS, baseR });
    }

    const leaves = LEAF_SPECS.map((spec, idx) => {
      const g = createSvgEl(
        'g',
        {
          opacity: '0',
          transform: `translate(${spec.x} ${spec.y}) rotate(${spec.rot}) scale(0)`,
        },
        treeLeavesLayer,
      );
      createSvgEl(
        'path',
        { d: 'M 0 0 C -5.4 -5, -5 -13.5, 0 -18.5 C 5 -13.5, 5.4 -5, 0 0 Z' },
        g,
      );
      return {
        el: g,
        ...spec,
        delay: (Math.abs(spec.x) / 72) * 0.32 + (idx % 3) * 0.04,
      };
    });

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    let t = prefersReduced ? 6.0 : 0;
    let lastTs: number | null = null;
    let width = 1;
    let height = 1;
    let dpr = 1;
    let rafId = 0;

    const pointer = {
      x: 0.5,
      y: 0.5,
      tx: 0.5,
      ty: 0.5,
      active: false,
      lastX: 0,
      lastY: 0,
    };

    const clickPulses: { x: number; y: number; age: number; life: number }[] = [];
    const trailSparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      life: number;
      r: number;
    }[] = [];
    const canopySparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      age: number;
      life: number;
      r: number;
    }[] = [];

    const stars = Array.from({ length: 50 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.014,
      vy: -0.008 - Math.random() * 0.018,
      r: 0.8 + Math.random() * 2.0,
      depth: 0.35 + Math.random() * 0.85,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = hero.clientWidth || window.innerWidth;
      height = hero.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };
    window.addEventListener('resize', resize);
    resize();

    const spawnBurst = (normX: number, normY: number, count: number) => {
      clickPulses.push({ x: normX, y: normY, age: 0, life: 1.55 });
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25;
        const spd = 0.08 + Math.random() * 0.24;
        trailSparks.push({
          x: normX,
          y: normY,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.03,
          age: 0,
          life: 0.9 + Math.random() * 0.8,
          r: 1.2 + Math.random() * 2.6,
        });
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      pointer.tx = clamp01(nx);
      pointer.ty = clamp01(ny);
      pointer.active = true;

      const dist = Math.hypot(e.clientX - pointer.lastX, e.clientY - pointer.lastY);
      if (dist > 16 && trailSparks.length < 120) {
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        trailSparks.push({
          x: nx,
          y: ny,
          vx: (Math.random() - 0.5) * 0.025,
          vy: -0.02 - Math.random() * 0.035,
          age: 0,
          life: 0.65 + Math.random() * 0.55,
          r: 1.0 + Math.random() * 2.0,
        });
      }
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.tx = 0.5;
      pointer.ty = 0.5;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a')) return;
      const rect = hero.getBoundingClientRect();
      spawnBurst(
        (e.clientX - rect.left) / rect.width,
        (e.clientY - rect.top) / rect.height,
        24,
      );
    };

    hero.addEventListener('pointermove', onPointerMove);
    hero.addEventListener('pointerleave', onPointerLeave);
    hero.addEventListener('click', onClick);

    replayFnRef.current = () => {
      t = 0;
      canopySparks.length = 0;
      spawnBurst(0.7, 0.42, 18);
    };

    const drawCanvas = (time: number, dt: number) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const breath = 0.5 + 0.5 * Math.sin(time * 1.15);
      const clouds = [
        {
          x: 0.66 + Math.sin(time * 0.22) * 0.07 + (pointer.x - 0.5) * 0.06,
          y: 0.42 + Math.cos(time * 0.19) * 0.05,
          r: 0.44,
          col: THEME.aura1,
          a: 0.25 + breath * 0.08,
        },
        {
          x: 0.34 + Math.cos(time * 0.18) * 0.1,
          y: 0.32 + Math.sin(time * 0.25) * 0.06,
          r: 0.38,
          col: THEME.aura2,
          a: 0.12,
        },
        {
          x: 0.68 + Math.sin(time * 0.17) * 0.09,
          y: 0.56 + Math.cos(time * 0.21) * 0.06,
          r: 0.4,
          col: THEME.aura3,
          a: 0.22,
        },
      ];
      const env = easeOutCubic(prog(time, 0, 1.3));
      for (const c of clouds) {
        const cx = c.x * w;
        const cy = c.y * h;
        const rad = Math.max(w, h) * c.r;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, `rgba(${c.col[0]}, ${c.col[1]}, ${c.col[2]}, ${(c.a * env).toFixed(3)})`);
        g.addColorStop(1, `rgba(${c.col[0]}, ${c.col[1]}, ${c.col[2]}, 0)`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      const [sr, sg, sb] = THEME.spark;
      const maxLinkDist = Math.min(w, h) * 0.18;
      const starPts: { px: number; py: number; tw: number; r: number }[] = [];

      for (const s of stars) {
        if (!prefersReduced) {
          s.x = (s.x + s.vx * dt + 1) % 1;
          s.y = (s.y + s.vy * dt + 1) % 1;
        }
        const px = (s.x + (pointer.x - 0.5) * 0.04 * s.depth) * w;
        const py = (s.y + (pointer.y - 0.5) * 0.04 * s.depth) * h;
        const tw = 0.45 + 0.55 * Math.sin(time * 2.1 + s.phase);
        starPts.push({ px, py, tw, r: s.r });
      }

      ctx.lineWidth = 0.85 * dpr;
      for (let i = 0; i < starPts.length; i++) {
        const a = starPts[i];
        for (let j = i + 1; j < starPts.length; j++) {
          const b = starPts[j];
          const dist = Math.hypot(a.px - b.px, a.py - b.py);
          if (dist < maxLinkDist) {
            const op = (1 - dist / maxLinkDist) * 0.12 * env;
            ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
        if (pointer.active) {
          const mx = pointer.x * w;
          const my = pointer.y * h;
          const dMouse = Math.hypot(a.px - mx, a.py - my);
          if (dMouse < maxLinkDist * 1.15) {
            const op = (1 - dMouse / (maxLinkDist * 1.15)) * 0.28;
            ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }
        const rad = a.r * dpr;
        const alpha = (0.28 + 0.52 * a.tw) * env;
        const sgGrad = ctx.createRadialGradient(a.px, a.py, 0, a.px, a.py, rad * 3.2);
        sgGrad.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${alpha.toFixed(3)})`);
        sgGrad.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0)`);
        ctx.fillStyle = sgGrad;
        ctx.beginPath();
        ctx.arc(a.px, a.py, rad * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pollen lumineux depuis la couronne
      const isDesktop = width >= 1024;
      if (!prefersReduced && time > 2.9 && Math.random() < dt * 10 && canopySparks.length < 36) {
        canopySparks.push({
          x: (isDesktop ? 0.72 : 0.5) + (Math.random() - 0.5) * 0.14,
          y: (isDesktop ? 0.36 : 0.62) + (Math.random() - 0.5) * 0.08,
          vx: (Math.random() - 0.5) * 0.015,
          vy: -0.025 - Math.random() * 0.035,
          age: 0,
          life: 1.8 + Math.random() * 1.6,
          r: 0.9 + Math.random() * 1.8,
        });
      }
      for (let i = canopySparks.length - 1; i >= 0; i--) {
        const p = canopySparks[i];
        p.age += dt;
        if (p.age >= p.life) {
          canopySparks.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = Math.sin((p.age / p.life) * Math.PI);
        const px = p.x * w;
        const py = p.y * h;
        const rad = p.r * dpr;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad * 3);
        g.addColorStop(0, `rgba(${sr}, ${sg}, ${sb}, ${(k * 0.7).toFixed(3)})`);
        g.addColorStop(1, `rgba(${sr}, ${sg}, ${sb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad * 3, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = trailSparks.length - 1; i >= 0; i--) {
        const p = trailSparks[i];
        p.age += dt;
        if (p.age >= p.life) {
          trailSparks.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.96;
        p.vy *= 0.96;
        const k = 1 - p.age / p.life;
        const px = p.x * w;
        const py = p.y * h;
        const rad = p.r * dpr;
        const g = ctx.createRadialGradient(px, py, 0, px, py, rad * 3.4);
        g.addColorStop(0, `rgba(255,255,255,${(k * 0.88).toFixed(3)})`);
        g.addColorStop(0.4, `rgba(${THEME.aura2[0]}, ${THEME.aura2[1]}, ${THEME.aura2[2]}, ${(k * 0.45).toFixed(3)})`);
        g.addColorStop(1, `rgba(${THEME.aura2[0]}, ${THEME.aura2[1]}, ${THEME.aura2[2]}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, rad * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = clickPulses.length - 1; i >= 0; i--) {
        const cp = clickPulses[i];
        cp.age += dt;
        if (cp.age >= cp.life) {
          clickPulses.splice(i, 1);
          continue;
        }
        const p = easeOutCubic(cp.age / cp.life);
        const rad = 24 + p * Math.min(w, h) * 0.42;
        ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, ${((1 - p) * 0.55).toFixed(3)})`;
        ctx.lineWidth = (2.6 * (1 - p) + 0.5) * dpr;
        ctx.beginPath();
        ctx.arc(cp.x * w, cp.y * h, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const updateSVG = (time: number) => {
      pointer.x += (pointer.tx - pointer.x) * 0.08;
      pointer.y += (pointer.ty - pointer.y) * 0.08;
      if (!prefersReduced) {
        const rx = (0.5 - pointer.y) * 8;
        const ry = (pointer.x - 0.5) * 10;
        const tx = (pointer.x - 0.5) * 10;
        const ty = (pointer.y - 0.5) * 7;
        stage.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      }

      const haloIn = easeOutCubic(prog(time, 0.2, 2.2));
      sacredHalo.setAttribute('opacity', (haloIn * 0.85).toFixed(3));
      sacredHalo.setAttribute(
        'transform',
        `translate(400, ${SEAL_CY}) rotate(${(time * 4.5).toFixed(2)}) scale(${(0.76 + 0.24 * haloIn).toFixed(3)})`,
      );
      sacredPetals.setAttribute('transform', `rotate(${(-time * 7.2).toFixed(2)})`);

      const pSeed = prog(time, 0.05, 0.9);
      if (pSeed > 0 && pSeed < 1) {
        const sScale = Math.sin(pSeed * Math.PI);
        treeSeed.setAttribute('opacity', (sScale * 0.95).toFixed(3));
        treeSeed.setAttribute('r', (4 + sScale * 14).toFixed(1));
      } else {
        treeSeed.setAttribute('opacity', '0');
      }

      const pW1 = prog(time, 0.25, 2.1);
      introWave1.setAttribute('r', (12 + easeOutCubic(pW1) * 195).toFixed(1));
      introWave1.setAttribute('opacity', (pW1 > 0 && pW1 < 1 ? (1 - pW1) * 0.45 : 0).toFixed(3));

      const pW2 = prog(time, 1.55, 3.6);
      introWave2.setAttribute('r', (16 + easeOutCubic(pW2) * 230).toFixed(1));
      introWave2.setAttribute('opacity', (pW2 > 0 && pW2 < 1 ? (1 - pW2) * 0.36 : 0).toFixed(3));

      const pO = easeInOutCubic(prog(time, 0.3, 1.95));
      outerRing.setAttribute('stroke-dashoffset', (OUTER_C * (1 - pO)).toFixed(2));
      if (pO > 0.02 && pO < 0.985) {
        const ang = -Math.PI / 2 + pO * Math.PI * 2;
        sparkOuter.setAttribute('cx', (400 + OUTER_R * Math.cos(ang)).toFixed(2));
        sparkOuter.setAttribute('cy', (SEAL_CY + OUTER_R * Math.sin(ang)).toFixed(2));
        const fade = 1 - Math.max(0, (pO - 0.86) / 0.14);
        sparkOuter.setAttribute('opacity', fade.toFixed(3));
        cometOuterTail.setAttribute('stroke-dashoffset', (-(pO * OUTER_C - TAIL_O)).toFixed(2));
        cometOuterTail.setAttribute('opacity', (fade * 0.65).toFixed(3));
      } else {
        sparkOuter.setAttribute('opacity', '0');
        cometOuterTail.setAttribute('opacity', '0');
      }

      const pI = easeInOutCubic(prog(time, 0.5, 2.05));
      innerRing.setAttribute('stroke-dashoffset', (-INNER_C * (1 - pI)).toFixed(2));
      if (pI > 0.02 && pI < 0.985) {
        const ang = -Math.PI / 2 - pI * Math.PI * 2;
        sparkInner.setAttribute('cx', (400 + INNER_R * Math.cos(ang)).toFixed(2));
        sparkInner.setAttribute('cy', (SEAL_CY + INNER_R * Math.sin(ang)).toFixed(2));
        const fade = 1 - Math.max(0, (pI - 0.86) / 0.14);
        sparkInner.setAttribute('opacity', (fade * 0.88).toFixed(3));
        cometInnerTail.setAttribute('stroke-dashoffset', (pI * INNER_C).toFixed(2));
        cometInnerTail.setAttribute('opacity', (fade * 0.52).toFixed(3));
      } else {
        sparkInner.setAttribute('opacity', '0');
        cometInnerTail.setAttribute('opacity', '0');
      }

      const dotWave = prog(time, 1.0, 2.6) * (Math.PI * 2 + 0.5);
      const orbit = ((time - 2.6) * 1.25) % (Math.PI * 2);
      for (const d of dots) {
        if (time < 2.6) {
          const op = clamp01((dotWave - d.angle) / 0.25);
          d.el.setAttribute('opacity', op.toFixed(3));
          const pop = op > 0.1 && op < 0.95 ? 1.45 : 1;
          d.el.setAttribute('r', (d.baseR * pop).toFixed(2));
        } else {
          let diff = Math.abs(d.angle - orbit);
          if (diff > Math.PI) diff = Math.PI * 2 - diff;
          const pulse = Math.exp(-(diff * diff) / 0.28);
          d.el.setAttribute('opacity', (0.68 + 0.32 * pulse).toFixed(3));
          d.el.setAttribute('r', (d.baseR * (1 + 0.42 * pulse)).toFixed(2));
        }
      }

      const pTrunk = easeOutCubic(prog(time, 1.25, 2.15));
      treeTrunk.setAttribute('opacity', pTrunk.toFixed(3));
      treeTrunk.setAttribute(
        'transform',
        `translate(0 ${(1 - pTrunk) * 20}) scale(1 ${(0.3 + 0.7 * pTrunk).toFixed(3)})`,
      );

      const pRoots = easeOutCubic(prog(time, 1.45, 2.45));
      rootMeta.forEach((rm) =>
        rm.el.setAttribute('stroke-dashoffset', (rm.len * (1 - pRoots)).toFixed(2)),
      );

      const pBranches = easeOutCubic(prog(time, 1.75, 2.95));
      branchMeta.forEach((bm) =>
        bm.el.setAttribute('stroke-dashoffset', (bm.len * (1 - pBranches)).toFixed(2)),
      );

      for (const lf of leaves) {
        const pl = easeOutCubic(prog(time, 2.25 + lf.delay, 3.25 + lf.delay));
        const breatheLeaf =
          time > 3.4 ? 1 + 0.045 * Math.sin(time * 2.2 + lf.x * 0.08) : 1;
        lf.el.setAttribute('opacity', pl.toFixed(3));
        lf.el.setAttribute(
          'transform',
          `translate(${lf.x} ${lf.y}) rotate(${lf.rot}) scale(${(pl * lf.s * breatheLeaf).toFixed(3)})`,
        );
      }

      const pF = easeOutQuint(prog(time, 2.6, 4.0));
      fawaboGroup.setAttribute('opacity', pF.toFixed(3));
      fawaboGroup.setAttribute('transform', `translate(0 ${((1 - pF) * 20).toFixed(2)})`);
      const tracking = 0.28 - 0.14 * pF;
      fawaboText.setAttribute('letter-spacing', `${tracking.toFixed(3)}em`);
      sheenText.setAttribute('letter-spacing', `${tracking.toFixed(3)}em`);
      titleBlur.setAttribute('stdDeviation', ((1 - pF) * 7.5).toFixed(2));

      const pD = easeOutCubic(prog(time, 3.4, 4.1));
      diamondGroup.setAttribute('opacity', pD.toFixed(3));
      diamondGroup.setAttribute('transform', `translate(400, 496) scale(${pD.toFixed(3)})`);

      const pFlare = prog(time, 3.4, 4.45);
      const flare = pFlare > 0 && pFlare < 1 ? Math.sin(pFlare * Math.PI) : 0;
      diamondFlare.setAttribute('opacity', (flare * 0.92).toFixed(3));
      diamondFlare.setAttribute(
        'transform',
        `translate(400, 496) scale(${(0.35 + flare * 0.95).toFixed(3)}, ${(0.6 + flare * 0.45).toFixed(3)})`,
      );

      const pL = easeOutCubic(prog(time, 3.55, 4.65));
      lineLeft.setAttribute('x2', (380 - pL * 215).toFixed(1));
      lineRight.setAttribute('x2', (420 + pL * 215).toFixed(1));

      const pS = easeOutCubic(prog(time, 3.95, 5.05));
      subGroup.setAttribute('opacity', pS.toFixed(3));
      subGroup.setAttribute('transform', `translate(0 ${((1 - pS) * 12).toFixed(2)})`);
      subText.setAttribute('letter-spacing', `${(0.46 - 0.12 * pS).toFixed(3)}em`);

      const sheenCycle = time < 3.6 ? -1 : ((time - 3.6) % 5.5) / 1.45;
      if (sheenCycle >= 0 && sheenCycle <= 1) {
        sheenRect.setAttribute('x', (-360 + sheenCycle * 1420).toFixed(1));
      } else {
        sheenRect.setAttribute('x', '-420');
      }
    };

    const loop = (ts: number) => {
      if (lastTs === null) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;
      if (!prefersReduced) t += dt;
      drawCanvas(t, dt);
      updateSVG(t);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('pointermove', onPointerMove);
      hero.removeEventListener('pointerleave', onPointerLeave);
      hero.removeEventListener('click', onClick);
      replayFnRef.current = null;
    };
  }, []);

  const emblem = (
    <div
      ref={stageRef}
      className="relative z-10 w-full max-w-[460px] aspect-[4/3] flex items-center justify-center will-change-transform transition-transform duration-150 ease-out"
    >
      <svg
        ref={svgRef}
        className="w-full h-full block overflow-visible"
        viewBox="0 0 800 600"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Logo animé FAWABO SPIRITUALISTE"
      >
        <defs>
          <linearGradient id="fw-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={THEME.fg0} />
            <stop offset="50%" stopColor={THEME.fg1} />
            <stop offset="100%" stopColor={THEME.fg2} />
          </linearGradient>

          <linearGradient id="fw-line-l" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={THEME.fg0} stopOpacity="0" />
            <stop offset="100%" stopColor={THEME.fg1} stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="fw-line-r" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={THEME.fg1} stopOpacity="0.95" />
            <stop offset="100%" stopColor={THEME.fg0} stopOpacity="0" />
          </linearGradient>

          <filter id="fw-glow-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4.5" result="b1" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="fw-glow-lux" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="8" result="b1" />
            <feGaussianBlur stdDeviation="2.5" result="b2" />
            <feMerge>
              <feMergeNode in="b1" />
              <feMergeNode in="b2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="fw-text-blur" x="-20%" y="-40%" width="140%" height="180%">
            <feGaussianBlur id="fw-title-blur" stdDeviation="0" />
          </filter>

          <linearGradient id="fw-sheen-g" x1="0%" y1="0%" x2="100%" y2="12%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="44%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="56%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <mask id="fw-sheen-mask">
            <rect
              id="fw-sheen-rect"
              x="-360"
              y="-40"
              width="320"
              height="680"
              fill="url(#fw-sheen-g)"
              transform="skewX(-19)"
            />
          </mask>
        </defs>

        <g id="fw-sacred-halo" transform="translate(400, 192)" opacity="0">
          <circle
            r="212"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeWidth="0.65"
            strokeDasharray="2 9"
            opacity="0.34"
          />
          <circle
            r="192"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeWidth="0.55"
            strokeDasharray="40 20 5 20"
            opacity="0.28"
          />
          <g id="fw-sacred-petals" opacity="0.22" />
          <g id="fw-sacred-ticks" opacity="0.32" />
        </g>

        <g id="fw-pulse-layer" transform="translate(400, 192)" />

        <g id="fw-seal-group">
          <circle
            id="fw-outer-ring"
            cx="400"
            cy="192"
            r="166"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeWidth="5.2"
            strokeLinecap="round"
            transform="rotate(-90 400 192)"
            filter="url(#fw-glow-soft)"
          />
          <circle
            id="fw-inner-ring"
            cx="400"
            cy="192"
            r="148"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            transform="rotate(-90 400 192)"
          />
          <circle
            id="fw-comet-outer-tail"
            cx="400"
            cy="192"
            r="166"
            fill="none"
            stroke="#ffffff"
            strokeWidth="7.5"
            strokeLinecap="round"
            transform="rotate(-90 400 192)"
            opacity="0"
            filter="url(#fw-glow-lux)"
          />
          <circle
            id="fw-comet-inner-tail"
            cx="400"
            cy="192"
            r="148"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.8"
            strokeLinecap="round"
            transform="rotate(-90 400 192)"
            opacity="0"
            filter="url(#fw-glow-lux)"
          />
          <circle
            id="fw-spark-outer"
            cx="400"
            cy="26"
            r="5.6"
            fill="#ffffff"
            filter="url(#fw-glow-lux)"
            opacity="0"
          />
          <circle
            id="fw-spark-inner"
            cx="400"
            cy="44"
            r="4.2"
            fill="#ffffff"
            filter="url(#fw-glow-lux)"
            opacity="0"
          />
          <g id="fw-dots-layer" />
        </g>

        <g
          id="fw-tree-group"
          transform="translate(400, 219) scale(1.34)"
          filter="url(#fw-glow-soft)"
        >
          <circle
            id="fw-tree-seed"
            cx="0"
            cy="-6"
            r="6"
            fill="#ffffff"
            filter="url(#fw-glow-lux)"
            opacity="0"
          />

          <g
            id="fw-tree-roots"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M -2.5 34 L -20 48 L -36 50" strokeWidth="3.6" />
            <path d="M 2.5 34 L 20 48 L 36 50" strokeWidth="3.6" />
            <path d="M -1.5 38 L -14 59 L -22 68" strokeWidth="3.2" />
            <path d="M 1.5 38 L 14 59 L 22 68" strokeWidth="3.2" />
            <path d="M -2.5 43 L -8 65" strokeWidth="2.9" />
            <path d="M 2.5 43 L 8 65" strokeWidth="2.9" />
          </g>

          <path
            id="fw-tree-trunk"
            fill="url(#fw-logo-grad)"
            d="M -6.2 38 C -5.4 20, -4.0 6, -3.7 -14 C -4.0 -26, -5.0 -35, -6.5 -42 L 6.5 -42 C 5.0 -35, 4.0 -26, 3.7 -14 C 4.0 6, 5.4 20, 6.2 38 Z"
          />

          <g
            id="fw-tree-branches"
            fill="none"
            stroke="url(#fw-logo-grad)"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M -1.5 -18 L -28 -36 L -48 -44 L -64 -45" strokeWidth="4.2" />
            <path d="M 1.5 -18 L 28 -36 L 48 -44 L 64 -45" strokeWidth="4.2" />
            <path d="M -1.5 -28 L -20 -48 L -34 -65 L -48 -73" strokeWidth="3.6" />
            <path d="M 1.5 -28 L 20 -48 L 34 -65 L 48 -73" strokeWidth="3.6" />
            <path d="M -1.2 -36 L -12 -60 L -20 -79" strokeWidth="3.2" />
            <path d="M 1.2 -36 L 12 -60 L 20 -79" strokeWidth="3.2" />
            <path d="M 0 -38 L 0 -76" strokeWidth="3.1" />
            <path d="M -28 -36 L -39 -57 L -54 -62" strokeWidth="2.7" />
            <path d="M 28 -36 L 39 -57 L 54 -62" strokeWidth="2.7" />
            <path d="M -20 -48 L -31 -49" strokeWidth="2.4" />
            <path d="M 20 -48 L 31 -49" strokeWidth="2.4" />
            <path d="M -12 -60 L -24 -70" strokeWidth="2.5" />
            <path d="M 12 -60 L 24 -70" strokeWidth="2.5" />
            <path d="M 0 -56 L -10 -70" strokeWidth="2.4" />
            <path d="M 0 -56 L 10 -70" strokeWidth="2.4" />
            <path d="M -48 -44 L -55 -58" strokeWidth="2.3" />
            <path d="M 48 -44 L 55 -58" strokeWidth="2.3" />
          </g>

          <g id="fw-tree-leaves" fill="url(#fw-logo-grad)" />
        </g>

        <g id="fw-fawabo-group" opacity="0" filter="url(#fw-text-blur)">
          <text
            id="fw-fawabo-text"
            x="400"
            y="462"
            textAnchor="middle"
            fontSize="86"
            letterSpacing="0.28em"
            fontFamily="'Cinzel', Georgia, serif"
            fontWeight="600"
            fill="url(#fw-logo-grad)"
            filter="url(#fw-glow-soft)"
          >
            FAWABO
          </text>
        </g>

        <line
          id="fw-line-left"
          x1="380"
          y1="496"
          x2="380"
          y2="496"
          stroke="url(#fw-line-l)"
          strokeWidth="1.5"
        />
        <line
          id="fw-line-right"
          x1="420"
          y1="496"
          x2="420"
          y2="496"
          stroke="url(#fw-line-r)"
          strokeWidth="1.5"
        />

        <g
          id="fw-diamond-group"
          transform="translate(400, 496) scale(0)"
          opacity="0"
          filter="url(#fw-glow-lux)"
        >
          <polygon points="0,-8.5 6.8,0 0,8.5 -6.8,0" fill="url(#fw-logo-grad)" />
        </g>

        <g id="fw-diamond-flare" transform="translate(400, 496)" opacity="0" filter="url(#fw-glow-soft)">
          <ellipse cx="0" cy="0" rx="88" ry="1.8" fill="#ffffff" />
          <ellipse cx="0" cy="0" rx="1.8" ry="38" fill="#ffffff" />
        </g>

        <g id="fw-sub-group" opacity="0">
          <text
            id="fw-sub-text"
            x="400"
            y="548"
            textAnchor="middle"
            fontSize="24"
            letterSpacing="0.46em"
            fontFamily="'Cinzel', Georgia, serif"
            fontWeight="400"
            fill="url(#fw-logo-grad)"
          >
            SPIRITUALISTE
          </text>
        </g>

        <g mask="url(#fw-sheen-mask)" pointerEvents="none" opacity="0.62">
          <circle cx="400" cy="192" r="166" fill="none" stroke="#ffffff" strokeWidth="6.5" />
          <text
            id="fw-sheen-text"
            x="400"
            y="462"
            textAnchor="middle"
            fontSize="86"
            letterSpacing="0.14em"
            fontFamily="'Cinzel', Georgia, serif"
            fontWeight="600"
            fill="#ffffff"
          >
            FAWABO
          </text>
        </g>
      </svg>
    </div>
  );

  const replayButton = (
    <button
      type="button"
      onClick={() => replayFnRef.current?.()}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-semibold tracking-wider uppercase text-white/85 backdrop-blur-sm transition-colors cursor-pointer"
      title="Rejouer l’animation de l’emblème"
    >
      <RotateCcw className="w-3 h-3" />
      <span>Rejouer</span>
    </button>
  );

  return (
    <section
      ref={heroRef}
      aria-label="Sanctuaire FAWABO — Animation interactive"
      className={`relative overflow-hidden text-white select-none cursor-pointer [perspective:1100px] ${className}`}
      style={{
        background:
          'radial-gradient(circle at 68% 42%, #4c1d73 0%, #2b0f47 42%, #12061e 100%)',
      }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full block pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 44%, transparent 32%, rgba(10, 3, 18, 0.46) 78%, rgba(7, 2, 14, 0.82) 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.045]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.9) 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
        }}
      />

      {children(emblem, replayButton)}
    </section>
  );
}
