import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import {
  GALLERY_MEDIA,
} from '../data/portfolioData';
import { ProjectsShowcaseSlider } from './ProjectsShowcaseSlider';
import { MagneticButton, SafeImage } from './MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  ScrambleHoverText,
  SharedAxisSwap,
  TextEmphasis,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { useAppRouter } from '../utils/router';

interface TrailItem {
  id: number;
  x: number;
  y: number;
  src: string;
  fallbackSrc: string;
  caption: string;
  rot: number;
  active: boolean;
}

const POOL_SIZE = 10;

export function ProjectsAndGallerySection() {
  const { navigate } = useAppRouter();

  // Gallery Cursor Image Trail (fixed recycled DOM pool of 10 slots across curated jsDelivr media)
  const [trailPool, setTrailPool] = useState<TrailItem[]>(() =>
    Array.from({ length: POOL_SIZE }, (_, i) => ({
      id: i,
      x: 50,
      y: 50,
      src: GALLERY_MEDIA[i % GALLERY_MEDIA.length].src,
      fallbackSrc: GALLERY_MEDIA[i % GALLERY_MEDIA.length].fallbackSrc,
      caption: GALLERY_MEDIA[i % GALLERY_MEDIA.length].caption,
      rot: 0,
      active: false,
    }))
  );
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [trailPaused, setTrailPaused] = useState(false);
  const poolCursorRef = useRef(0);
  const mediaCursorRef = useRef(0);
  const lastSpawnRef = useRef({ x: -999, y: -999, time: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const projectsSectionRef = useRef<HTMLElement | null>(null);
  const gallerySectionRef = useRef<HTMLElement | null>(null);

  useGsapMotion(projectsSectionRef, ({ gsap, reduced }) => {
    if (reduced) return;

    gsap.fromTo(
      '.projects-section .editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: '.projects-section',
          start: 'top 86%',
          once: true,
        },
      }
    );
}, []);

  useGsapMotion(gallerySectionRef, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.gallery-section .editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: '.gallery-section',
          start: 'top 86%',
          once: true,
        },
      }
    );
  }, []);

  const handleGalleryMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (trailPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const host = stageRef.current;
    if (!host) return;
    const rect = host.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const now = performance.now();
    const dist = Math.hypot(x - lastSpawnRef.current.x, y - lastSpawnRef.current.y);
    if (dist < 64 && now - lastSpawnRef.current.time < 120) return;

    lastSpawnRef.current = { x, y, time: now };
    const slot = poolCursorRef.current % POOL_SIZE;
    poolCursorRef.current += 1;

    const mediaIdx = mediaCursorRef.current % GALLERY_MEDIA.length;
    mediaCursorRef.current += 1;
    setActiveGalleryIdx(mediaIdx);

    const media = GALLERY_MEDIA[mediaIdx];
    const xPct = Math.max(12, Math.min(88, (x / rect.width) * 100));
    const yPct = Math.max(18, Math.min(82, (y / rect.height) * 100));
    const rot = ((slot % 5) - 2) * 2.4;

    setTrailPool((prev) =>
      prev.map((item, idx) =>
        idx === slot
          ? {
              ...item,
              x: xPct,
              y: yPct,
              src: media.src,
              fallbackSrc: media.fallbackSrc,
              caption: media.caption,
              rot,
              active: true,
            }
          : item
      )
    );
  };

  return (
    <>
      {/* SECTION 5: Selected Projects â€” Existing 7-Card Hover-Expand Accordion -> /projects */}
      <section ref={projectsSectionRef} id="projects" className="projects-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="editorial-kicker">
                <TextEmphasis
                  text="Curated Product Lines Â· 7 Featured"
                  rules={[
                    { phrase: 'Curated Product Lines', kind: 'shimmer' },
                    { phrase: '7 Featured', kind: 'bold' },
                  ]}
                />
              </span>
              <AnimatedHeading
                text="Selected Projects"
                as="h2"
                variant="kinetic-type-scroll"
                trigger="scroll"
                className="section-title"
              />
            </div>

            <div className="section-header-actions">
              <AnimatedParagraph
                text="Hover or focus any panel to expand. Click any system to inspect its full build breakdown, or open the dedicated projects page."
                variant="scroll-reveal-paragraph"
                className="section-sub"
                emphasisRules={[{ phrase: 'dedicated projects page.', kind: 'underline' }]}
              />
              <MagneticButton
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/projects')}
              >
                <span>Explore Projects</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <ProjectsShowcaseSlider onInspectProject={(slug) => navigate(`/projects/${slug}`)} />
        </div>
      </section>

      {/* SECTION 6: Gallery â€” 16:9 Cinematic Inline Display with Cursor Image Trail */}
      <section ref={gallerySectionRef} id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="editorial-kicker">Academic & Campus Chronicle Â· 16 Curated Frames</span>
              <AnimatedHeading
                text="Journey in Frames"
                as="h2"
                variant="mask-reveal-up"
                trigger="scroll"
                className="section-title"
              />
            </div>
            <div className="gallery-controls-row">
              <button
                type="button"
                className="icon-btn"
                aria-label="Previous gallery frame"
                onClick={() =>
                  setActiveGalleryIdx((i) => (i - 1 + GALLERY_MEDIA.length) % GALLERY_MEDIA.length)
                }
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label={trailPaused ? 'Resume pointer trail' : 'Pause pointer trail'}
                onClick={() => setTrailPaused((p) => !p)}
              >
                {trailPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Next gallery frame"
                onClick={() => setActiveGalleryIdx((i) => (i + 1) % GALLERY_MEDIA.length)}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div
            ref={stageRef}
            className="gallery-cinematic-stage"
            onPointerMove={handleGalleryMove}
          >
            <div className="gallery-base-pair">
              <figure className="gallery-base-primary">
                <SafeImage
                  src={GALLERY_MEDIA[activeGalleryIdx].src}
                  fallbackSrc={GALLERY_MEDIA[activeGalleryIdx].fallbackSrc}
                  alt={GALLERY_MEDIA[activeGalleryIdx].caption}
                  className="gallery-base-img"
                  fallbackTitle={GALLERY_MEDIA[activeGalleryIdx].tag}
                />
              </figure>
              <figure className="gallery-base-secondary">
                <SafeImage
                  src={GALLERY_MEDIA[(activeGalleryIdx + 1) % GALLERY_MEDIA.length].src}
                  fallbackSrc={GALLERY_MEDIA[(activeGalleryIdx + 1) % GALLERY_MEDIA.length].fallbackSrc}
                  alt={GALLERY_MEDIA[(activeGalleryIdx + 1) % GALLERY_MEDIA.length].caption}
                  className="gallery-base-img"
                  fallbackTitle={GALLERY_MEDIA[(activeGalleryIdx + 1) % GALLERY_MEDIA.length].tag}
                />
              </figure>
            </div>

            <div className="gallery-trail-layer" aria-hidden="true">
              {trailPool.map((item) => (
                <div
                  key={item.id}
                  className={`trail-card${item.active ? ' is-active' : ''}`}
                  style={{
                    left: `${item.x}%`,
                    top: `${item.y}%`,
                    transform: `translate(-50%, -50%) rotate(${item.rot}deg)`,
                  }}
                >
                  <SafeImage
                    src={item.src}
                    fallbackSrc={item.fallbackSrc}
                    alt={item.caption}
                    className="trail-card-img"
                  />
                </div>
              ))}
            </div>

            <div className="gallery-stage-caption">
              <SharedAxisSwap stateKey={activeGalleryIdx} axis="y">
                <div className="gallery-caption-meta">
                  <ScrambleHoverText text={GALLERY_MEDIA[activeGalleryIdx].tag} />
                  <span aria-hidden="true">Â·</span>
                  <span className="tabular-nums">
                    {String(activeGalleryIdx + 1).padStart(2, '0')} / {String(GALLERY_MEDIA.length).padStart(2, '0')}
                  </span>
                </div>
                <p className="gallery-caption-text">{GALLERY_MEDIA[activeGalleryIdx].caption}</p>
              </SharedAxisSwap>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
