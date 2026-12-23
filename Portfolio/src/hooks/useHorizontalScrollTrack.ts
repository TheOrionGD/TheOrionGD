import { RefObject, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapPlugins } from '../config/textMotionPresets';

ensureGsapPlugins();

interface UseHorizontalScrollTrackOptions {
  pinStageRef: RefObject<HTMLDivElement | null>;
  viewportRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLDivElement | null>;
  onProgress: (progress: number) => void;
  refreshPriority?: number;
  deps: readonly unknown[];
}

interface HorizontalScrollTrackApi {
  isPinned: boolean;
  scrollToX: (targetX: number) => void;
  scrollByStep: (deltaPx: number) => void;
  scrollToStageStart: () => void;
}

export function useHorizontalScrollTrack({
  pinStageRef,
  viewportRef,
  trackRef,
  onProgress,
  refreshPriority = 1,
  deps,
}: UseHorizontalScrollTrackOptions): HorizontalScrollTrackApi {
  const [isPinned, setIsPinned] = useState(false);
  const stRef = useRef<ScrollTrigger | null>(null);
  const onProgressRef = useRef(onProgress);
  onProgressRef.current = onProgress;

  // Keep native scroll position in sync for mobile / reduced-motion / short-track mode
  const syncNativeProgress = useCallback(() => {
    if (stRef.current) return;
    const viewport = viewportRef.current;
    if (!viewport) return;
    const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
    const p = maxScroll <= 0 ? 0 : Math.min(1, Math.max(0, viewport.scrollLeft / maxScroll));
    onProgressRef.current(p);
  }, [viewportRef]);

  useLayoutEffect(() => {
    const stage = pinStageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!stage || !viewport || !track) return;

    ensureGsapPlugins();

    const getMaxX = () => Math.max(0, track.scrollWidth - viewport.clientWidth);

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const initialMax = getMaxX();
      if (initialMax <= 8) {
        stRef.current = null;
        setIsPinned(false);
        gsap.set(track, { clearProps: 'transform' });
        onProgressRef.current(0);
        return;
      }

      // Reset native scrollLeft so transform owns horizontal offset cleanly
      viewport.scrollLeft = 0;

      const tween = gsap.to(track, {
        x: () => -getMaxX(),
        ease: 'none',
        scrollTrigger: {
          trigger: stage,
          start: 'center center',
          end: () => `+=${Math.max(1, Math.round(getMaxX()))}`,
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority,
          onUpdate: (self) => {
            onProgressRef.current(self.progress);
          },
          onRefresh: (self) => {
            onProgressRef.current(self.progress);
          },
        },
      });

      stRef.current = tween.scrollTrigger ?? null;
      setIsPinned(true);

      // Translate sideways trackpad wheel gestures into vertical scroll while hovering the stage
      const onWheel = (e: WheelEvent) => {
        if (!stRef.current) return;
        const absX = Math.abs(e.deltaX);
        const absY = Math.abs(e.deltaY);
        if (absX > absY && absX > 1) {
          e.preventDefault();
          window.scrollBy({ top: e.deltaX, behavior: 'auto' });
        }
      };

      stage.addEventListener('wheel', onWheel, { passive: false });

      return () => {
        stage.removeEventListener('wheel', onWheel);
        stRef.current = null;
        setIsPinned(false);
        tween.kill();
        gsap.set(track, { clearProps: 'transform' });
      };
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
      syncNativeProgress();
    }, 100);

    return () => {
      window.clearTimeout(refreshId);
      stRef.current = null;
      mm.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  // Mouse click-and-drag support (native scroll mode, plus scrubs window scroll when pinned)
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    let dragging = false;
    let moved = false;
    let startX = 0;
    let startScrollLeft = 0;
    let startWindowY = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('button, a, input, textarea, select')) return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startScrollLeft = viewport.scrollLeft;
      startWindowY = window.scrollY;
      viewport.classList.add('is-dragging');
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      if (!moved) return;

      const st = stRef.current;
      if (st) {
        const nextY = Math.min(st.end, Math.max(st.start, startWindowY - dx * 1.15));
        window.scrollTo({ top: nextY, behavior: 'auto' });
      } else {
        viewport.scrollLeft = startScrollLeft - dx;
      }
    };

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      viewport.classList.remove('is-dragging');
    };

    viewport.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('pointercancel', endDrag);

    return () => {
      viewport.classList.remove('is-dragging');
      viewport.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
    };
  }, [viewportRef]);

  // Recalculate trigger geometry on native horizontal scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    let raf = 0;
    const onScroll = () => {
      if (stRef.current || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        syncNativeProgress();
      });
    };
    viewport.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      viewport.removeEventListener('scroll', onScroll);
    };
  }, [viewportRef, syncNativeProgress]);

  const scrollToX = useCallback(
    (targetX: number) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
      const clampedX = Math.min(maxX, Math.max(0, targetX));

      const st = stRef.current;
      if (st && maxX > 0) {
        const ratio = clampedX / maxX;
        const targetY = st.start + ratio * (st.end - st.start);
        window.scrollTo({
          top: targetY,
          behavior: prefersReduced ? 'auto' : 'smooth',
        });
        return;
      }

      viewport.scrollTo({
        left: clampedX,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    },
    [viewportRef, trackRef]
  );

  const scrollByStep = useCallback(
    (deltaPx: number) => {
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!viewport || !track) return;

      const st = stRef.current;
      if (st) {
        const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);
        const currentX = st.progress * maxX;
        scrollToX(currentX + deltaPx);
        return;
      }

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      viewport.scrollBy({
        left: deltaPx,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    },
    [viewportRef, trackRef, scrollToX]
  );

  const scrollToStageStart = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = stRef.current;
    if (st) {
      window.scrollTo({
        top: st.start,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      return;
    }
    pinStageRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [pinStageRef]);

  return { isPinned, scrollToX, scrollByStep, scrollToStageStart };
}
