import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { MagneticButton } from './MotionAtoms';
import {
  AnimatedParagraph,
  ScrambleHoverText,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { AppLink, useAppRouter } from '../utils/router';

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function UmbraFooter() {
  const { navigate } = useAppRouter();

  const footerRef = useRef<HTMLElement | null>(null);
  const wordmarkCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -9999,
    y: -9999,
    active: false,
  });

  // One-shot ScrollTrigger typography reveal on footer entry (never per-scroll-frame text animations)
  useGsapMotion(footerRef, ({ gsap, reduced }) => {
    if (reduced) return;

    gsap.fromTo(
      '.umbra-headline',
      { y: 20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.umbra-directory-band',
          start: 'top 86%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      '.umbra-link-col',
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.umbra-directory-band',
          start: 'top 90%',
          once: true,
        },
      }
    );
  }, []);

  // Smooth scale & fade reveal as Footer scrolls into view (completes well before page bottom)
  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;
    ensureGsapPlugins();

    const heroInner = footer.querySelector('.umbra-hero-inner');
    const eclipseCanvas = footer.querySelector('.umbra-eclipse-canvas');
    const directoryBand = footer.querySelector('.umbra-directory-band');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      if (heroInner) {
        gsap.fromTo(
          heroInner,
          { scale: 0.935, y: 28, opacity: 0.16 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top 96%',
              end: 'top 42%',
              scrub: 0.45,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (eclipseCanvas) {
        gsap.fromTo(
          eclipseCanvas,
          { scale: 1.09, opacity: 0.2 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'top 38%',
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (directoryBand) {
        gsap.fromTo(
          directoryBand,
          { scale: 0.97, y: 20, opacity: 0.25 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: directoryBand,
              start: 'top 98%',
              end: 'top 66%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    mm.add('(max-width: 768px)', () => {
      if (heroInner) {
        gsap.fromTo(
          heroInner,
          { scale: 0.96, y: 18, opacity: 0.28 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top 98%',
              end: 'top 52%',
              scrub: 0.35,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (eclipseCanvas) {
        gsap.fromTo(
          eclipseCanvas,
          { scale: 1.05, opacity: 0.35 },
          {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'top 50%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  // Giant Interactive Dot-Matrix Wordmark Canvas ("THEORIONGD")
  useEffect(() => {
    const canvas = wordmarkCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    interface DotCell {
      x: number;
      y: number;
      heat: number;
      phase: number;
    }

    let dots: DotCell[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let spacing = 7;
    let rafId = 0;

    const buildGrid = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = width < 640 ? 5 : width < 1024 ? 6.5 : 7.5;

      // Offscreen mask to sample crisp letterform dots for "THEORIONGD"
      const off = document.createElement('canvas');
      off.width = Math.max(1, Math.floor(width));
      off.height = Math.max(1, Math.floor(height));
      const octx = off.getContext('2d');
      if (!octx) return;

      const text = 'THEORIONGD';
      let fontSize = Math.floor(width * 0.142);
      octx.font = `700 ${fontSize}px "Josefin Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
      const measured = octx.measureText(text).width;
      const targetWidth = width * 0.94;
      if (measured > 0) {
        fontSize = Math.min(height * 0.96, Math.floor((fontSize * targetWidth) / measured));
      }

      octx.clearRect(0, 0, off.width, off.height);
      octx.fillStyle = '#171918';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.font = `700 ${fontSize}px "Josefin Sans", -apple-system, BlinkMacSystemFont, sans-serif`;
      octx.fillText(text, off.width / 2, off.height * 0.54);

      const img = octx.getImageData(0, 0, off.width, off.height).data;
      const nextDots: DotCell[] = [];

      for (let y = spacing * 0.5; y < off.height; y += spacing) {
        const py = Math.floor(y);
        for (let x = spacing * 0.5; x < off.width; x += spacing) {
          const px = Math.floor(x);
          const alpha = img[(py * off.width + px) * 4 + 3];
          if (alpha > 90) {
            nextDots.push({
              x,
              y,
              heat: prefersReduced ? 0.35 : 0,
              phase: (px * 0.015 + py * 0.02) % (Math.PI * 2),
            });
          }
        }
      }

      dots = nextDots;
    };

    const drawDots = (timeMs: number) => {
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, width, height);

      const ptr = pointerRef.current;
      const haloRadius = width < 640 ? 115 : 195;
      const baseR = spacing * 0.25;

      // Gentle ambient sweep when pointer is not hovering so the dot-matrix stays alive
      const sweepX = (Math.sin(t * 0.42) * 0.42 + 0.5) * width;

      for (let i = 0; i < dots.length; i++) {
        const dot = dots[i];
        let targetHeat = 0;

        if (ptr.active) {
          const d = Math.hypot(dot.x - ptr.x, dot.y - ptr.y);
          if (d < haloRadius) {
            const norm = 1 - d / haloRadius;
            targetHeat = Math.pow(norm, 1.45);
          }
        } else if (!prefersReduced) {
          const sweepDist = Math.abs(dot.x - sweepX);
          if (sweepDist < haloRadius * 0.9) {
            targetHeat = Math.pow(1 - sweepDist / (haloRadius * 0.9), 2) * 0.45;
          }
        }

        if (prefersReduced) {
          dot.heat = 0.28;
        } else {
          const rate = targetHeat > dot.heat ? 0.24 : 0.055;
          dot.heat = lerp(dot.heat, targetHeat, rate);
        }

        const shimmer = prefersReduced ? 0 : Math.sin(t * 2.1 + dot.phase) * 0.03;
        const h = Math.min(1, Math.max(0, dot.heat + shimmer));

        const r = baseR + h * (spacing * 0.16);

        if (h > 0.65) {
          ctx.fillStyle = `rgba(23, 25, 24, ${(0.55 + h * 0.4).toFixed(2)})`;
        } else if (h > 0.22) {
          ctx.fillStyle = `rgba(184, 115, 51, ${(0.28 + h * 0.55).toFixed(2)})`;
        } else {
          ctx.fillStyle = `rgba(23, 25, 24, ${(0.09 + h * 0.18).toFixed(2)})`;
        }

        ctx.beginPath();
        ctx.arc(dot.x, dot.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    buildGrid();
    drawDots(0);
    const ro = new ResizeObserver(() => {
      buildGrid();
      if (prefersReduced || !isVisible) drawDots(0);
    });
    ro.observe(canvas);

    if (prefersReduced) {
      return () => ro.disconnect();
    }

    let isVisible = false;
    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible) return;
      drawDots(now);
      if (isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !rafId) {
          rafId = requestAnimationFrame(tick);
        } else if (!isVisible && rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  const handleWordmarkPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const canvas = wordmarkCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    pointerRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    };
  };

  const handleWordmarkPointerLeave = () => {
    pointerRef.current.active = false;
  };

  const scrollToEnquiry = () => {
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('enquiry-name') as HTMLInputElement | null;
        nameInput?.focus({ preventScroll: true });
      }, 450);
    } else {
      navigate('/#enquiry');
    }
  };

  return (
    <>
      <footer ref={footerRef} className="umbra-footer" aria-label="Site footer">
        {/* Directory & Brand Band */}
        <div className="container umbra-directory-band">
          <div className="umbra-brand-log-col">
            <div className="umbra-cta-block">
              <h2 className="umbra-headline">
                Ship what matters
                <br />
                with <span className="umbra-amber">TheOrionGD.</span>
              </h2>
              <AnimatedParagraph
                text="Tell me what keeps your engineering roadmap up at night. I'll show you which systems I'd automate, what architecture I'd harden first, and what would be live by morning."
                variant="scroll-reveal-paragraph"
                className="umbra-lead"
                emphasisRules={[{ phrase: 'live by morning.', kind: 'underline' }]}
              />
            </div>
          </div>

          <div className="umbra-links-grid">
            <div className="umbra-link-col">
              <div className="umbra-col-title">SYSTEMS</div>
              <AppLink to="/projects/walmerklx" className="umbra-link">
                <ScrambleHoverText text="Walmerklx" />
              </AppLink>
              <AppLink to="/projects/scholragx" className="umbra-link">
                <ScrambleHoverText text="Scholragx" />
              </AppLink>
              <AppLink to="/projects/facivestx" className="umbra-link">
                <ScrambleHoverText text="Facivestx" />
              </AppLink>
              <AppLink to="/projects/echovexel" className="umbra-link">
                <ScrambleHoverText text="Echovexel" />
              </AppLink>
            </div>

            <div className="umbra-link-col">
              <div className="umbra-col-title">PROFILES</div>
              <a
                href="https://github.com/TheOrionGD"
                target="_blank"
                rel="noreferrer"
                className="umbra-link"
              >
                <ScrambleHoverText text="GitHub" />
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/theoriongd"
                target="_blank"
                rel="noreferrer"
                className="umbra-link"
              >
                <ScrambleHoverText text="LinkedIn" />
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a
                href="https://leetcode.com/u/oriongd/"
                target="_blank"
                rel="noreferrer"
                className="umbra-link"
              >
                <ScrambleHoverText text="LeetCode" />
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <a
                href="https://www.kaggle.com/godfreytr"
                target="_blank"
                rel="noreferrer"
                className="umbra-link"
              >
                <ScrambleHoverText text="Kaggle" />
                <ExternalLink size={11} aria-hidden="true" />
              </a>
            </div>

            <div className="umbra-link-col">
              <div className="umbra-col-title">PORTFOLIO</div>
              <AppLink to="/#journey" className="umbra-link">
                Journey
              </AppLink>
              <AppLink to="/projects" className="umbra-link">
                All 46 Projects
              </AppLink>
              <AppLink to="/certificates" className="umbra-link">
                40 Certificates
              </AppLink>
              <AppLink to="/freelance" className="umbra-link">
                Freelance Portal
              </AppLink>
              <AppLink to="/#internships" className="umbra-link">
                Internships
              </AppLink>
            </div>

            <div className="umbra-link-col">
              <div className="umbra-col-title">CONNECT</div>
              <AppLink to="/#enquiry" className="umbra-link">
                Studio Enquiry
              </AppLink>
              <AppLink to="/#hackathons" className="umbra-link">
                Hackathons
              </AppLink>
              <a
                href="https://play.google.com/store/apps/details?id=com.connify"
                target="_blank"
                rel="noreferrer"
                className="umbra-link"
              >
                <span>Google Play</span>
                <ExternalLink size={11} aria-hidden="true" />
              </a>
              <AppLink to="/#enquiry" className="umbra-link">
                Contact
              </AppLink>
            </div>
          </div>
        </div>

        {/* Giant Dot-Matrix Wordmark That Ignites Under Cursor */}
        <div
          className="umbra-wordmark-stage"
          onPointerMove={handleWordmarkPointerMove}
          onPointerLeave={handleWordmarkPointerLeave}
          aria-label="THEORIONGD interactive dot-matrix wordmark"
        >
          <canvas ref={wordmarkCanvasRef} className="umbra-wordmark-canvas" />
        </div>
      </footer>
    </>
  );
}
