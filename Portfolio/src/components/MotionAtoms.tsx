import { ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check, Copy } from 'lucide-react';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import {
  AnimatedHeading,
  DigitRollCounter,
  ScrambleHoverText,
  SharedAxisSwap,
} from './motion/MotionPrimitives';

ensureGsapPlugins();

interface DigitCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  trigger?: 'scroll' | 'mount';
}

export function DigitCounter({
  target,
  suffix = '',
  durationMs = 1100,
  trigger = 'scroll',
}: DigitCounterProps) {
  return (
    <DigitRollCounter
      target={target}
      suffix={suffix}
      duration={Math.max(0.45, durationMs / 1000)}
      trigger={trigger}
    />
  );
}

export function WordReveal({
  text,
  className = '',
  trigger = 'scroll',
}: {
  text: string;
  className?: string;
  staggerMs?: number;
  trigger?: 'scroll' | 'mount';
}) {
  return (
    <AnimatedHeading
      text={text}
      as="span"
      variant="mask-reveal-up"
      trigger={trigger}
      className={className}
    />
  );
}

export function ScrambleText({ text, className = '' }: { text: string; className?: string }) {
  return <ScrambleHoverText text={text} className={className} />;
}

export function MagneticButton({
  children,
  className = '',
  onClick,
  href,
  target,
  rel,
  type = 'button',
  ariaLabel,
  disabled,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
  disabled?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const quickXRef = useRef<((v: number) => gsap.core.Tween) | null>(null);
  const quickYRef = useRef<((v: number) => gsap.core.Tween) | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      quickXRef.current = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      quickYRef.current = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
    }, el);

    return () => {
      quickXRef.current = null;
      quickYRef.current = null;
      ctx.revert();
    };
  }, []);

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion() || disabled) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    quickXRef.current?.(dx);
    quickYRef.current?.(dy);
  };

  const onLeave = () => {
    if (prefersReducedMotion()) return;
    quickXRef.current?.(0);
    quickYRef.current?.(0);
  };

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        className={`magnetic-btn ${className}`.trim()}
        aria-label={ariaLabel}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        onBlur={onLeave}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      className={`magnetic-btn ${className}`.trim()}
      aria-label={ariaLabel}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      onBlur={onLeave}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export function CopyButton({ value, label = 'Copy' }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`copy-pill-btn${copied ? ' is-copied' : ''}`}
      onClick={handleCopy}
      aria-label={`Copy ${value}`}
    >
      {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
      <SharedAxisSwap stateKey={copied ? 'copied' : label} axis="y" className="tm-copy-morph">
        <span>{copied ? 'Copied' : label}</span>
      </SharedAxisSwap>
    </button>
  );
}

export function SafeImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  fallbackTitle,
  fallbackSubtitle,
  loading = 'eager',
}: {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  loading?: 'lazy' | 'eager';
}) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div className={`safe-img-fallback ${className}`} role="img" aria-label={alt}>
        <div className="safe-img-fallback-inner">
          <span className="safe-img-monogram">TØG</span>
          {fallbackTitle && <strong className="safe-img-title">{fallbackTitle}</strong>}
          {fallbackSubtitle && <span className="safe-img-sub">{fallbackSubtitle}</span>}
        </div>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => {
        if (fallbackSrc && currentSrc !== fallbackSrc) {
          setCurrentSrc(fallbackSrc);
        } else {
          setFailed(true);
        }
      }}
    />
  );
}
