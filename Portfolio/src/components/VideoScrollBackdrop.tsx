import { useEffect, useMemo, useRef, useState } from 'react';
import { BRAND_ASSETS } from '../data/portfolioData';
import { prefersReducedMotion } from '../config/textMotionPresets';

/**
 * Scroll-reactive multi-slot background video stage for all sections AFTER the Hero.
 * Desktop (> 768px): 5 sequential jsDelivr videos (VITE_VID_DESKTOP_1..5.mp4)
 * Mobile  (<= 768px): 4 sequential jsDelivr videos (VITE_VID_MOBILE_1..4.mp4)
 *
 * The backdrop stays completely invisible while the Hero section fills the viewport
 * and fades in smoothly once the user scrolls into #journey through the footer.
 */
export function VideoScrollBackdrop() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 768 : false
  );
  const [reduced, setReduced] = useState(() => prefersReducedMotion());
  const [activeSlot, setActiveSlot] = useState(0);
  const [postHeroOpacity, setPostHeroOpacity] = useState(0);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const rafRef = useRef(0);

  const sources = useMemo(
    () => (isMobile ? BRAND_ASSETS.mobileVideos : BRAND_ASSETS.desktopVideos),
    [isMobile]
  );

  // Track viewport switch (desktop 5-slot vs mobile 4-slot) and reduced-motion preference
  useEffect(() => {
    const mqMobile = window.matchMedia('(max-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncMobile = () => setIsMobile(mqMobile.matches);
    const syncReduced = () => setReduced(mqReduced.matches);

    syncMobile();
    syncReduced();

    mqMobile.addEventListener('change', syncMobile);
    mqReduced.addEventListener('change', syncReduced);
    return () => {
      mqMobile.removeEventListener('change', syncMobile);
      mqReduced.removeEventListener('change', syncReduced);
    };
  }, []);

  // Clamp slot index if viewport switches between 5 desktop and 4 mobile clips
  useEffect(() => {
    setActiveSlot((prev) => Math.min(prev, Math.max(0, sources.length - 1)));
  }, [sources.length]);

  // Map scroll position strictly after Hero (#hero) across available video slots
  useEffect(() => {
    if (reduced) {
      setPostHeroOpacity(0);
      return;
    }

    const update = () => {
      rafRef.current = 0;
      const heroEl = document.getElementById('hero');
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const docMax = Math.max(1, document.documentElement.scrollHeight - vh);

      // Start revealing strictly as the hero nears exit (keeping hero 100% clean)
      const heroHeight = heroEl ? heroEl.offsetHeight : vh;
      const revealStart = Math.max(0, heroHeight - vh * 0.65);
      const revealSpan = Math.max(240, vh * 0.55);
      const vis = Math.min(1, Math.max(0, (scrollY - revealStart) / revealSpan));

      setPostHeroOpacity((prev) => (Math.abs(prev - vis) > 0.015 ? vis : prev));

      if (vis <= 0.02) return;

      // Distribute all desktop (5) / mobile (4) videos evenly across the post-hero scroll range
      const postHeroStart = Math.max(0, heroHeight - vh * 0.35);
      const postHeroRange = Math.max(1, docMax - postHeroStart);
      const progress = Math.min(0.9999, Math.max(0, (scrollY - postHeroStart) / postHeroRange));
      const nextSlot = Math.min(
        sources.length - 1,
        Math.floor(progress * sources.length)
      );

      setActiveSlot((prev) => (prev !== nextSlot ? nextSlot : prev));
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sources.length, reduced]);

  // Play only active video (pause others cleanly to preserve GPU & bandwidth)
  useEffect(() => {
    if (reduced) {
      videoRefs.current.forEach((v) => v?.pause());
      return;
    }

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      const shouldPlay = postHeroOpacity > 0.04 && idx === activeSlot;
      if (shouldPlay) {
        const playPromise = vid.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            // Autoplay blocked silently; graceful light canvas veil remains visible
          });
        }
      } else {
        vid.pause();
      }
    });
  }, [activeSlot, postHeroOpacity, reduced, sources]);

  if (reduced) {
    return (
      <div className="video-scroll-backdrop" aria-hidden="true">
        <div className="video-backdrop-veil" />
      </div>
    );
  }

  return (
    <div
      className="video-scroll-backdrop"
      style={{ opacity: postHeroOpacity.toFixed(3) }}
      aria-hidden="true"
    >
      <div ref={stageRef} className="video-scroll-stage">
        {sources.map((src, idx) => {
          const isCurrent = idx === activeSlot;
          const isAdjacent = Math.abs(idx - activeSlot) <= 1;
          return (
            <video
              key={src}
              ref={(el) => {
                videoRefs.current[idx] = el;
              }}
              src={src}
              className={`hero-ambient-video video-slot-layer${isCurrent ? ' is-active' : ''}`}
              muted
              loop
              playsInline
              crossOrigin="anonymous"
              preload={isCurrent ? 'auto' : isAdjacent ? 'metadata' : 'none'}
            />
          );
        })}
      </div>
      <div className="video-backdrop-veil" />
    </div>
  );
}
