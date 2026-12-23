import { RefObject, useLayoutEffect } from 'react';
import { prefersReducedMotion } from '../config/textMotionPresets';

interface SectionElasticRefs {
  wrapperRef: RefObject<HTMLElement | null>;
  fromSectionId?: string;
  toSectionId?: string;
  seamPathRef: RefObject<SVGPathElement | null>;
}

const SPRING_STIFFNESS = 155;
const SPRING_DAMPING = 15;
const SEAM_STIFFNESS = 200;
const SEAM_DAMPING = 14;

/**
 * Section-to-section velocity-reactive elastic transmission between
 * Technical Stack (#stack) and Coding Profiles (#profiles).
 *
 * Strictly animates the WHOLE section slabs and the bowed hairline seam
 * divider between them — never individual cards inside either section.
 * Works identically on both scroll-down and scroll-up and auto-sleeps once settled.
 */
export function useSectionElasticTransition({
  wrapperRef,
  fromSectionId = 'stack',
  toSectionId = 'profiles',
  seamPathRef,
}: SectionElasticRefs): void {
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper || prefersReducedMotion()) return;

    const fromSection = wrapper.querySelector<HTMLElement>(`#${fromSectionId}`);
    const toSection = wrapper.querySelector<HTMLElement>(`#${toSectionId}`);
    if (!fromSection || !toSection) return;

    const isMobile = () => window.innerWidth <= 768;

    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let prevFrameTime = 0;
    let rafId = 0;

    // Independent coupled spring bodies: outgoing slab, incoming slab, bowed hairline seam
    let fromPos = 0;
    let fromVel = 0;
    let toPos = 0;
    let toVel = 0;
    let seamPos = 0;
    let seamVel = 0;

    const applyTransforms = (maxDisp: number, seamMax: number) => {
      const fY = Math.max(-maxDisp, Math.min(maxDisp, fromPos));
      const tY = Math.max(-maxDisp, Math.min(maxDisp, toPos));
      const fNorm = fY / Math.max(1, maxDisp);
      const tNorm = tY / Math.max(1, maxDisp);

      const skewCap = isMobile() ? 0.55 : 1.15;
      const stretchCap = isMobile() ? 0.01 : 0.022;

      fromSection.style.setProperty('--sec-y', `${fY.toFixed(2)}px`);
      fromSection.style.setProperty('--sec-skew', `${(fNorm * -skewCap).toFixed(3)}deg`);
      fromSection.style.setProperty('--sec-sy', (1 + Math.abs(fNorm) * stretchCap).toFixed(4));
      fromSection.style.setProperty('--sec-sx', (1 - Math.abs(fNorm) * (stretchCap * 0.35)).toFixed(4));

      toSection.style.setProperty('--sec-y', `${tY.toFixed(2)}px`);
      toSection.style.setProperty('--sec-skew', `${(tNorm * skewCap).toFixed(3)}deg`);
      toSection.style.setProperty('--sec-sy', (1 + Math.abs(tNorm) * stretchCap).toFixed(4));
      toSection.style.setProperty('--sec-sx', (1 - Math.abs(tNorm) * (stretchCap * 0.35)).toFixed(4));

      const seamPath = seamPathRef.current;
      if (seamPath) {
        const bend = Math.max(-seamMax, Math.min(seamMax, seamPos));
        const cy = (40 + bend).toFixed(2);
        seamPath.setAttribute('d', `M 0 40 Q 500 ${cy} 1000 40`);
      }
    };

    const clearTransforms = () => {
      fromPos = 0;
      fromVel = 0;
      toPos = 0;
      toVel = 0;
      seamPos = 0;
      seamVel = 0;

      [fromSection, toSection].forEach((el) => {
        el.style.setProperty('--sec-y', '0px');
        el.style.setProperty('--sec-skew', '0deg');
        el.style.setProperty('--sec-sy', '1');
        el.style.setProperty('--sec-sx', '1');
      });

      seamPathRef.current?.setAttribute('d', 'M 0 40 Q 500 40 1000 40');
    };

    const isNearViewport = () => {
      const r = wrapper.getBoundingClientRect();
      return r.bottom > -200 && r.top < window.innerHeight + 200;
    };

    const updateBoundaryDepth = () => {
      // Smooth scroll-linked progress strictly as the boundary between #stack and #profiles crosses viewport
      const seamRect = toSection.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const enterProgress = Math.min(1, Math.max(0, (vh - seamRect.top) / (vh * 0.85)));
      wrapper.style.setProperty('--handoff-p', enterProgress.toFixed(4));
    };

    const step = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.032, Math.max(0.008, (now - prevFrameTime) / 1000));
      prevFrameTime = now;

      const maxDisp = isMobile() ? 14 : 30;
      const seamMax = isMobile() ? 18 : 38;

      // Damped harmonic oscillator for outgoing (#stack) slab
      const fromAcc = -SPRING_STIFFNESS * fromPos - SPRING_DAMPING * fromVel;
      fromVel += fromAcc * dt;
      fromPos += fromVel * dt;

      // Damped harmonic oscillator for incoming (#profiles) slab (slight phase lag)
      const toAcc = -(SPRING_STIFFNESS * 0.88) * toPos - (SPRING_DAMPING * 0.92) * toVel;
      toVel += toAcc * dt;
      toPos += toVel * dt;

      // Taut metallic SVG seam bow
      const seamAcc = -SEAM_STIFFNESS * seamPos - SEAM_DAMPING * seamVel;
      seamVel += seamAcc * dt;
      seamPos += seamVel * dt;

      const moving =
        Math.abs(fromPos) > 0.05 ||
        Math.abs(fromVel) > 0.15 ||
        Math.abs(toPos) > 0.05 ||
        Math.abs(toVel) > 0.15 ||
        Math.abs(seamPos) > 0.06 ||
        Math.abs(seamVel) > 0.2;

      if (moving) {
        applyTransforms(maxDisp, seamMax);
        rafId = requestAnimationFrame(step);
      } else {
        clearTransforms();
      }
    };

    const wake = () => {
      if (!rafId) {
        prevFrameTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    };

    const onScroll = () => {
      const now = performance.now();
      const y = window.scrollY;
      const dy = y - lastScrollY;
      const dt = Math.max(8, now - lastTime);
      lastScrollY = y;
      lastTime = now;

      updateBoundaryDepth();

      if (!isNearViewport() || Math.abs(dy) < 0.25) return;

      const pxPerSec = Math.max(-2800, Math.min(2800, (dy / dt) * 1000));
      const amp = isMobile() ? 0.52 : 1;

      // Opposite-phase elastic coupling creates a tactile section-to-section transmission feel
      fromVel += pxPerSec * -0.115 * amp;
      toVel += pxPerSec * 0.145 * amp;
      seamVel += pxPerSec * 0.24 * amp;

      wake();
    };

    updateBoundaryDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateBoundaryDepth, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateBoundaryDepth);
      clearTransforms();
    };
  }, [wrapperRef, fromSectionId, toSectionId, seamPathRef]);
}
