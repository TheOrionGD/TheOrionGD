import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowUpRight, Code2, Layers } from 'lucide-react';
import { prefersReducedMotion } from '../config/textMotionPresets';

interface SplashScreenProps {
  imageSrc: string;
  onRevealStart?: () => void;
  onComplete: () => void;
}

export function SplashScreen({ imageSrc, onRevealStart, onComplete }: SplashScreenProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const ribbonsRef = useRef<SVGSVGElement | null>(null);
  const topChromeRef = useRef<HTMLDivElement | null>(null);
  const bottomBarRef = useRef<HTMLDivElement | null>(null);
  const leftWordRef = useRef<HTMLSpanElement | null>(null);
  const rightWordRef = useRef<HTMLSpanElement | null>(null);
  const portalRef = useRef<HTMLDivElement | null>(null);
  const portalImgRef = useRef<HTMLImageElement | null>(null);
  const portalVeilRef = useRef<HTMLDivElement | null>(null);
  const portalGlyphsRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLSpanElement | null>(null);
  const progressPctRef = useRef<HTMLSpanElement | null>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const [imgReady, setImgReady] = useState(false);
  const doneRef = useRef(false);
  const revealFiredRef = useRef(false);
  const onRevealStartRef = useRef(onRevealStart);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onRevealStartRef.current = onRevealStart;
    onCompleteRef.current = onComplete;
  }, [onRevealStart, onComplete]);

  const finishAll = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onCompleteRef.current();
  }, []);

  const fireReveal = useCallback(() => {
    if (revealFiredRef.current) return;
    revealFiredRef.current = true;
    onRevealStartRef.current?.();
  }, []);

  const handleSkip = useCallback(() => {
    const overlay = overlayRef.current;
    tlRef.current?.kill();
    fireReveal();
    if (!overlay) {
      finishAll();
      return;
    }
    gsap.to(overlay, {
      opacity: 0,
      duration: 0.34,
      ease: 'power2.out',
      onComplete: finishAll,
    });
  }, [finishAll, fireReveal]);

  // Preload panoramic hero artwork before the aperture blooms
  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = imageSrc;
    const finish = () => {
      if (active) setImgReady(true);
    };
    if (img.complete) {
      finish();
    } else {
      img.onload = finish;
      img.onerror = finish;
    }
    const safety = window.setTimeout(finish, 450);
    return () => {
      active = false;
      window.clearTimeout(safety);
    };
  }, [imageSrc]);

  // Skip immediately for reduced motion users
  useEffect(() => {
    if (prefersReducedMotion()) {
      fireReveal();
      finishAll();
    }
  }, [finishAll, fireReveal]);

  // Lock body scroll briefly while splash plays
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    if (!imgReady || doneRef.current) return;

    const overlay = overlayRef.current;
    const ribbons = ribbonsRef.current;
    const topChrome = topChromeRef.current;
    const bottomBar = bottomBarRef.current;
    const portal = portalRef.current;
    const portalImg = portalImgRef.current;
    const portalVeil = portalVeilRef.current;
    const portalGlyphs = portalGlyphsRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    const progressFill = progressFillRef.current;
    const progressPct = progressPctRef.current;

    if (!overlay || !portal || !leftWord || !rightWord) {
      fireReveal();
      finishAll();
      return;
    }

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobile = vw <= 768;

    // Measure actual Josefin Sans wordmark metrics so Stage 0 is unmistakably the letter "I" in THEORIONGD
    const computedSize = parseFloat(window.getComputedStyle(leftWord).fontSize) || (isMobile ? 42 : Math.min(99, vw * 0.064));
    const letterIWidth = Math.max(7, Math.round(computedSize * 0.145));
    const letterIHeight = Math.round(computedSize * 0.72);
    const letterIRadius = 2;
    // Josefin Sans optical cap-center sits slightly higher than line-box midpoint
    const letterIOffsetY = Math.round(-computedSize * 0.035);

    // Stage 1: Sculpted vertical capsule grown out from the letter "I"
    const capsuleW = isMobile ? Math.max(52, Math.min(72, vw * 0.17)) : Math.max(78, Math.min(112, vw * 0.074));
    const capsuleH = isMobile ? Math.max(132, Math.min(184, vh * 0.24)) : Math.max(210, Math.min(290, vh * 0.34));

    // Stage 2: Iconic wide horizontal stadium pill aperture
    const wideW = isMobile ? Math.min(vw * 0.72, 320) : Math.max(420, Math.min(680, vw * 0.46));
    const wideH = isMobile ? Math.min(vh * 0.3, 250) : Math.max(280, Math.min(410, vh * 0.46));

    // Final Stage: Full-bleed viewport matching DeveloperHero (.hero-ref-frame)
    const targetW = vw;
    const targetH = vh;
    const targetRadius = 0;

    // Kerning gap tightly synced so Stage 0 reads as one crisp "THEORIONGD" wordmark
    const letterKerning = Math.max(3, computedSize * 0.075);
    const gapSlit = letterIWidth / 2 + letterKerning;
    const gapCapsule = capsuleW / 2 + (isMobile ? 8 : 14);
    const gapWide = wideW / 2 + (isMobile ? 14 : 30);
    const gapExit = vw * 0.68;

    const getInsetClip = (w: number, h: number, radius: number, offsetY = 0) => {
      const ix = Math.max(0, (targetW - w) / 2);
      const top = Math.max(0, (targetH - h) / 2 + offsetY);
      const bottom = Math.max(0, (targetH - h) / 2 - offsetY);
      return `inset(${top.toFixed(1)}px ${ix.toFixed(1)}px ${bottom.toFixed(1)}px ${ix.toFixed(1)}px round ${radius}px)`;
    };

    const pct = { value: 0 };

    gsap.set(portal, {
      width: targetW,
      height: targetH,
      clipPath: getInsetClip(letterIWidth, letterIHeight, letterIRadius, letterIOffsetY),
      opacity: 1,
    });
    if (portalImg) gsap.set(portalImg, { scale: 1.24, opacity: 1 });
    if (portalVeil) gsap.set(portalVeil, { opacity: 0.14 });
    if (portalGlyphs) gsap.set(portalGlyphs, { opacity: 0, scale: 0.92 });
    gsap.set(leftWord, { x: -gapSlit, yPercent: -50, y: 0, opacity: 1 });
    gsap.set(rightWord, { x: gapSlit, yPercent: -50, y: 0, opacity: 1 });
    if (ribbons) gsap.set(ribbons, { opacity: 0, scale: 1.04 });
    if (topChrome) gsap.set(topChrome, { opacity: 0, y: -12 });
    if (bottomBar) gsap.set(bottomBar, { opacity: 0, y: 18 });
    if (progressFill) gsap.set(progressFill, { scaleX: 0 });

    const hardTimeout = window.setTimeout(() => {
      fireReveal();
      finishAll();
    }, 4600);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(hardTimeout);
          finishAll();
        },
      });
      tlRef.current = tl;

      // Stage 1: Hold briefly so "THEORIONGD" reads clearly, then expand the letter "I" into a vertical capsule
      tl.to(
        portal,
        {
          clipPath: getInsetClip(capsuleW, capsuleH, 999, 0),
          duration: 0.5,
          ease: 'power3.inOut',
        },
        0.34
      )
        .to(
          leftWord,
          {
            x: -gapCapsule,
            duration: 0.5,
            ease: 'power3.inOut',
          },
          '<'
        )
        .to(
          rightWord,
          {
            x: gapCapsule,
            duration: 0.5,
            ease: 'power3.inOut',
          },
          '<'
        )
        .to(
          portalImg,
          {
            scale: 1.16,
            duration: 0.5,
            ease: 'power3.inOut',
          },
          '<'
        );

      // Stage 2: Blooms dramatically into iconic wide stadium pill + sweeping ribbons + chrome & bottom bar
      tl.to(
        portal,
        {
          clipPath: getInsetClip(wideW, wideH, 999, 0),
          duration: 0.72,
          ease: 'expo.inOut',
        },
        '+=0.04'
      )
        .to(
          leftWord,
          {
            x: -gapWide,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<'
        )
        .to(
          rightWord,
          {
            x: gapWide,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<'
        )
        .to(
          portalImg,
          {
            scale: 1.07,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<'
        )
        .to(
          ribbons,
          {
            opacity: 1,
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
          },
          '<+0.12'
        )
        .to(
          topChrome,
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            ease: 'power3.out',
          },
          '<+0.16'
        )
        .to(
          bottomBar,
          {
            opacity: 1,
            y: 0,
            duration: 0.52,
            ease: 'power3.out',
          },
          '<+0.08'
        )
        .to(
          portalGlyphs,
          {
            opacity: 1,
            scale: 1,
            duration: 0.36,
            ease: 'power2.out',
          },
          '<+0.18'
        );

      // Stage 3: Calm showcase hold while hairline progress fills smoothly 0% -> 100%
      tl.to(
        pct,
        {
          value: 100,
          duration: 0.92,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (progressPct) {
              progressPct.textContent = `${Math.round(pct.value)}%`;
            }
          },
        },
        '-=0.35'
      )
        .to(
          progressFill,
          {
            scaleX: 1,
            duration: 0.92,
            ease: 'power2.inOut',
          },
          '<'
        )
        .to(
          portalImg,
          {
            scale: 1.03,
            duration: 0.92,
            ease: 'sine.inOut',
          },
          '<'
        );

      // Stage 4: Stadium aperture sweeps out to exact full-bleed Hero viewport
      tl.to(
        [topChrome, bottomBar, ribbons, portalGlyphs],
        {
          opacity: 0,
          duration: 0.34,
          ease: 'power2.in',
        },
        '+=0.08'
      )
        .to(
          portal,
          {
            clipPath: getInsetClip(targetW, targetH, targetRadius, 0),
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<+0.04'
        )
        .to(
          leftWord,
          {
            x: -gapExit,
            opacity: 0,
            duration: 0.54,
            ease: 'power3.in',
          },
          '<'
        )
        .to(
          rightWord,
          {
            x: gapExit,
            opacity: 0,
            duration: 0.54,
            ease: 'power3.in',
          },
          '<'
        )
        .to(
          portalImg,
          {
            scale: 1,
            duration: 0.72,
            ease: 'expo.inOut',
          },
          '<'
        )
        .to(
          portalVeil,
          {
            opacity: 0,
            duration: 0.45,
            ease: 'power2.out',
          },
          '<'
        )
        .call(fireReveal, [], '-=0.22')
        .to(
          overlay,
          {
            opacity: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
          '-=0.14'
        );
    }, overlay);

    return () => {
      window.clearTimeout(hardTimeout);
      ctx.revert();
    };
  }, [finishAll, fireReveal, imgReady]);

  return (
    <div
      ref={overlayRef}
      className="splash-screen"
      role="status"
      aria-live="polite"
      aria-label="Loading TheOrionGD portfolio"
    >
      {/* Subtle sweeping curved background ribbons matching reference frames 2–4 */}
      <svg
        ref={ribbonsRef}
        className="splash-bg-ribbons"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path
          d="M -160 -80 C 120 260, 420 520, 620 980"
          fill="none"
          stroke="var(--color-border-hairline)"
          strokeWidth="62"
          strokeLinecap="round"
        />
        <path
          d="M 100 -100 C 320 290, 640 500, 960 980"
          fill="none"
          stroke="var(--color-surface-secondary)"
          strokeWidth="92"
          strokeLinecap="round"
          opacity="0.72"
        />
        <path
          d="M 740 -80 C 980 280, 1180 560, 1520 820"
          fill="none"
          stroke="var(--color-accent-sage)"
          strokeWidth="74"
          strokeLinecap="round"
          opacity="0.28"
        />
        <path
          d="M 1180 -60 C 980 340, 820 560, 640 980"
          fill="none"
          stroke="var(--color-accent-warm)"
          strokeWidth="58"
          strokeLinecap="round"
          opacity="0.34"
        />
      </svg>

      {/* Quiet editorial top bar matching reference frames 2–4 */}
      <div ref={topChromeRef} className="splash-top-chrome" aria-hidden="true">
        <div className="splash-top-group">
          <span className="splash-top-brand">TheOrionGD</span>
          <span className="splash-top-sep">·</span>
          <span className="splash-top-item">Journey</span>
          <span className="splash-top-item">Stack</span>
          <span className="splash-top-item">Projects</span>
          <span className="splash-top-item">Certificates</span>
        </div>
        <div className="splash-top-group splash-top-right">
          <span className="splash-top-item">Innovate</span>
          <span className="splash-top-item">Build</span>
          <span className="splash-top-item">Impact</span>
        </div>
      </div>

      {/* Unified Center Portal: THEOR [needle slit -> vertical capsule -> wide stadium pill] ONGD */}
      <div className="splash-portal-stage" aria-hidden="true">
        <div ref={portalRef} className="splash-portal-frame">
          <img
            ref={portalImgRef}
            src={imageSrc}
            alt=""
            className="splash-portal-img"
            referrerPolicy="no-referrer"
          />
          <div ref={portalVeilRef} className="splash-portal-veil" />
        </div>

        {/* Subtle inner aperture edge glyphs echoing the reference frame */}
        <div ref={portalGlyphsRef} className="splash-portal-glyphs">
          <span className="splash-portal-glyph">
            <Code2 size={18} strokeWidth={1.6} />
          </span>
          <span className="splash-portal-glyph">
            <Layers size={18} strokeWidth={1.6} />
          </span>
        </div>

        <span ref={leftWordRef} className="splash-word splash-word-left">
          THEOR
        </span>
        <span ref={rightWordRef} className="splash-word splash-word-right">
          ONGD
        </span>
      </div>

      {/* Editorial bottom bar: Drop-cap lead + hairline progress rule + Enter pill */}
      <div ref={bottomBarRef} className="splash-bottom-bar">
        <div className="splash-bottom-copy">
          <span className="splash-dropcap" aria-hidden="true">
            G
          </span>
          <p className="splash-bottom-text">
            odfrey T R (@TheOrionGD) — Software Engineering Generalist, Applied AI, Platform Systems
            &amp; Android builds crafted for production impact.
          </p>
        </div>

        <div className="splash-bottom-rule-wrap" aria-hidden="true">
          <div className="splash-progress-track">
            <span ref={progressFillRef} className="splash-progress-fill" />
          </div>
          <span ref={progressPctRef} className="splash-progress-pct tabular-nums">
            0%
          </span>
        </div>

        <button
          type="button"
          className="splash-enter-pill"
          onClick={handleSkip}
          aria-label="Enter portfolio now"
        >
          <span>Enter Portfolio</span>
          <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
