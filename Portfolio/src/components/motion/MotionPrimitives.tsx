import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ensureGsapPlugins,
  isCompactViewport,
  prefersReducedMotion,
  SmoothUiTextVariant,
  TEXT_MOTION_PRESETS,
} from '../../config/textMotionPresets';

ensureGsapPlugins();

export type EmphasisKind = 'bold' | 'highlight' | 'underline' | 'italic' | 'shine' | 'shimmer';

export interface EmphasisRule {
  phrase: string;
  kind: EmphasisKind;
}

/**
 * Splits a full source sentence into semantic inline elements without fragmenting DOM reading order.
 * Preserves selectable, SEO-readable text while applying bold, underline, italic, or shine treatments.
 */
export function TextEmphasis({
  text,
  rules = [],
  className = '',
  animateUnderline = true,
}: {
  text: string;
  rules?: EmphasisRule[];
  className?: string;
  animateUnderline?: boolean;
}) {
  if (!rules.length) {
    return <span className={className}>{text}</span>;
  }

  type Segment = { text: string; kind?: EmphasisKind };
  let segments: Segment[] = [{ text }];

  for (const rule of rules) {
    if (!rule.phrase) continue;
    const nextSegments: Segment[] = [];
    for (const seg of segments) {
      if (seg.kind) {
        nextSegments.push(seg);
        continue;
      }
      const idx = seg.text.indexOf(rule.phrase);
      if (idx === -1) {
        nextSegments.push(seg);
        continue;
      }
      if (idx > 0) {
        nextSegments.push({ text: seg.text.slice(0, idx) });
      }
      nextSegments.push({ text: rule.phrase, kind: rule.kind });
      if (idx + rule.phrase.length < seg.text.length) {
        nextSegments.push({ text: seg.text.slice(idx + rule.phrase.length) });
      }
    }
    segments = nextSegments;
  }

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (!seg.kind) return <span key={idx}>{seg.text}</span>;
        if (seg.kind === 'bold') {
          return (
            <strong key={idx} className="tm-emph-bold">
              {seg.text}
            </strong>
          );
        }
        if (seg.kind === 'highlight') {
          return (
            <strong key={idx} className="tm-emph-highlight">
              {seg.text}
            </strong>
          );
        }
        if (seg.kind === 'underline') {
          return (
            <span
              key={idx}
              className={`tm-emph-underline${animateUnderline ? ' tm-underline-draw' : ' is-drawn'}`}
            >
              {seg.text}
            </span>
          );
        }
        if (seg.kind === 'italic') {
          return (
            <em key={idx} className="tm-emph-italic">
              {seg.text}
            </em>
          );
        }
        if (seg.kind === 'shine') {
          return (
            <strong key={idx} className="tm-shine-text">
              {seg.text}
            </strong>
          );
        }
        return (
          <strong key={idx} className="tm-shimmer-sweep">
            {seg.text}
          </strong>
        );
      })}
    </span>
  );
}

/**
 * GSAP-orchestrated Heading component supporting SmoothUI display variants:
 * mask-reveal-up, perspective-text-3d, kinetic-type-scroll, word-cut-staircase, stagger-from-center, line-by-line-slide.
 */
export function AnimatedHeading({
  text,
  as = 'h2',
  variant = 'mask-reveal-up',
  className = '',
  trigger = 'scroll',
  delay = 0,
  reversible = false,
  emphasisRules = [],
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div';
  variant?: SmoothUiTextVariant;
  className?: string;
  trigger?: 'mount' | 'scroll';
  delay?: number;
  reversible?: boolean;
  emphasisRules?: EmphasisRule[];
}) {
  const hostRef = useRef<HTMLElement | null>(null);
  const words = text.split(' ');

  useLayoutEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    ensureGsapPlugins();
    const reduced = prefersReducedMotion();
    const compact = isCompactViewport();
    const preset = as === 'h1' ? TEXT_MOTION_PRESETS.heroTitle : TEXT_MOTION_PRESETS.sectionHeading;

    const ctx = gsap.context(() => {
      const wordEls = el.querySelectorAll('.tm-word-inner');
      if (!wordEls.length) return;

      if (reduced) {
        gsap.set(wordEls, { opacity: 1, y: 0, rotateX: 0, scale: 1, clearProps: 'transform,opacity,filter' });
        return;
      }

      const is3D = variant === 'perspective-text-3d' && !compact;
      const isCenter = variant === 'stagger-from-center' || variant === 'kinetic-center-build';
      const isStaircase = variant === 'word-cut-staircase';

      const fromVars: gsap.TweenVars = {
        opacity: 0,
        y: variant === 'short-slide-down' ? -18 : preset.y ?? 22,
        rotateX: is3D ? -38 : 0,
        scale: variant === 'spring-scale-in' ? 0.94 : 1,
        transformOrigin: is3D ? '50% 100%' : '50% 50%',
      };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        rotateX: 0,
        scale: 1,
        duration: compact ? Math.min(0.55, preset.duration) : preset.duration,
        delay,
        ease: variant === 'spring-scale-in' ? 'back.out(1.2)' : preset.ease,
        stagger: isCenter
          ? { each: preset.stagger, from: 'center' }
          : isStaircase
          ? { each: preset.stagger * 1.35, from: 'start' }
          : preset.stagger,
        clearProps: 'transform,opacity,filter',
      };

      if (trigger === 'scroll') {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          toggleActions: reversible ? 'play none none reverse' : 'play none none none',
          once: !reversible,
        };
      }

      gsap.fromTo(wordEls, fromVars, toVars);

      // Reveal animated underlines inside heading once words settle
      const underlines = el.querySelectorAll('.tm-underline-draw');
      if (underlines.length) {
        gsap.to(underlines, {
          className: 'tm-emph-underline tm-underline-draw is-drawn',
          delay: delay + 0.35,
          duration: 0.01,
          scrollTrigger:
            trigger === 'scroll'
              ? {
                  trigger: el,
                  start: 'top 90%',
                  once: true,
                }
              : undefined,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [text, variant, trigger, delay, reversible, as]);

  const Tag = as;
  const emphasisSet = new Map<string, EmphasisKind>();
  emphasisRules.forEach((r) => emphasisSet.set(r.phrase, r.kind));

  return (
    <Tag
      ref={hostRef as never}
      className={`tm-heading tm-variant-${variant} ${className}`.trim()}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?;:]/g, '');
        const kind = emphasisSet.get(word) ?? emphasisSet.get(cleanWord);
        return (
          <span key={`${word}-${idx}`} className="tm-word-mask">
            <span
              className={`tm-word-inner${
                kind === 'shine'
                  ? ' tm-shine-text'
                  : kind === 'shimmer'
                  ? ' tm-shimmer-sweep'
                  : kind === 'underline'
                  ? ' tm-emph-underline tm-underline-draw'
                  : kind === 'italic'
                  ? ' tm-emph-italic'
                  : kind === 'highlight'
                  ? ' tm-emph-highlight'
                  : kind === 'bold'
                  ? ' tm-emph-bold'
                  : ''
              }`}
            >
              {word}
            </span>
            {idx < words.length - 1 ? '\u00A0' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * GSAP-orchestrated body paragraph with SmoothUI variants:
 * scroll-reveal-paragraph, per-word-crossfade, soft-blur-in, short-slide-right, fade-through, focus-blur-resolve.
 * Avoids character splitting; uses line/block or selective word opacity transitions.
 */
export function AnimatedParagraph({
  text,
  as = 'p',
  variant = 'scroll-reveal-paragraph',
  className = '',
  trigger = 'scroll',
  delay = 0,
  emphasisRules = [],
  stateKey,
}: {
  text: string;
  as?: 'p' | 'span' | 'div';
  variant?: SmoothUiTextVariant;
  className?: string;
  trigger?: 'mount' | 'scroll';
  delay?: number;
  emphasisRules?: EmphasisRule[];
  stateKey?: string | number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsapPlugins();
    const reduced = prefersReducedMotion();
    const preset = TEXT_MOTION_PRESETS.bodyParagraph;

    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(el, { opacity: 1, x: 0, y: 0, filter: 'none', clearProps: 'transform,opacity,filter' });
        el.querySelectorAll('.tm-underline-draw').forEach((u) => u.classList.add('is-drawn'));
        return;
      }

      const useCrossfadeWords = variant === 'per-word-crossfade';
      const targets = useCrossfadeWords ? el.querySelectorAll('.tm-cf-word') : el;

      const fromVars: gsap.TweenVars = {
        opacity: 0,
        y:
          variant === 'short-slide-right' || variant === 'fade-through' || useCrossfadeWords
            ? 0
            : variant === 'short-slide-down'
            ? -10
            : preset.y ?? 14,
        x: variant === 'short-slide-right' ? -14 : 0,
        filter:
          variant === 'soft-blur-in' || variant === 'focus-blur-resolve'
            ? 'blur(5px)'
            : 'none',
      };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        y: 0,
        x: 0,
        filter: 'blur(0px)',
        duration: useCrossfadeWords ? 0.48 : preset.duration,
        delay,
        stagger: useCrossfadeWords ? 0.028 : 0,
        ease: preset.ease,
        clearProps: 'transform,opacity,filter',
      };

      if (trigger === 'scroll') {
        toVars.scrollTrigger = {
          trigger: el,
          start: 'top 91%',
          once: true,
        };
      }

      gsap.fromTo(targets, fromVars, toVars);

      const underlines = el.querySelectorAll('.tm-underline-draw');
      if (underlines.length) {
        gsap.to(underlines, {
          delay: delay + 0.3,
          duration: 0.01,
          onComplete: () => {
            underlines.forEach((u) => u.classList.add('is-drawn'));
          },
          scrollTrigger:
            trigger === 'scroll'
              ? {
                  trigger: el,
                  start: 'top 91%',
                  once: true,
                }
              : undefined,
        });
      }
    }, el);

    return () => ctx.revert();
  }, [text, variant, trigger, delay, stateKey]);

  const Tag = as;

  if (variant === 'per-word-crossfade' && emphasisRules.length === 0) {
    const words = text.split(' ');
    return (
      <Tag ref={ref as never} className={`tm-paragraph ${className}`.trim()}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="tm-cf-word">
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={ref as never} className={`tm-paragraph ${className}`.trim()}>
      <TextEmphasis text={text} rules={emphasisRules} animateUnderline />
    </Tag>
  );
}

/**
 * GSAP timeline-backed Rolling Text / Shared-Axis-Z vertical role rotator.
 * Strictly NO typewriter effect. Smoothly slides previous role out and active role in.
 */
export function RollingRoleText({
  items,
  activeIndex,
  className = '',
  itemClassName = '',
  renderItem,
}: {
  items: string[];
  activeIndex: number;
  className?: string;
  itemClassName?: string;
  renderItem?: (text: string) => ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prevIndexRef = useRef(activeIndex);
  const currentText = items[activeIndex] ?? items[0] ?? '';

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (prevIndexRef.current === activeIndex) return;
    prevIndexRef.current = activeIndex;

    if (prefersReducedMotion()) return;

    const textEl = el.querySelector('.tm-rolling-active');
    if (!textEl) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        textEl,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [activeIndex]);

  return (
    <div ref={containerRef} className={`tm-rolling-wrap ${className}`.trim()}>
      <span className={`tm-rolling-active ${itemClassName}`.trim()}>
        {renderItem ? renderItem(currentText) : currentText}
      </span>
    </div>
  );
}

/**
 * Directional Shared-Axis transition wrapper for dynamic content replacement
 * (active profile card content, chapter modals, arena modals, validation/status text).
 */
export function SharedAxisSwap({
  stateKey,
  axis = 'x',
  children,
  className = '',
}: {
  stateKey: string | number;
  axis?: 'x' | 'y' | 'z';
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isFirstRender = useRef(true);

  useLayoutEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const fromVars: gsap.TweenVars =
        axis === 'x'
          ? { x: 18, opacity: 0 }
          : axis === 'y'
          ? { y: 14, opacity: 0 }
          : { scale: 0.97, opacity: 0, filter: 'blur(3px)' };

      gsap.fromTo(el, fromVars, {
        x: 0,
        y: 0,
        scale: 1,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.36,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
      });
    }, el);

    return () => ctx.revert();
  }, [stateKey, axis]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * GSAP ScrollTrigger Digit Roll / Number Flow Counter.
 * Animates independently from its label once when entering the viewport,
 * and smoothly rolls if target updates (e.g., live GitHub API sync).
 */
export function DigitRollCounter({
  target,
  suffix = '',
  duration = 1.1,
  trigger = 'scroll',
  className = '',
}: {
  target: number;
  suffix?: string;
  duration?: number;
  trigger?: 'scroll' | 'mount';
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayVal, setDisplayVal] = useState(0);
  const hasPlayedRef = useRef(false);
  const currentValRef = useRef({ val: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    ensureGsapPlugins();

    if (prefersReducedMotion()) {
      currentValRef.current.val = target;
      setDisplayVal(target);
      return;
    }

    const ctx = gsap.context(() => {
      const playRoll = () => {
        gsap.to(currentValRef.current, {
          val: target,
          duration: hasPlayedRef.current ? 0.55 : duration,
          ease: 'power3.out',
          onUpdate: () => {
            setDisplayVal(Math.round(currentValRef.current.val));
          },
        });
        hasPlayedRef.current = true;
      };

      if (trigger === 'mount' || hasPlayedRef.current) {
        playRoll();
      } else {
        gsap.fromTo(
          el,
          { scale: 0.92, opacity: 0.65 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            ease: 'back.out(1.2)',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              once: true,
              onEnter: playRoll,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [target, duration, trigger]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`.trim()}>
      {displayVal}
      {suffix}
    </span>
  );
}

/**
 * GSAP Ticker-synchronized Scramble Hover component.
 * Scrambles characters cleanly on pointer enter or keyboard focus, and settles cleanly on leave.
 */
const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

export function ScrambleHoverText({
  text,
  className = '',
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const tickerFnRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setDisplay(text);
  }, [text]);

  const stopScramble = () => {
    if (tickerFnRef.current) {
      gsap.ticker.remove(tickerFnRef.current);
      tickerFnRef.current = null;
    }
    setDisplay(text);
  };

  const trigger = () => {
    if (prefersReducedMotion()) return;
    stopScramble();
    let frame = 0;
    const stepFn = () => {
      frame += 0.45;
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ' || ch === '@' || ch === '/' || ch === '.') return ch;
            if (idx < frame) return text[idx];
            return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
          })
          .join('')
      );
      if (frame >= text.length) {
        stopScramble();
      }
    };
    tickerFnRef.current = stepFn;
    gsap.ticker.add(stepFn);
  };

  useEffect(() => {
    return () => {
      if (tickerFnRef.current) {
        gsap.ticker.remove(tickerFnRef.current);
      }
    };
  }, []);

  return (
    <span
      className={className}
      onMouseEnter={trigger}
      onFocus={trigger}
      onMouseLeave={stopScramble}
    >
      {display}
    </span>
  );
}

/**
 * Newly-inserted message wrapper for AI Assistant messages.
 * Animates ONLY when a brand-new message ID mounts (never uses ScrollTrigger).
 */
export function NewMessageMotion({
  msgId,
  animatedIdsRef,
  className = '',
  children,
}: {
  msgId: string;
  animatedIdsRef: React.MutableRefObject<Set<string>>;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (animatedIdsRef.current.has(msgId)) return;
    animatedIdsRef.current.add(msgId);

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 10, opacity: 0, filter: 'blur(3px)' },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.34,
          ease: 'power3.out',
          clearProps: 'transform,opacity,filter',
        }
      );
    }, el);

    return () => ctx.revert();
  }, [msgId, animatedIdsRef]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
