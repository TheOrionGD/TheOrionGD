import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight, ArrowUpRight, User } from 'lucide-react';
import heroAlpineDawnLedge from '../../assets/images/hero_alpine_dawn_ledge_1798026631464.jpg';
import { HERO_CONFIG } from '../../config/heroConfig';
import { HERO_STATS } from '../../data/portfolioData';
import { ensureGsapPlugins, prefersReducedMotion } from '../../config/textMotionPresets';
import { MagneticButton } from '../MotionAtoms';
import { DigitRollCounter, ScrambleHoverText, SharedAxisSwap } from '../motion/MotionPrimitives';
import { useAppRouter } from '../../utils/router';
import { HeroParticleCanvas } from './HeroParticleCanvas';

interface DeveloperHeroProps {
  heroRevealed: boolean;
}

const REFERENCE_STATS_COUNT = 5;

export function DeveloperHero({ heroRevealed }: DeveloperHeroProps) {
  const { navigate } = useAppRouter();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [specIndex, setSpecIndex] = useState(0);

  useEffect(() => {
    const specs = HERO_CONFIG.left.expertise;
    if (!specs.length) return;
    const id = window.setInterval(() => {
      setSpecIndex((prev) => (prev + 1) % specs.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, []);
  const [isMobileView, setIsMobileView] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobileView(e.matches);
    setIsMobileView(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const portraitImgRef = useRef<HTMLImageElement | null>(null);
  const scrollProgressRef = useRef<number>(0);

  // Entrance reveal choreography after SplashScreen aperture completes
  useLayoutEffect(() => {
    const frame = frameRef.current;
    if (!frame || !heroRevealed || prefersReducedMotion()) return;
    ensureGsapPlugins();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-center-identity > *',
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.62, stagger: 0.08, clearProps: 'transform,opacity' }
      );
      if (frame.querySelector('.hero-portrait-figure')) {
        tl.fromTo(
          '.hero-portrait-figure',
          { y: 24, opacity: 0, scale: 0.98 },
          { y: 0, opacity: 1, scale: 1, duration: 0.78, ease: 'power2.out', clearProps: 'transform,opacity' },
          '-=0.45'
        );
      }
      tl.fromTo(
        '.hero-left-col > *',
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.56, stagger: 0.06, clearProps: 'transform,opacity' },
        '-=0.56'
      )
        .fromTo(
          '.hero-philosophy-heading',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, clearProps: 'transform,opacity' },
          '-=0.56'
        )
        .fromTo(
          '.hero-philosophy-item',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.58, stagger: 0.11, clearProps: 'transform,opacity' },
          '-=0.38'
        )
        .fromTo(
          '.hero-ref-bottom-bar',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.52, clearProps: 'transform,opacity' },
          '-=0.38'
        );
    }, frame);

    return () => ctx.revert();
  }, [heroRevealed]);

  // 5-Phase Scroll-Driven Portrait Transformation (GSAP ScrollTrigger + Particle Canvas)
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const frame = frameRef.current;
    const portraitWrap = portraitWrapRef.current;
    if (!stage || !frame || prefersReducedMotion()) {
      scrollProgressRef.current = 0;
      return;
    }

    ensureGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const leftCol = frame.querySelector<HTMLElement>('.hero-left-col');
      const rightItems = frame.querySelectorAll<HTMLElement>('.hero-philosophy-item');
      const rightHead = frame.querySelector<HTMLElement>('.hero-philosophy-heading');
      const centerId = frame.querySelector<HTMLElement>('.hero-center-identity');
      const bottomBar = frame.querySelector<HTMLElement>('.hero-ref-bottom-bar');
      const exitVeil = frame.querySelector<HTMLElement>('.hero-transition-veil');
      const backdropImg = frame.querySelector<HTMLElement>('.hero-obsidian-img');
      const watermark = frame.querySelector<HTMLElement>('.hero-ref-watermark');

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.45,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const maskProgress = Math.max(0, Math.min(1, (self.progress - 0.24) / 0.56));
            frame.style.setProperty('--portrait-dissolve', maskProgress.toFixed(4));
          },
          onLeaveBack: () => {
            scrollProgressRef.current = 0;
            frame.style.setProperty('--portrait-dissolve', '0');
          },
        },
      });

      if (centerId) {
        tl.to(centerId, { y: -42, opacity: 0.08, duration: 0.48 }, 0.14);
      }

      if (leftCol) {
        tl.to(leftCol, { x: -34, y: 20, opacity: 0.06, duration: 0.46 }, 0.14);
      }

      if (rightHead) {
        tl.to(rightHead, { x: 24, opacity: 0.08, duration: 0.36 }, 0.16);
      }
      rightItems.forEach((item, idx) => {
        tl.to(
          item,
          { x: 28 + idx * 8, y: 18 + idx * 14, opacity: 0.04, duration: 0.4 },
          0.18 + idx * 0.065
        );
      });

      if (portraitWrap) {
        tl.to(portraitWrap, { y: 42, scale: 1.04, duration: 0.34, ease: 'power1.inOut' }, 0.12).to(
          portraitWrap,
          { y: 120, scale: 0.96, opacity: 0, duration: 0.44, ease: 'power1.in' },
          0.46
        );
      }

      if (backdropImg) {
        tl.to(backdropImg, { scale: 1.08, yPercent: 4, duration: 1 }, 0);
      }

      if (watermark) {
        tl.to(watermark, { y: -28, opacity: 0.1, duration: 0.56 }, 0.12);
      }

      if (bottomBar) {
        tl.to(bottomBar, { y: 24, opacity: 0, duration: 0.28 }, 0.22);
      }

      if (exitVeil) {
        tl.to(exitVeil, { opacity: 1, duration: 0.28 }, 0.72);
      }

      return () => {
        scrollProgressRef.current = 0;
        frame.style.setProperty('--portrait-dissolve', '0');
      };
    });

    mm.add('(max-width: 768px), (max-height: 639px)', () => {
      const backdropImg = frame.querySelector<HTMLElement>('.hero-obsidian-img');
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          onUpdate: (self) => {
            scrollProgressRef.current = self.progress;
            const maskProgress = Math.max(0, Math.min(1, (self.progress - 0.18) / 0.6));
            frame.style.setProperty('--portrait-dissolve', maskProgress.toFixed(4));
          },
        },
      });

      if (portraitWrap) {
        tl.to(portraitWrap, { y: 48, opacity: 0.18, duration: 1 }, 0);
      }
      if (backdropImg) {
        tl.to(backdropImg, { scale: 1.05, duration: 1 }, 0);
      }

      return () => {
        scrollProgressRef.current = 0;
        frame.style.setProperty('--portrait-dissolve', '0');
      };
    });

    return () => {
      mm.revert();
    };
  }, [isMobileView]);

  const { left, center, right, availability, meta, portraitSrc, portraitAlt } = HERO_CONFIG;
  const displayStats = HERO_STATS.slice(0, REFERENCE_STATS_COUNT);

  return (
    <section
      ref={stageRef}
      id="hero"
      className="hero-cinematic-stage hero-ref-stage"
      aria-label="Godfrey T R — Engineering Portfolio Hero"
    >
      <div className="hero-cinematic-sticky hero-ref-sticky">
        <div
          ref={frameRef}
          className="hero-frame-card hero-cinematic-frame hero-ref-frame"
          style={{ ['--portrait-dissolve' as string]: '0' }}
        >
          {/* Full-bleed Alpine Dawn Fjord & Foreground Mossy Rock Ledge */}
          <div className="hero-obsidian-backdrop" aria-hidden="true">
            <img
              src={heroAlpineDawnLedge}
              alt=""
              className="hero-obsidian-img hero-ref-bg-img"
              referrerPolicy="no-referrer"
            />
            <div className="hero-obsidian-scrim hero-ref-scrim" />
          </div>

          {/* Rounded alpine-image knockout watermark ("TheOrionGD") */}
          <div className="hero-ref-watermark" aria-hidden="true">
            <span
              className="hero-ref-watermark-text"
              style={{ backgroundImage: `url(${heroAlpineDawnLedge})` }}
            >
              TheOrionGD
            </span>
          </div>

          {/* Scroll-driven silhouette metallic particle & atmospheric trail canvas (desktop/tablet only) */}
          {!isMobileView && (
            <HeroParticleCanvas
              portraitSrc={portraitSrc}
              progressRef={scrollProgressRef}
              portraitImgRef={portraitImgRef}
            />
          )}

          {/* Main integrated asymmetric three-column composition */}
          <div className="hero-cinematic-shell hero-ref-shell">
            <div className="hero-three-col-grid hero-ref-grid">
              {/* LEFT COLUMN (27%): Personal Introduction & Identity */}
              <div className="hero-left-col hero-ref-left">
                <div className="hero-ref-eyebrow-row">
                  <span>{left.eyebrow}</span>
                  <span className="hero-ref-eyebrow-rule" aria-hidden="true" />
                </div>

                <h2 className="hero-intro-heading hero-ref-heading">
                  Engineering
                  <br />
                  Beyond
                  <br />
                  Boundaries<span className="hero-ref-dot">.</span>
                </h2>

                <div className="hero-intro-role hero-ref-role" aria-live="polite">
                  <SharedAxisSwap stateKey={left.expertise[specIndex]} axis="y">
                    <span>{left.expertise[specIndex]}</span>
                  </SharedAxisSwap>
                </div>

                <p className="hero-intro-desc hero-ref-desc">
                  I explore how technology connects, design{' '}
                  <strong>intelligent systems</strong>, and engineer complete{' '}
                  <strong>digital</strong> experiences — from{' '}
                  <strong>concept</strong> and architecture to deployment.
                </p>

                <div className="hero-cinematic-actions hero-ref-actions">
                  <MagneticButton
                    className="hero-ref-cta-primary"
                    onClick={() => navigate(left.primaryCta.to)}
                  >
                    <span>{left.primaryCta.label}</span>
                    <span className="hero-ref-cta-circle" aria-hidden="true">
                      <ArrowUpRight size={15} strokeWidth={2.2} />
                    </span>
                  </MagneticButton>

                  <MagneticButton
                    href={left.secondaryCta.href}
                    className="hero-ref-cta-secondary"
                  >
                    <span>{left.secondaryCta.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </MagneticButton>
                </div>

                {availability.enabled && (
                  <p className="hero-ref-availability" aria-label={`Availability: ${availability.label}`}>
                    <span className="hero-ref-avail-dot" aria-hidden="true" />
                    <span>{availability.label}</span>
                  </p>
                )}
              </div>

              {/* CENTER COLUMN (46%): Giant Identity & Back-Facing Developer on Rock Ledge */}
              <div className="hero-center-col hero-ref-center">
                <div className="hero-center-identity hero-ref-identity">
                  <h1 className="hero-center-name hero-ref-name">{center.name}</h1>
                  <div className="hero-ref-brand-row">
                    <span className="hero-ref-brand-rule" aria-hidden="true" />
                    <span className="hero-ref-brand-id">
                      <ScrambleHoverText text="THEORIONGD" />
                    </span>
                    <span className="hero-ref-brand-rule" aria-hidden="true" />
                  </div>
                  <p className="hero-center-descriptor hero-ref-descriptor">
                    TØG
                  </p>
                </div>

                {!isMobileView && (
                  <div className="hero-portrait-anchor hero-ref-portrait-anchor" ref={portraitWrapRef}>
                    <div className="hero-portrait-figure hero-ref-portrait-figure">
                      {!portraitFailed ? (
                        <img
                          ref={portraitImgRef}
                          src={portraitSrc}
                          alt={portraitAlt}
                          className="hero-portrait-img hero-ref-portrait-img"
                          referrerPolicy="no-referrer"
                          onError={() => setPortraitFailed(true)}
                        />
                      ) : (
                        <div className="hero-portrait-fallback" role="img" aria-label={portraitAlt}>
                          <User size={54} strokeWidth={1.1} aria-hidden="true" />
                          <span>TØG</span>
                        </div>
                      )}
                    </div>
                    <div className="hero-ref-contact-shadow" aria-hidden="true" />
                  </div>
                )}
              </div>

              {/* RIGHT COLUMN (27%): The Philosophy */}
              <div className="hero-right-col hero-ref-right" aria-label="Engineering philosophy">
                <div className="hero-philosophy-heading hero-ref-phil-heading">
                  <span>{right.heading}</span>
                  <span className="hero-ref-phil-rule" aria-hidden="true" />
                </div>

                <div className="hero-philosophy-list hero-ref-phil-list">
                  {right.items.map((item, idx) => (
                    <div key={item.id} className="hero-philosophy-item hero-ref-phil-item">
                      <span className="hero-ref-phil-index tabular-nums">0{idx + 1}</span>
                      <h3 className="hero-ref-phil-keyword">{item.keyword}</h3>
                      <p className="hero-ref-phil-desc">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Smoked-Glass Bottom Architecture Rail */}
          <div className="hero-ref-bottom-bar">
            <div className="hero-ref-bottom-inner">
              <div className="hero-ref-meta-left">
                <span>{meta.journey}</span>
                <span aria-hidden="true">—</span>
                <span>{meta.location}</span>
              </div>

              <div className="hero-ref-stats-row" aria-label="Verified career metrics">
                {displayStats.map((stat) => (
                  <div key={stat.label} className="hero-ref-stat" title={stat.detail}>
                    <span className="hero-ref-stat-val tabular-nums">
                      <DigitRollCounter target={stat.target} suffix={stat.suffix} />
                    </span>
                    <span className="hero-ref-stat-lbl">{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="hero-ref-meta-right">
                <span className="hero-ref-focus">{meta.focus}</span>
                <a
                  href="#journey"
                  className="hero-ref-scroll-pill"
                  aria-label="Scroll down to explore engineering journey"
                >
                  <span>Scroll</span>
                  <ArrowDown size={14} className="hero-scroll-arrow" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className="hero-transition-veil" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
