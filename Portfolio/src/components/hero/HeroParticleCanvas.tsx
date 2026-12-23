import { MutableRefObject, useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../config/textMotionPresets';

interface SilhouetteParticle {
  /** Normalized portrait rect coordinates (0..1) */
  nx: number;
  ny: number;
  /** Edge proximity weight (0 = interior, 1 = outer hoodie rim) */
  edgeWeight: number;
  /** Dissolve start threshold along scroll progress (0.18..0.68) */
  triggerAt: number;
  /** Drift parameters */
  vx: number;
  vy: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  size: number;
  tone: 'silver' | 'champagne' | 'graphite' | 'white';
  baseAlpha: number;
}

interface AmbientMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  tone: 'silver' | 'champagne';
}

interface SmokeWisp {
  x: number;
  y: number;
  radius: number;
  driftX: number;
  driftY: number;
  alpha: number;
  phase: number;
}

interface HeroParticleCanvasProps {
  /** Replaceable transparent PNG/WebP portrait image URL */
  portraitSrc: string;
  /** Mutable scroll progress (0 -> 1) written directly by GSAP ScrollTrigger */
  progressRef: MutableRefObject<number>;
  /** Reference to the portrait <img> element for exact silhouette bounding alignment */
  portraitImgRef: MutableRefObject<HTMLImageElement | null>;
}

const TONE_RGB: Record<SilhouetteParticle['tone'], [number, number, number]> = {
  silver: [216, 222, 220],
  champagne: [214, 190, 156],
  graphite: [128, 134, 131],
  white: [244, 246, 245],
};

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function samplePortraitParticles(
  img: HTMLImageElement,
  targetCount: number
): SilhouetteParticle[] {
  const rand = seededRandom(20230712);
  const particles: SilhouetteParticle[] = [];

  try {
    const sampleW = 110;
    const aspect = img.naturalHeight && img.naturalWidth ? img.naturalHeight / img.naturalWidth : 2.6;
    const sampleH = Math.max(120, Math.min(260, Math.round(sampleW * aspect)));
    const offscreen = document.createElement('canvas');
    offscreen.width = sampleW;
    offscreen.height = sampleH;
    const octx = offscreen.getContext('2d', { willReadFrequently: true });
    if (!octx) return [];

    octx.drawImage(img, 0, 0, sampleW, sampleH);
    const data = octx.getImageData(0, 0, sampleW, sampleH).data;

    const opaquePoints: Array<{ x: number; y: number; edge: number; lum: number }> = [];

    for (let y = 1; y < sampleH - 1; y += 2) {
      for (let x = 1; x < sampleW - 1; x += 2) {
        const idx = (y * sampleW + x) * 4;
        const a = data[idx + 3];
        if (a < 58) continue;

        // Measure local alpha gradient to detect hoodie rim / silhouette contour
        const aL = data[(y * sampleW + (x - 2)) * 4 + 3] || 0;
        const aR = data[(y * sampleW + (x + 2)) * 4 + 3] || 0;
        const aT = data[((y - 2) * sampleW + x) * 4 + 3] || 0;
        const aB = data[((y + 2) * sampleW + x) * 4 + 3] || 0;
        const minNeighbor = Math.min(aL, aR, aT, aB);
        const edge = minNeighbor < 110 ? 1 : Math.max(0, (255 - minNeighbor) / 255);

        const lum = (data[idx] * 0.299 + data[idx + 1] * 0.587 + data[idx + 2] * 0.114) / 255;
        opaquePoints.push({ x, y, edge, lum });
      }
    }

    if (!opaquePoints.length) return [];

    // Weight sampling heavily toward silhouette rims and upper shoulders/hood
    for (let i = 0; i < targetCount; i++) {
      let pick = opaquePoints[Math.floor(rand() * opaquePoints.length)];
      if (rand() < 0.58) {
        for (let attempt = 0; attempt < 4; attempt++) {
          const candidate = opaquePoints[Math.floor(rand() * opaquePoints.length)];
          if (candidate.edge > 0.35 || candidate.lum > 0.32) {
            pick = candidate;
            break;
          }
        }
      }

      const nx = pick.x / sampleW;
      const ny = pick.y / sampleH;
      const sideSign = nx < 0.5 ? -1 : 1;
      const distFromCenter = Math.abs(nx - 0.5) * 2;

      // Top + outer edges dissolve first; core follows slightly later
      const triggerAt = Math.min(
        0.64,
        Math.max(
          0.16,
          0.16 +
            ny * 0.26 +
            (1 - Math.max(pick.edge, distFromCenter * 0.65)) * 0.14 +
            (rand() - 0.5) * 0.08
        )
      );

      const toneRoll = rand();
      let tone: SilhouetteParticle['tone'] = 'silver';
      if (pick.edge > 0.65 && toneRoll < 0.32) tone = 'white';
      else if (toneRoll < 0.22) tone = 'champagne';
      else if (toneRoll < 0.42 && pick.lum < 0.22) tone = 'graphite';

      particles.push({
        nx,
        ny,
        edgeWeight: pick.edge,
        triggerAt,
        vx: sideSign * (0.18 + distFromCenter * 0.42 + rand() * 0.38) + (rand() - 0.5) * 0.16,
        vy: 0.58 + rand() * 0.92 + (1 - ny) * 0.25,
        swayAmp: 6 + rand() * 20,
        swayFreq: 1.8 + rand() * 3.2,
        phase: rand() * Math.PI * 2,
        size: tone === 'graphite' ? 1.1 + rand() * 1.4 : 0.9 + rand() * 2.1,
        tone,
        baseAlpha: pick.edge > 0.5 ? 0.68 + rand() * 0.28 : 0.34 + rand() * 0.42,
      });
    }
  } catch {
    return [];
  }

  return particles;
}

function buildFallbackParticles(targetCount: number): SilhouetteParticle[] {
  const rand = seededRandom(99173);
  const out: SilhouetteParticle[] = [];
  for (let i = 0; i < targetCount; i++) {
    const ny = rand();
    const halfWidth = ny < 0.16 ? 0.14 : ny < 0.55 ? 0.38 : 0.28;
    const nx = 0.5 + (rand() * 2 - 1) * halfWidth;
    const dist = Math.abs(nx - 0.5) / halfWidth;
    out.push({
      nx,
      ny,
      edgeWeight: dist > 0.72 ? 1 : dist * 0.7,
      triggerAt: 0.18 + ny * 0.28 + (1 - dist) * 0.12,
      vx: (nx - 0.5) * (0.9 + rand() * 0.7),
      vy: 0.6 + rand() * 0.85,
      swayAmp: 8 + rand() * 18,
      swayFreq: 2 + rand() * 2.8,
      phase: rand() * Math.PI * 2,
      size: 1 + rand() * 1.8,
      tone: rand() < 0.24 ? 'champagne' : rand() < 0.5 ? 'white' : 'silver',
      baseAlpha: 0.45 + rand() * 0.4,
    });
  }
  return out;
}

function buildAmbientMotes(count: number): AmbientMote[] {
  const rand = seededRandom(42077);
  return Array.from({ length: count }, () => ({
    x: rand(),
    y: rand(),
    r: 0.65 + rand() * 1.45,
    vx: (rand() - 0.5) * 0.008,
    vy: -0.006 - rand() * 0.011,
    alpha: 0.12 + rand() * 0.28,
    phase: rand() * Math.PI * 2,
    tone: rand() < 0.28 ? 'champagne' : 'silver',
  }));
}

function buildSmokeWisps(): SmokeWisp[] {
  const rand = seededRandom(88101);
  return Array.from({ length: 14 }, (_, i) => ({
    x: 0.34 + (i / 13) * 0.32 + (rand() - 0.5) * 0.06,
    y: 0.24 + rand() * 0.56,
    radius: 56 + rand() * 94,
    driftX: (rand() - 0.5) * 90,
    driftY: 110 + rand() * 190,
    alpha: 0.032 + rand() * 0.036,
    phase: rand() * Math.PI * 2,
  }));
}

export function HeroParticleCanvas({
  portraitSrc,
  progressRef,
  portraitImgRef,
}: HeroParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersReducedMotion()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let isCompact = window.innerWidth <= 768;
    let particles: SilhouetteParticle[] = [];
    const motes = buildAmbientMotes(isCompact ? 26 : 58);
    const smokeWisps = buildSmokeWisps();
    let isUnmounted = false;
    let startTime = performance.now();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      isCompact = window.innerWidth <= 768;
      dpr = Math.min(window.devicePixelRatio || 1, isCompact ? 1.5 : 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const particleCount = isCompact ? 180 : 980;
    const samplerImg = new Image();
    samplerImg.crossOrigin = 'anonymous';
    samplerImg.decoding = 'async';
    samplerImg.onload = () => {
      if (isUnmounted) return;
      const sampled = samplePortraitParticles(samplerImg, particleCount);
      particles = sampled.length ? sampled : buildFallbackParticles(particleCount);
    };
    samplerImg.onerror = () => {
      if (isUnmounted) return;
      particles = buildFallbackParticles(Math.round(particleCount * 0.6));
    };
    samplerImg.src = portraitSrc;

    const getPortraitRect = () => {
      const parentRect = canvas.getBoundingClientRect();
      const imgEl = portraitImgRef.current;
      if (imgEl) {
        const r = imgEl.getBoundingClientRect();
        if (r.width > 20 && r.height > 20) {
          return {
            x: r.left - parentRect.left,
            y: r.top - parentRect.top,
            w: r.width,
            h: r.height,
          };
        }
      }
      const fallbackH = height * 0.72;
      const fallbackW = fallbackH * 0.34;
      return {
        x: (width - fallbackW) / 2,
        y: height - fallbackH,
        w: fallbackW,
        h: fallbackH,
      };
    };

    const drawFrame = (now: number) => {
      if (isUnmounted) return;
      const elapsed = (now - startTime) * 0.001;
      const p = Math.min(1, Math.max(0, progressRef.current || 0));

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle ambient dust motes around studio beam (active across all phases)
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        const mx = ((m.x + m.vx * elapsed) % 1 + 1) % 1;
        const my = ((m.y + m.vy * elapsed + p * 0.42) % 1 + 1) % 1;
        const px = mx * width;
        const py = my * height;
        const twinkle = 0.6 + 0.4 * Math.sin(elapsed * 1.4 + m.phase);
        const fade = Math.max(0.05, 1 - Math.max(0, p - 0.78) * 3.8);
        const rgb = m.tone === 'champagne' ? TONE_RGB.champagne : TONE_RGB.silver;
        ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(m.alpha * twinkle * fade).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Restrained volumetric smoke / atmospheric trail during Phases 2-4
      if (p > 0.14 && !isCompact) {
        const smokeEnv = Math.sin(Math.min(1, (p - 0.14) / 0.84) * Math.PI);
        for (let i = 0; i < smokeWisps.length; i++) {
          const wisp = smokeWisps[i];
          const progress = Math.max(0, Math.min(1, (p - 0.14) / 0.82));
          const sx = wisp.x * width + wisp.driftX * progress + Math.sin(elapsed * 0.55 + wisp.phase) * 14;
          const sy = wisp.y * height + wisp.driftY * progress;
          const sr = wisp.radius * (0.8 + progress * 0.7);
          const a = wisp.alpha * smokeEnv * 1.35;
          if (a < 0.004) continue;
          const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
          const isWarm = i % 4 === 0;
          if (isWarm) {
            grad.addColorStop(0, `rgba(214, 190, 156, ${a.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(214, 190, 156, 0)');
          } else {
            grad.addColorStop(0, `rgba(186, 194, 192, ${a.toFixed(3)})`);
            grad.addColorStop(1, 'rgba(186, 194, 192, 0)');
          }
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3. Silhouette-sampled metallic-silver & champagne-gold particle dissolve (Phases 1-4)
      if (particles.length) {
        const pr = getPortraitRect();
        const ambientEdgeBreath = 0.08 + 0.05 * Math.sin(elapsed * 1.1);
        const dropDistance = Math.max(240, height * 0.44);

        for (let i = 0; i < particles.length; i++) {
          const pt = particles[i];
          const local = (p - pt.triggerAt) / 0.44;

          // Subtle dormant shimmer along outer hoodie silhouette before scroll dissolve
          if (local <= 0) {
            if (pt.edgeWeight > 0.74 && i % 4 === 0) {
              const bx = pr.x + pt.nx * pr.w + Math.sin(elapsed * 1.3 + pt.phase) * 2.2;
              const by = pr.y + pt.ny * pr.h + Math.cos(elapsed * 0.9 + pt.phase) * 1.8;
              const rgb = TONE_RGB[pt.tone];
              const a = ambientEdgeBreath * (0.45 + 0.55 * Math.sin(elapsed * 2 + pt.phase));
              ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a.toFixed(3)})`;
              ctx.fillRect(bx, by, pt.size, pt.size);
            }
            continue;
          }

          if (local >= 1.15) continue;

          const t = Math.min(1.15, local);
          const easeOut = 1 - Math.pow(1 - Math.min(1, t), 2.1);

          const baseX = pr.x + pt.nx * pr.w;
          const baseY = pr.y + pt.ny * pr.h;
          const px =
            baseX +
            pt.vx * pr.w * 0.62 * easeOut +
            Math.sin(t * pt.swayFreq + pt.phase) * pt.swayAmp * Math.min(1, t);
          const py = baseY + pt.vy * dropDistance * Math.pow(t, 1.32);

          // Fast fade-in as pixel detaches, graceful long tail fade-out toward lower viewport
          const lifeAlpha =
            t < 0.14 ? t / 0.14 : Math.max(0, 1 - Math.pow((t - 0.14) / 0.98, 1.55));
          const alpha = pt.baseAlpha * lifeAlpha;
          if (alpha < 0.015) continue;

          const rgb = TONE_RGB[pt.tone];
          const sz = pt.size * (t < 0.25 ? 0.9 + t * 0.6 : Math.max(0.55, 1.05 - t * 0.4));

          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;

          if (pt.tone === 'white' || pt.edgeWeight > 0.78) {
            ctx.beginPath();
            ctx.arc(px, py, sz * 0.72, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(px, py, sz, sz);
          }
        }
      }

      rafId = requestAnimationFrame(drawFrame);
    };

    rafId = requestAnimationFrame(drawFrame);

    return () => {
      isUnmounted = true;
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [portraitSrc, progressRef, portraitImgRef]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-particle-canvas"
      aria-hidden="true"
    />
  );
}
