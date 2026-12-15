export interface SlatLayerConfig {
  gamma?: number;
  blackPoint?: number;
  whitePoint?: number;
  threshold?: number;
  xSquares?: number;
  ySquares?: number;
  minSquareWidth?: number; // fraction e.g. -0.02
  maxSquareWidth?: number; // fraction e.g. 1.02
  x?: string | number;
  y?: string | number;
  width?: string | number;
  height?: string | number;
  bgOpacity?: number;
  fillOpacity?: number;
}

export interface SlatLayerInput {
  type: 'image' | 'canvas' | 'video';
  src?: string;
  el?: HTMLCanvasElement | HTMLImageElement | HTMLVideoElement;
  flipX?: boolean;
  flipY?: boolean;
  cut?: number;
  fade?: number;
  config?: SlatLayerConfig;
}

export interface SlatController {
  layers: PreparedLayer[];
  render: () => void;
  destroy: () => void;
}

interface PreparedLayer {
  input: SlatLayerInput;
  config: Required<SlatLayerConfig>;
  flipX: boolean;
  flipY: boolean;
  cut: number;
  fade: number;
  texture: WebGLTexture | null;
  downCanvas: HTMLCanvasElement;
  downCtx: CanvasRenderingContext2D;
  sourceEl: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement | null;
  ready: boolean;
  lastVideoTime: number;
  upload: () => void;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;
  uniform sampler2D u_tex;
  uniform vec2 u_res;
  uniform vec4 u_rect; // x, by, w, h in GL pixels
  uniform vec2 u_grid;
  uniform float u_gamma;
  uniform float u_bp;
  uniform float u_wp;
  uniform float u_thresh;
  uniform float u_minW;
  uniform float u_maxW;
  uniform float u_cut;
  uniform float u_fade;
  uniform float u_flipX;
  uniform float u_flipY;
  uniform vec3 u_bg;
  uniform vec3 u_fill;
  uniform float u_bgOp;
  uniform float u_fillOp;
  uniform vec2 u_texSize;

  bool validTexel(vec2 uv) {
    vec4 s = texture2D(u_tex, clamp(uv, 0.0, 1.0));
    if (s.a < 0.01) return false;
    if (s.r < u_cut && s.g < u_cut && s.b < u_cut) return false;
    return true;
  }

  void main() {
    vec2 px = v_uv * u_res;
    if (px.x < u_rect.x || px.x > u_rect.x + u_rect.z || px.y < u_rect.y || px.y > u_rect.y + u_rect.w) {
      discard;
    }

    vec2 lc = (px - u_rect.xy) / u_rect.zw;
    // lc.y is 0 at bottom in GL; convert to top-down for local sampling
    vec2 lcTop = vec2(lc.x, 1.0 - lc.y);

    vec2 ci = floor(lc * u_grid);
    vec2 cellLocal = fract(lc * u_grid);
    vec2 cc0 = (ci + 0.5) / u_grid;

    // Flip Y for HTML canvas/image coordinates
    float sampleX = mix(cc0.x, 1.0 - cc0.x, u_flipX);
    float sampleY = mix(1.0 - cc0.y, cc0.y, u_flipY);
    vec2 sampleUV = vec2(sampleX, sampleY);

    vec4 c = texture2D(u_tex, sampleUV);
    if (c.a < 0.01) discard;
    if (c.r < u_cut && c.g < u_cut && c.b < u_cut) discard;

    // 8-neighbor erosion around cell centre (1 texel radius)
    vec2 stepUV = 1.0 / max(u_texSize, vec2(1.0));
    for (int dx = -1; dx <= 1; dx++) {
      for (int dy = -1; dy <= 1; dy++) {
        if (dx == 0 && dy == 0) continue;
        if (!validTexel(sampleUV + vec2(float(dx), float(dy)) * stepUV)) {
          discard;
        }
      }
    }

    vec3 rgb = pow(max(c.rgb, vec3(0.0)), vec3(u_gamma));
    float denom = u_wp - u_bp;
    if (abs(denom) < 0.001) {
      denom = denom >= 0.0 ? 0.001 : -0.001;
    }
    rgb = clamp((rgb * 255.0 - u_bp) / denom, 0.0, 1.0);

    float br = ((rgb.r + rgb.g + rgb.b) / 3.0) * c.a;
    if (u_fade > 0.001) {
      br = mix(br, 1.0, 1.0 - smoothstep(0.0, u_fade, lcTop.y));
    }

    if (br > u_thresh / 255.0) {
      if (u_bgOp <= 0.001) discard;
      gl_FragColor = vec4(u_bg, u_bgOp);
      return;
    }

    float lw = (1.0 - br) * (u_maxW - u_minW) + u_minW;
    if (abs(cellLocal.x - 0.5) < lw * 0.5) {
      gl_FragColor = vec4(u_fill, u_fillOp);
    } else {
      if (u_bgOp <= 0.001) discard;
      gl_FragColor = vec4(u_bg, u_bgOp);
    }
  }
`;

function hexToRgb01(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = parseInt(clean, 16);
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

function resolveDim(
  val: string | number,
  axisRef: number,
  cssWidth: number,
): number {
  if (typeof val === 'number') return val;
  if (val.endsWith('%')) return (parseFloat(val) / 100) * axisRef;
  if (val.endsWith('vw')) return (parseFloat(val) / 100) * cssWidth;
  return parseFloat(val) || 0;
}

function downsampleToGrid(
  source: HTMLImageElement | HTMLCanvasElement | HTMLVideoElement,
  targetCanvas: HTMLCanvasElement,
  targetCtx: CanvasRenderingContext2D,
) {
  const srcW =
    source instanceof HTMLVideoElement
      ? source.videoWidth
      : source instanceof HTMLImageElement
        ? source.naturalWidth
        : source.width;
  const srcH =
    source instanceof HTMLVideoElement
      ? source.videoHeight
      : source instanceof HTMLImageElement
        ? source.naturalHeight
        : source.height;

  if (!srcW || !srcH) return;

  const dstW = targetCanvas.width;
  const dstH = targetCanvas.height;

  let curW = srcW;
  let curH = srcH;
  let curSource: CanvasImageSource = source;

  // Repeated halving for clean cell tone averaging
  while (curW * 0.5 > dstW && curH * 0.5 > dstH) {
    const nextW = Math.max(dstW, Math.floor(curW * 0.5));
    const nextH = Math.max(dstH, Math.floor(curH * 0.5));
    const stepCanvas = document.createElement('canvas');
    stepCanvas.width = nextW;
    stepCanvas.height = nextH;
    const stepCtx = stepCanvas.getContext('2d');
    if (!stepCtx) break;
    stepCtx.fillStyle = '#000000';
    stepCtx.fillRect(0, 0, nextW, nextH);
    stepCtx.imageSmoothingEnabled = true;
    stepCtx.imageSmoothingQuality = 'high';
    stepCtx.drawImage(curSource, 0, 0, nextW, nextH);
    curSource = stepCanvas;
    curW = nextW;
    curH = nextH;
  }

  targetCtx.fillStyle = '#000000';
  targetCtx.fillRect(0, 0, dstW, dstH);
  targetCtx.imageSmoothingEnabled = true;
  targetCtx.imageSmoothingQuality = 'high';
  targetCtx.drawImage(curSource, 0, 0, dstW, dstH);
}

function compileShader(
  gl: WebGLRenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error('Slat shader error:', gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function slatCanvas(
  canvas: HTMLCanvasElement,
  layerInputs: SlatLayerInput[],
  colors: { bg: string; fill: string },
): SlatController {
  const gl = canvas.getContext('webgl', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: false,
  });

  if (!gl) {
    return {
      layers: [],
      render: () => {},
      destroy: () => {},
    };
  }

  const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
  const prog = gl.createProgram();
  if (!vs || !fs || !prog) {
    return { layers: [], render: () => {}, destroy: () => {} };
  }
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const posLoc = gl.getAttribLocation(prog, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  const bgRgb = hexToRgb01(colors.bg);
  const fillRgb = hexToRgb01(colors.fill);

  const uRes = gl.getUniformLocation(prog, 'u_res');
  const uRect = gl.getUniformLocation(prog, 'u_rect');
  const uGrid = gl.getUniformLocation(prog, 'u_grid');
  const uGamma = gl.getUniformLocation(prog, 'u_gamma');
  const uBp = gl.getUniformLocation(prog, 'u_bp');
  const uWp = gl.getUniformLocation(prog, 'u_wp');
  const uThresh = gl.getUniformLocation(prog, 'u_thresh');
  const uMinW = gl.getUniformLocation(prog, 'u_minW');
  const uMaxW = gl.getUniformLocation(prog, 'u_maxW');
  const uCut = gl.getUniformLocation(prog, 'u_cut');
  const uFade = gl.getUniformLocation(prog, 'u_fade');
  const uFlipX = gl.getUniformLocation(prog, 'u_flipX');
  const uFlipY = gl.getUniformLocation(prog, 'u_flipY');
  const uBg = gl.getUniformLocation(prog, 'u_bg');
  const uFill = gl.getUniformLocation(prog, 'u_fill');
  const uBgOp = gl.getUniformLocation(prog, 'u_bgOp');
  const uFillOp = gl.getUniformLocation(prog, 'u_fillOp');
  const uTexSize = gl.getUniformLocation(prog, 'u_texSize');
  const uTex = gl.getUniformLocation(prog, 'u_tex');

  const prepared: PreparedLayer[] = layerInputs.map((inp) => {
    const cfg: Required<SlatLayerConfig> = {
      gamma: inp.config?.gamma ?? 1,
      blackPoint: inp.config?.blackPoint ?? 0,
      whitePoint: inp.config?.whitePoint ?? 255,
      threshold: inp.config?.threshold ?? 255,
      xSquares: inp.config?.xSquares ?? 100,
      ySquares: inp.config?.ySquares ?? 100,
      minSquareWidth: inp.config?.minSquareWidth ?? -0.02,
      maxSquareWidth: inp.config?.maxSquareWidth ?? 1.02,
      x: inp.config?.x ?? 0,
      y: inp.config?.y ?? 0,
      width: inp.config?.width ?? '100%',
      height: inp.config?.height ?? '100%',
      bgOpacity: inp.config?.bgOpacity ?? 1,
      fillOpacity: inp.config?.fillOpacity ?? 1,
    };

    const downCanvas = document.createElement('canvas');
    downCanvas.width = Math.max(8, cfg.xSquares * 3);
    downCanvas.height = Math.max(8, cfg.ySquares * 3);
    const downCtx = downCanvas.getContext('2d')!;

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    const layer: PreparedLayer = {
      input: inp,
      config: cfg,
      flipX: Boolean(inp.flipX),
      flipY: Boolean(inp.flipY),
      cut: inp.cut ?? (inp.type === 'video' ? 0.01 : 0.035),
      fade: inp.fade ?? 0,
      texture,
      downCanvas,
      downCtx,
      sourceEl: inp.el ?? null,
      ready: false,
      lastVideoTime: -1,
      upload: () => {
        if (!layer.sourceEl || !layer.texture) return;
        downsampleToGrid(layer.sourceEl, layer.downCanvas, layer.downCtx);
        gl.bindTexture(gl.TEXTURE_2D, layer.texture);
        gl.texImage2D(
          gl.TEXTURE_2D,
          0,
          gl.RGBA,
          gl.RGBA,
          gl.UNSIGNED_BYTE,
          layer.downCanvas,
        );
        layer.ready = true;
      },
    };

    if (inp.type === 'canvas' && inp.el) {
      layer.upload();
    } else if (inp.type === 'image') {
      if (inp.el instanceof HTMLImageElement && inp.el.complete) {
        layer.upload();
      } else if (inp.src) {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          layer.sourceEl = img;
          layer.upload();
          render();
        };
        img.src = inp.src;
      }
    }

    return layer;
  });

  let cssW = canvas.clientWidth || 1;
  let cssH = canvas.clientHeight || 1;
  let visible = true;
  let rafId = 0;
  let destroyed = false;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cssW = canvas.clientWidth || canvas.parentElement?.clientWidth || 1;
    cssH = canvas.clientHeight || canvas.parentElement?.clientHeight || 1;
    const w = Math.max(1, Math.round(cssW * dpr));
    const h = Math.max(1, Math.round(cssH * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
  };

  resize();

  const render = () => {
    if (destroyed) return;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(prog);

    const W = canvas.width;
    const H = canvas.height;
    gl.uniform2f(uRes, W, H);
    gl.uniform3f(uBg, bgRgb[0], bgRgb[1], bgRgb[2]);
    gl.uniform3f(uFill, fillRgb[0], fillRgb[1], fillRgb[2]);
    gl.uniform1i(uTex, 0);

    for (const layer of prepared) {
      if (!layer.ready || !layer.texture) continue;

      const c = layer.config;
      const xCss = resolveDim(c.x, cssW, cssW);
      const yCss = resolveDim(c.y, cssH, cssW);
      const wCss = resolveDim(c.width, cssW, cssW);
      const hCss = resolveDim(c.height, cssH, cssW);

      const scaleX = W / Math.max(1, cssW);
      const scaleY = H / Math.max(1, cssH);

      const gx = xCss * scaleX;
      const gw = wCss * scaleX;
      const gh = hCss * scaleY;
      const gby = H - yCss * scaleY - gh;

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, layer.texture);

      gl.uniform4f(uRect, gx, gby, gw, gh);
      gl.uniform2f(uGrid, c.xSquares, c.ySquares);
      gl.uniform1f(uGamma, c.gamma);
      gl.uniform1f(uBp, c.blackPoint);
      gl.uniform1f(uWp, c.whitePoint);
      gl.uniform1f(uThresh, c.threshold);
      gl.uniform1f(uMinW, c.minSquareWidth);
      gl.uniform1f(uMaxW, c.maxSquareWidth);
      gl.uniform1f(uCut, layer.cut);
      gl.uniform1f(uFade, layer.fade);
      gl.uniform1f(uFlipX, layer.flipX ? 1 : 0);
      gl.uniform1f(uFlipY, layer.flipY ? 1 : 0);
      gl.uniform1f(uBgOp, c.bgOpacity);
      gl.uniform1f(uFillOp, c.fillOpacity);
      gl.uniform2f(
        uTexSize,
        layer.downCanvas.width,
        layer.downCanvas.height,
      );

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };

  const loop = () => {
    if (destroyed || !visible) return;
    render();
    rafId = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(() => {
    resize();
    render();
  });
  ro.observe(canvas);

  const io = new IntersectionObserver(
    (entries) => {
      visible = entries.some((e) => e.isIntersecting);
      if (visible) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(rafId);
      }
    },
    { rootMargin: '20% 0px 20% 0px' },
  );
  io.observe(canvas);

  return {
    layers: prepared,
    render,
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      for (const l of prepared) {
        if (l.texture) gl.deleteTexture(l.texture);
      }
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    },
  };
}

function createSeededRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Builds the 2400x440 giant "FAWABO" slat wordmark texture with column brightness & vertical drips.
 */
export function createWordmarkTexture(
  word: string,
  cols: number,
): HTMLCanvasElement {
  const W = 2400;
  const H = 440;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  // 1. Draw pure white wordmark on black
  const mask = document.createElement('canvas');
  mask.width = W;
  mask.height = H;
  const mCtx = mask.getContext('2d')!;
  mCtx.fillStyle = '#000000';
  mCtx.fillRect(0, 0, W, H);

  mCtx.save();
  mCtx.fillStyle = '#ffffff';
  mCtx.font = '700 290px "Syncopate", Arial, sans-serif';
  mCtx.textAlign = 'center';
  mCtx.textBaseline = 'alphabetic';
  const measured = mCtx.measureText(word).width || 1;
  const targetScaleX = (W * 0.96) / measured;
  mCtx.translate(W / 2, 345);
  mCtx.scale(targetScaleX, 1.08);
  mCtx.fillText(word, 0, 0);
  mCtx.restore();

  const imgData = mCtx.getImageData(0, 0, W, H).data;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const rand = createSeededRng(7);
  const colW = W / cols;

  for (let c = 0; c < cols; c++) {
    const x0 = Math.floor(c * colW);
    const x1 = Math.floor((c + 1) * colW);
    const sampleX = Math.min(W - 1, Math.floor((x0 + x1) * 0.5));

    let topY = H;
    let botY = -1;
    for (let y = 0; y < H; y++) {
      const idx = (y * W + sampleX) * 4;
      if (imgData[idx] > 80) {
        if (y < topY) topY = y;
        if (y > botY) botY = y;
      }
    }

    const br = Math.round((0.7 + rand() * 0.2) * 255);
    const colColor = `rgb(${br},${br},${br})`;

    if (botY >= topY) {
      ctx.fillStyle = colColor;
      ctx.drawImage(mask, x0, 0, x1 - x0, H, x0, 0, x1 - x0, H);
      // Tint column brightness
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillRect(x0, topY, x1 - x0, botY - topY + 1);
      ctx.globalCompositeOperation = 'source-over';

      // Random drips above and below letter bounds
      const dripTop = Math.round(rand() * rand() * 60);
      const dripBot = Math.round(rand() * rand() * 90);
      const stripeW = Math.max(1, (x1 - x0) * 0.34);
      const stripeX = x0 + (x1 - x0 - stripeW) * 0.5;
      ctx.fillStyle = colColor;
      if (dripTop > 2) {
        ctx.fillRect(stripeX, Math.max(0, topY - dripTop), stripeW, dripTop);
      }
      if (dripBot > 2) {
        ctx.fillRect(stripeX, botY, stripeW, Math.min(H - botY, dripBot));
      }
    }
  }

  return canvas;
}

/**
 * Builds the 600x200 wavy per-column gradient texture for the dark-to-cream transition strip.
 */
export function createBandStripTexture(): HTMLCanvasElement {
  const W = 600;
  const H = 200;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  const rand = createSeededRng(11);

  for (let i = 0; i < W; i++) {
    const lift =
      0.5 + 0.3 * Math.sin((i / W) * 2.2 * Math.PI + 1.3) + rand() * 0.12;
    const stop = Math.min(0.95, Math.max(0.1, 0.6 - lift * 0.4));
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgb(4,4,4)');
    grad.addColorStop(stop, 'rgb(60,60,60)');
    grad.addColorStop(1, 'rgb(255,255,255)');
    ctx.fillStyle = grad;
    ctx.fillRect(i, 0, 1, H);
  }
  return canvas;
}

/**
 * Procedural atmospheric mist/cloud canvas on pure black for slat depth.
 */
export function createMistTexture(): HTMLCanvasElement {
  const W = 600;
  const H = 400;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const puffs = [
    [180, 210, 130, 0.55],
    [290, 175, 160, 0.72],
    [400, 205, 135, 0.6],
    [250, 235, 145, 0.5],
    [350, 240, 120, 0.45],
  ];
  for (const [cx, cy, r, a] of puffs) {
    const g = ctx.createRadialGradient(cx, cy, r * 0.1, cx, cy, r);
    g.addColorStop(0, `rgba(255,255,255,${a})`);
    g.addColorStop(0.6, `rgba(210,210,210,${a * 0.4})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }
  return canvas;
}

/**
 * Procedural sacred savanna hills silhouette on pure black (near-black ground at bottom).
 */
export function createHillsTexture(): HTMLCanvasElement {
  const W = 800;
  const H = 600;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const drawRidge = (baseY: number, amp: number, phase: number, shade: number) => {
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 8) {
      const y =
        baseY -
        Math.sin((x / W) * Math.PI * 2.1 + phase) * amp -
        Math.cos((x / W) * Math.PI * 4.3) * (amp * 0.35);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, baseY - amp, 0, H);
    grad.addColorStop(0, `rgb(${shade},${shade},${shade})`);
    grad.addColorStop(0.55, `rgb(${Math.round(shade * 0.38)},${Math.round(shade * 0.38)},${Math.round(shade * 0.38)})`);
    grad.addColorStop(1, 'rgb(10,10,10)');
    ctx.fillStyle = grad;
    ctx.fill();
  };

  drawRidge(220, 48, 0.4, 210);
  drawRidge(330, 56, 2.1, 140);
  drawRidge(445, 40, 4.0, 75);
  return canvas;
}

/**
 * Procedural sacred acacia & ritual canopy silhouette on pure black.
 */
export function createSacredTreeTexture(): HTMLCanvasElement {
  const W = 520;
  const H = 760;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  // Trunk & sweeping branches in bright tone so slat inversion/levels pick them up cleanly
  ctx.strokeStyle = '#d4d4d4';
  ctx.lineCap = 'round';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(260, 740);
  ctx.quadraticCurveTo(248, 520, 268, 320);
  ctx.stroke();

  const branches: [number, number, number, number, number][] = [
    [264, 420, 145, 250, 10],
    [264, 390, 390, 235, 10],
    [266, 330, 220, 190, 8],
    [266, 330, 325, 195, 8],
    [180, 290, 80, 200, 6],
    [350, 275, 445, 190, 6],
  ];
  for (const [x1, y1, x2, y2, w] of branches) {
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) * 0.5, (y1 + y2) * 0.5 + 15, x2, y2);
    ctx.stroke();
  }

  // Layered flat umbrella canopy puffs
  const canopy: [number, number, number, number][] = [
    [260, 185, 190, 55],
    [135, 210, 115, 42],
    [390, 200, 110, 42],
    [260, 145, 130, 42],
  ];
  for (const [cx, cy, rx, ry] of canopy) {
    const g = ctx.createRadialGradient(cx, cy, 10, cx, cy, rx);
    g.addColorStop(0, 'rgba(245,245,245,0.95)');
    g.addColorStop(0.75, 'rgba(175,175,175,0.75)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return canvas;
}

/**
 * Procedural flock of soaring sacred birds on pure black.
 */
export function createBirdsTexture(): HTMLCanvasElement {
  const W = 480;
  const H = 360;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, W, H);

  const birds: [number, number, number][] = [
    [110, 140, 1.0],
    [195, 95, 0.85],
    [260, 165, 1.15],
    [340, 120, 0.9],
    [395, 210, 0.78],
    [155, 235, 0.82],
  ];

  ctx.strokeStyle = '#ffffff';
  ctx.lineCap = 'round';
  for (const [bx, by, sc] of birds) {
    ctx.lineWidth = 5 * sc;
    ctx.beginPath();
    ctx.moveTo(bx - 28 * sc, by + 10 * sc);
    ctx.quadraticCurveTo(bx - 12 * sc, by - 14 * sc, bx, by);
    ctx.quadraticCurveTo(bx + 12 * sc, by - 14 * sc, bx + 28 * sc, by + 10 * sc);
    ctx.stroke();
  }
  return canvas;
}
