import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/portfolioData';

interface ProjectsShowcaseSliderProps {
  onInspectProject: (slug: string) => void;
}

const SLIDE_GRADIENTS = [
  'linear-gradient(135deg, #0b1210 0%, #14261f 55%, #0a1412 100%)',
  'linear-gradient(135deg, #0e1018 0%, #1a2138 55%, #0c101a 100%)',
  'linear-gradient(135deg, #16110d 0%, #2b1e16 55%, #120d0a 100%)',
  'linear-gradient(135deg, #0d1514 0%, #152b29 55%, #0a1211 100%)',
  'linear-gradient(135deg, #141018 0%, #261a32 55%, #100c14 100%)',
  'linear-gradient(135deg, #12140e 0%, #222918 55%, #0e100b 100%)',
  'linear-gradient(135deg, #0e1418 0%, #172733 55%, #0a1014 100%)',
];

const DUR = 940;
const EASE = 'cubic-bezier(0.77, 0, 0.175, 1)';

export function ProjectsShowcaseSlider({ onInspectProject }: ProjectsShowcaseSliderProps) {
  const [current, setCurrent] = useState(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [slide0Loaded, setSlide0Loaded] = useState(false);
  const [textFading, setTextFading] = useState(false);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });

  const stageRef = useRef<HTMLDivElement | null>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const photoRefs = useRef<(HTMLDivElement | null)[]>([]);
  const busyRef = useRef(false);
  const currentRef = useRef(0);
  const autoTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const total = FEATURED_PROJECTS.length;
  const activeProject = FEATURED_PROJECTS[current];

  const go = useCallback(
    (to: number) => {
      const next = ((to % total) + total) % total;
      if (busyRef.current || next === currentRef.current) return;

      const outIdx = currentRef.current;
      const inSlide = slideRefs.current[next];
      const outSlide = slideRefs.current[outIdx];
      const inPhoto = photoRefs.current[next];
      const outPhoto = photoRefs.current[outIdx];

      if (!inSlide || !outSlide || !inPhoto || !outPhoto) {
        currentRef.current = next;
        setCurrent(next);
        return;
      }

      busyRef.current = true;
      const dir =
        (next > outIdx && !(outIdx === 0 && next === total - 1)) ||
        (outIdx === total - 1 && next === 0)
          ? 1
          : -1;

      // Stage incoming slide at ±100% and its 115%-wide photo at ∓18%
      inSlide.style.transition = 'none';
      inPhoto.style.transition = 'none';
      inSlide.style.transform = `translate3d(${dir * 100}%, 0, 0)`;
      inPhoto.style.transform = `translate3d(${-dir * 18}%, 0, 0)`;
      inSlide.style.zIndex = '4';
      outSlide.style.zIndex = '3';
      inSlide.classList.add('is-active');

      // Force reflow
      inSlide.getBoundingClientRect();

      // Animate both to 0 while shifting outgoing slide and photo to ∓100% and ±18%
      inSlide.style.transition = `transform ${DUR}ms ${EASE}`;
      inPhoto.style.transition = `transform ${DUR}ms ${EASE}`;
      outSlide.style.transition = `transform ${DUR}ms ${EASE}`;
      outPhoto.style.transition = `transform ${DUR}ms ${EASE}`;

      inSlide.style.transform = 'translate3d(0, 0, 0)';
      inPhoto.style.transform = 'translate3d(0, 0, 0)';
      outSlide.style.transform = `translate3d(${-dir * 100}%, 0, 0)`;
      outPhoto.style.transform = `translate3d(${dir * 18}%, 0, 0)`;

      // Crossfade glass & ambient text in place
      setTextFading(true);
      window.setTimeout(() => {
        currentRef.current = next;
        setCurrent(next);
        setTextFading(false);
      }, 260);

      window.setTimeout(() => {
        outSlide.classList.remove('is-active');
        outSlide.style.zIndex = '';
        inSlide.style.zIndex = '';
        busyRef.current = false;
      }, DUR);
    },
    [total]
  );

  const startAuto = useCallback(() => {
    if (autoTimerRef.current) window.clearInterval(autoTimerRef.current);
    autoTimerRef.current = window.setInterval(() => {
      go(currentRef.current + 1);
    }, 6500);
  }, [go]);

  useEffect(() => {
    startAuto();
    return () => {
      if (autoTimerRef.current) window.clearInterval(autoTimerRef.current);
    };
  }, [startAuto]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        go(currentRef.current - 1);
        startAuto();
      } else if (e.key === 'ArrowRight') {
        go(currentRef.current + 1);
        startAuto();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, startAuto]);

  const handleImageDone = (idx: number) => {
    if (idx === 0) setSlide0Loaded(true);
    setLoadedCount((c) => Math.min(total, c + 1));
  };

  const progressPct = Math.round((loadedCount / total) * 100);
  const allLoaded = loadedCount >= total;

  return (
    <div
      ref={stageRef}
      className="projects-showcase-stage"
      onMouseMove={(e) => {
        const rect = stageRef.current?.getBoundingClientRect();
        if (!rect) return;
        setCursorPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          visible: true,
        });
      }}
      onMouseLeave={() => setCursorPos((p) => ({ ...p, visible: false }))}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartXRef.current;
        touchStartXRef.current = null;
        if (Math.abs(dx) > 50) {
          go(currentRef.current + (dx < 0 ? 1 : -1));
          startAuto();
        }
      }}
    >
      {/* Top Preload Tracker Bar (#lb) */}
      <div
        id="lb"
        className={`showcase-lb${allLoaded ? ' showcase-lb--done' : ''}`}
        style={{ width: `${progressPct}%` }}
        aria-hidden="true"
      />

      {/* Layer 0: Backdrop Gradient */}
      <div
        className="showcase-backdrop"
        style={{ background: SLIDE_GRADIENTS[current % SLIDE_GRADIENTS.length] }}
        aria-hidden="true"
      />

      {/* Layer 2: Ambient Metadata (visible behind unloaded slides / between slides) */}
      <div className={`showcase-ambient${textFading ? ' is-fading' : ''}`} aria-hidden="true">
        <span className="showcase-ambient__index tabular-nums">
          0{current + 1} / 0{total}
        </span>
        <span className="showcase-ambient__domain">{activeProject.domain}</span>
      </div>

      {/* Layer 3: Horizontally Sliding Photos with Ghost Typography (#sl) */}
      <div id="sl" className="showcase-slider">
        {FEATURED_PROJECTS.map((project, idx) => (
          <div
            key={project.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className={`slider__slide${idx === 0 ? ' is-active' : ''}`}
            style={{
              transform: idx === 0 ? 'translate3d(0, 0, 0)' : 'translate3d(100%, 0, 0)',
            }}
          >
            <div
              ref={(el) => {
                photoRefs.current[idx] = el;
              }}
              className="slider__photo"
            >
              <img
                src={project.bannerUrl}
                alt={`${project.name} project preview`}
                className="slider__photo-img"
                onLoad={(e) => {
                  e.currentTarget.classList.add('is-loaded');
                  handleImageDone(idx);
                }}
                onError={(e) => {
                  e.currentTarget.classList.add('is-loaded');
                  handleImageDone(idx);
                }}
              />
            </div>
            <div className="slider__ghost" aria-hidden="true">
              {project.name}
            </div>
          </div>
        ))}
      </div>

      {/* Edge Navigation Zones (#navL / #navR) */}
      <div
        id="navL"
        className="slider-nav slider-nav--left"
        onClick={() => {
          go(currentRef.current - 1);
          startAuto();
        }}
      />
      <div
        id="navR"
        className="slider-nav slider-nav--right"
        onClick={() => {
          go(currentRef.current + 1);
          startAuto();
        }}
      />

      {/* Layer 20: Persistent Curved Frosted-Glass Bottom Panel (#glassOuter) */}
      <div
        id="glassOuter"
        className={`glass-panel${slide0Loaded ? ' glass-panel--visible' : ''}`}
      >
        <div className="glass-panel__blur" aria-hidden="true" />
        <div className="glass-panel__tint" aria-hidden="true" />
        <div className={`glass-panel__content${textFading ? ' is-fading' : ''}`}>
          <div className="glass-panel__meta">
            <span className="glass-panel__kicker">
              0{current + 1} · {activeProject.domain}
            </span>
            <h3 className="glass-panel__city">{activeProject.name}</h3>
            <p className="glass-panel__desc">{activeProject.description}</p>
            <div className="glass-panel__tags">
              {(activeProject.techStack ?? []).slice(0, 4).map((tag, i) => (
                <span
                  key={tag}
                  className={`glass-panel__tag${i === 0 ? ' glass-panel__tag--hi' : ''}`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-panel__actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onInspectProject(activeProject.slug)}
            >
              <span>Inspect System</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </button>

            <div className="showcase-dots">
              {FEATURED_PROJECTS.map((project, idx) => (
                <div
                  key={project.id}
                  className={`dots__dot${idx === current ? ' is-active' : ''}`}
                  onClick={() => {
                    go(idx);
                    startAuto();
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Custom Cursor (#cur) */}
      <div
        id="cur"
        className={`showcase-cur${cursorPos.visible ? ' is-visible' : ''}`}
        style={{ transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0)` }}
        aria-hidden="true"
      />
    </div>
  );
}
