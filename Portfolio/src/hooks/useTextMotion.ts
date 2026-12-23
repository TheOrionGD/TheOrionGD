import { DependencyList, RefObject, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';

ensureGsapPlugins();

/**
 * Runs a scoped GSAP setup inside useLayoutEffect with automatic cleanup.
 * Always passes reduced-motion state so callers can short-circuit cleanly.
 */
export function useGsapMotion(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (ctx: { gsap: typeof gsap; ScrollTrigger: typeof ScrollTrigger; reduced: boolean }) => void,
  deps: DependencyList = []
): void {
  useLayoutEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    ensureGsapPlugins();
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      setup({ gsap, ScrollTrigger, reduced });
    }, scope);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * ScrollTrigger-backed reveal for a section container and its semantic children.
 * Uses controlled once/reversible triggers and guarantees elements remain visible under reduced motion.
 */
export function useScrollSectionMotion(
  sectionRef: RefObject<HTMLElement | null>,
  options: {
    triggerSelector?: string;
    headingSelector?: string;
    bodySelector?: string;
    staggerSelector?: string;
    reversible?: boolean;
    start?: string;
  } = {},
  deps: DependencyList = []
): void {
  const {
    headingSelector = '.tm-scroll-heading',
    bodySelector = '.tm-scroll-body',
    staggerSelector = '.tm-scroll-item',
    reversible = false,
    start = 'top 86%',
  } = options;

  useGsapMotion(
    sectionRef,
    ({ gsap: g, reduced }) => {
      const root = sectionRef.current;
      if (!root || reduced) return;

      const headings = root.querySelectorAll(headingSelector);
      const bodies = root.querySelectorAll(bodySelector);
      const items = root.querySelectorAll(staggerSelector);

      if (headings.length > 0) {
        g.fromTo(
          headings,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start,
              toggleActions: reversible ? 'play none none reverse' : 'play none none none',
              once: !reversible,
            },
          }
        );
      }

      if (bodies.length > 0) {
        g.fromTo(
          bodies,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.76,
            stagger: 0.08,
            delay: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start,
              toggleActions: reversible ? 'play none none reverse' : 'play none none none',
              once: !reversible,
            },
          }
        );
      }

      if (items.length > 0) {
        g.fromTo(
          items,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: root,
              start: 'top 84%',
              toggleActions: reversible ? 'play none none reverse' : 'play none none none',
              once: !reversible,
            },
          }
        );
      }
    },
    deps
  );
}

/**
 * Refreshes ScrollTrigger positions safely after dynamic layout changes (tabs, filters, modals).
 */
export function useRefreshScrollTrigger(deps: DependencyList): void {
  useEffect(() => {
    ensureGsapPlugins();
    const id = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 60);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
