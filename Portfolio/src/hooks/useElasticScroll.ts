import { DependencyList, RefObject, useLayoutEffect } from 'react';
import { prefersReducedMotion } from '../config/textMotionPresets';

export interface ElasticItemSpec {
  selector: string;
  /** Direction & magnitude multiplier relative to scroll velocity (negative = counter-lag) */
  multiplier?: number;
  /** Extra staggered mass per matching element index for cascading elastic wave */
  staggerMass?: number;
  /** Skew multiplier in degrees at peak velocity */
  skewStrength?: number;
  /** Stretch/squash factor at peak velocity */
  stretchStrength?: number;
}

interface SpringBody {
  el: HTMLElement;
  pos: number;
  vel: number;
  mass: number;
  stiffness: number;
  damping: number;
  multiplier: number;
  skewStrength: number;
  stretchStrength: number;
}

const DEFAULT_STIFFNESS = 175;
const DEFAULT_DAMPING = 14;

/**
 * Velocity-reactive damped spring-damper scroll physics for smooth elastic motion
 * on both scroll-down and scroll-up. Drives GPU transform CSS custom properties
 * (--el-y, --el-skew, --el-sx, --el-sy) so it never collides with opacity reveals
 * or CSS hover transitions, and auto-sleeps once all bodies settle.
 */
export function useElasticScroll(
  sectionRef: RefObject<HTMLElement | null>,
  specs: ElasticItemSpec[],
  deps: DependencyList = []
): void {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const bodies: SpringBody[] = [];
    const seen = new Set<HTMLElement>();

    specs.forEach((spec) => {
      const nodes = section.querySelectorAll<HTMLElement>(spec.selector);
      const baseMult = spec.multiplier ?? 1;
      const staggerMass = spec.staggerMass ?? 0.08;
      const skewStrength = spec.skewStrength ?? 1.8;
      const stretchStrength = spec.stretchStrength ?? 0.028;

      nodes.forEach((el, idx) => {
        if (seen.has(el)) return;
        seen.add(el);
        bodies.push({
          el,
          pos: 0,
          vel: 0,
          mass: 0.88 + idx * staggerMass,
          stiffness: DEFAULT_STIFFNESS,
          damping: DEFAULT_DAMPING,
          multiplier: baseMult * (1 + Math.min(idx, 6) * 0.14),
          skewStrength,
          stretchStrength,
        });
      });
    });

    if (!bodies.length) return;

    const isMobile = () => window.innerWidth < 768;
    let lastScrollY = window.scrollY;
    let lastTime = performance.now();
    let rafId = 0;
    let isNearViewport = true;

    const checkVisibility = () => {
      const rect = section.getBoundingClientRect();
      isNearViewport = rect.bottom > -160 && rect.top < window.innerHeight + 160;
    };

    const writeVars = (body: SpringBody, clampedY: number, normImpulse: number) => {
      const skew = Math.max(-2.6, Math.min(2.6, normImpulse * body.skewStrength));
      const mag = Math.min(1, Math.abs(normImpulse));
      const scaleY = 1 + mag * body.stretchStrength;
      const scaleX = 1 - mag * (body.stretchStrength * 0.42);
      body.el.style.setProperty('--el-y', `${clampedY.toFixed(2)}px`);
      body.el.style.setProperty('--el-skew', `${skew.toFixed(2)}deg`);
      body.el.style.setProperty('--el-sy', scaleY.toFixed(4));
      body.el.style.setProperty('--el-sx', scaleX.toFixed(4));
    };

    const clearVars = (body: SpringBody) => {
      body.pos = 0;
      body.vel = 0;
      body.el.style.setProperty('--el-y', '0px');
      body.el.style.setProperty('--el-skew', '0deg');
      body.el.style.setProperty('--el-sy', '1');
      body.el.style.setProperty('--el-sx', '1');
    };

    let prevFrameTime = 0;
    const step = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.032, Math.max(0.008, (now - prevFrameTime) / 1000));
      prevFrameTime = now;

      const maxDisp = isMobile() ? 11 : 24;
      let stillMoving = false;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const springForce = -b.stiffness * b.pos;
        const dampingForce = -b.damping * b.vel;
        const accel = (springForce + dampingForce) / b.mass;
        b.vel += accel * dt;
        b.pos += b.vel * dt;

        if (Math.abs(b.pos) > 0.04 || Math.abs(b.vel) > 0.12) {
          stillMoving = true;
          const clampedY = Math.max(-maxDisp, Math.min(maxDisp, b.pos));
          const normImpulse = clampedY / Math.max(1, maxDisp);
          writeVars(b, clampedY, normImpulse);
        } else if (b.pos !== 0 || b.vel !== 0) {
          clearVars(b);
        }
      }

      if (stillMoving) {
        rafId = requestAnimationFrame(step);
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

      checkVisibility();
      if (!isNearViewport || Math.abs(dy) < 0.25) return;

      // Velocity impulse normalized for trackpad glides, wheel flicks, and scrollbar drags
      const pxPerSec = (dy / dt) * 1000;
      const clampedVel = Math.max(-2400, Math.min(2400, pxPerSec));
      const scaleAmp = isMobile() ? 0.5 : 1;

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.vel += (clampedVel * 0.155 * b.multiplier * scaleAmp) / b.mass;
      }
      wake();
    };

    checkVisibility();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', checkVisibility, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', checkVisibility);
      bodies.forEach(clearVars);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
