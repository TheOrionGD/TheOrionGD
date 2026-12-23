import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let pluginsRegistered = false;

export function ensureGsapPlugins(): void {
  if (pluginsRegistered || typeof window === 'undefined') return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  pluginsRegistered = true;
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isCompactViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth <= 768;
}

export interface MotionPreset {
  duration: number;
  stagger: number;
  ease: string;
  y?: number;
  x?: number;
  scale?: number;
}

export const TEXT_MOTION_EASES = {
  default: 'power3.out',
  editorial: 'power4.out',
  spring: 'back.out(1.2)',
  smooth: 'expo.out',
  inOut: 'power2.inOut',
} as const;

export const TEXT_MOTION_PRESETS: Record<string, MotionPreset> = {
  heroTitle: {
    duration: 0.9,
    stagger: 0.08,
    ease: TEXT_MOTION_EASES.editorial,
    y: 28,
  },
  sectionHeading: {
    duration: 0.75,
    stagger: 0.035,
    ease: TEXT_MOTION_EASES.default,
    y: 22,
  },
  bodyParagraph: {
    duration: 0.8,
    stagger: 0.025,
    ease: TEXT_MOTION_EASES.default,
    y: 14,
  },
  navLabel: {
    duration: 0.35,
    stagger: 0.015,
    ease: TEXT_MOTION_EASES.default,
    y: -8,
  },
  buttonText: {
    duration: 0.3,
    stagger: 0.02,
    ease: TEXT_MOTION_EASES.smooth,
    y: 8,
  },
  techTags: {
    duration: 0.5,
    stagger: 0.018,
    ease: TEXT_MOTION_EASES.default,
    y: 8,
  },
  timelineHeading: {
    duration: 0.7,
    stagger: 0.04,
    ease: TEXT_MOTION_EASES.default,
    y: 16,
  },
  projectTitle: {
    duration: 0.65,
    stagger: 0.035,
    ease: TEXT_MOTION_EASES.editorial,
    y: 18,
  },
  certTitle: {
    duration: 0.65,
    stagger: 0.035,
    ease: TEXT_MOTION_EASES.default,
    y: 16,
  },
  counter: {
    duration: 1.1,
    stagger: 0.06,
    ease: TEXT_MOTION_EASES.default,
    scale: 0.94,
  },
};

export type SmoothUiTextVariant =
  | 'mask-reveal-up'
  | 'perspective-text-3d'
  | 'kinetic-type-scroll'
  | 'kinetic-center-build'
  | 'word-cut-staircase'
  | 'line-by-line-slide'
  | 'scroll-reveal-paragraph'
  | 'per-word-crossfade'
  | 'reveal-text'
  | 'rolling-text'
  | 'soft-blur-in'
  | 'focus-blur-resolve'
  | 'fade-through'
  | 'short-slide-down'
  | 'short-slide-right'
  | 'short-slide-up'
  | 'spring-scale-in'
  | 'micro-scale-fade'
  | 'stagger-from-center'
  | 'stagger-from-edges'
  | 'depth-parallax-words'
  | 'shimmer-sweep'
  | 'shine-text';
