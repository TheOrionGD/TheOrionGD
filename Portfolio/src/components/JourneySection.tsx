import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, FileText, Layers, X } from 'lucide-react';
import {
  ExplorationPath,
  JOURNEY_ACTS,
  JOURNEY_CHAPTERS,
  JourneyChapter,
} from '../data/journeyData';
import { MagneticButton, SafeImage } from './MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  SharedAxisSwap,
  TextEmphasis,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { useHorizontalScrollTrack } from '../hooks/useHorizontalScrollTrack';

const EXPLORATION_PATHS: ('All' | ExplorationPath)[] = [
  'All',
  'Engineering',
  'Discovery',
  'Leadership',
  'Creativity',
  'Professional Growth',
];

const PATH_LENGTH = 1000;

const RIBBON_ITEMS = [
  'Innovate',
  'Build',
  'Impact',
  'Applied AI',
  'Full-Stack Systems',
  'Zero-Trust Security',
  'Android & Edge',
  '21 Chronicle Chapters',
];

export function JourneySection() {
  const [entered, setEntered] = useState(false);
  const [selectedPath, setSelectedPath] = useState<'All' | ExplorationPath>('All');
  const [activeActId, setActiveActId] = useState<number>(1);
  const [activeChapter, setActiveChapter] = useState<JourneyChapter | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressPathRef = useRef<SVGPathElement | null>(null);
  const activeActRef = useRef<number>(1);

  const filteredChapters = useMemo(() => {
    if (selectedPath === 'All') return JOURNEY_CHAPTERS;
    return JOURNEY_CHAPTERS.filter((ch) => ch.paths.includes(selectedPath));
  }, [selectedPath]);

  useGsapMotion(sectionRef, ({ gsap, reduced }) => {
    if (reduced) return;

    gsap.fromTo(
      '.journey-intro-copy .editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: '.journey-intro',
          start: 'top 86%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      '.journey-acts-panel .act-step-btn',
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: { each: 0.06, from: 'edges' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.journey-acts-panel',
          start: 'top 88%',
          once: true,
        },
      }
    );
  }, []);

  useGsapMotion(
    trackRef,
    ({ gsap, reduced }) => {
      if (reduced || !trackRef.current) return;
      const cards = trackRef.current.querySelectorAll('.journey-card');
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: trackRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    },
    [selectedPath]
  );

  const handleTrackProgress = (p: number) => {
    const ratio = 0.08 + p * 0.92;
    if (progressPathRef.current) {
      progressPathRef.current.style.strokeDashoffset = String(PATH_LENGTH * (1 - ratio));
    }
    const approxAct = Math.min(5, Math.max(1, Math.ceil(Math.max(0.01, p) * 5)));
    if (approxAct !== activeActRef.current) {
      activeActRef.current = approxAct;
      setActiveActId(approxAct);
    }
  };

  const {
    isPinned,
    scrollToX: scrollTrackToOffset,
    scrollByStep: scrollTrackByStep,
    scrollToStageStart,
  } = useHorizontalScrollTrack({
    pinStageRef,
    viewportRef,
    trackRef,
    onProgress: handleTrackProgress,
    refreshPriority: 2,
    deps: [selectedPath, filteredChapters.length],
  });

  const jumpToAct = (actId: number) => {
    activeActRef.current = actId;
    setActiveActId(actId);
    setEntered(true);
    const first = filteredChapters.find((c) => c.actId === actId) || filteredChapters[0];
    if (!first || !trackRef.current) return;
    const card = trackRef.current.querySelector(`[data-chapter-id="${first.id}"]`) as HTMLElement | null;
    if (card) {
      scrollTrackToOffset(card.offsetLeft);
    }
  };

  const openChapterByOffset = (delta: number) => {
    if (!activeChapter) return;
    const idx = JOURNEY_CHAPTERS.findIndex((c) => c.id === activeChapter.id);
    const next = JOURNEY_CHAPTERS[idx + delta];
    if (next) setActiveChapter(next);
  };

  useEffect(() => {
    if (!activeChapter) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveChapter(null);
      if (e.key === 'ArrowRight') openChapterByOffset(1);
      if (e.key === 'ArrowLeft') openChapterByOffset(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <section ref={sectionRef} id="journey" className="journey-section">
      {/* Sculpted Dual-Layer Ribbon UI Separator */}
      <div className="hero-journey-ribbon-divider" aria-hidden="true">
        <div className="ribbon-band ribbon-band-back" />
        <div className="ribbon-band ribbon-band-front">
          <div className="ribbon-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="ribbon-marquee-group">
                {RIBBON_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="ribbon-marquee-item">
                    <span>{item}</span>
                    <span className="ribbon-diamond" aria-hidden="true" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        {/* Opening Intro + 5 Narrative Acts Stepper */}
        <div className="journey-intro">
          <div className="journey-intro-copy">
            <span className="editorial-kicker">Chronicle · 5 Acts · 21 Chapters</span>
            <AnimatedHeading
              text="The World After the Bell"
              as="h2"
              variant="perspective-text-3d"
              trigger="scroll"
              className="section-title"
            />
            <AnimatedParagraph
              text="The beginning after the end of school life. A chronological record from the gates of KRCT in August 2023 to multi-agent AI systems, published Android releases, and industry engineering."
              variant="soft-blur-in"
              className="section-sub"
              emphasisRules={[
                { phrase: 'The beginning after the end of school life.', kind: 'italic' },
                { phrase: 'KRCT', kind: 'bold' },
                { phrase: 'multi-agent AI systems', kind: 'highlight' },
              ]}
            />
            <div className="journey-cta-row">
              <MagneticButton
                className="btn btn-primary"
                onClick={() => {
                  setEntered(true);
                  setActiveChapter(JOURNEY_CHAPTERS[0]);
                }}
              >
                <span className="tm-shimmer-sweep" style={{ color: 'inherit', WebkitTextFillColor: 'currentColor' }}>
                  Enter the Unknown
                </span>
                <ArrowRight size={17} aria-hidden="true" />
              </MagneticButton>
              <MagneticButton
                className="btn btn-ghost"
                onClick={() => {
                  setEntered(true);
                  scrollToStageStart();
                }}
              >
                <Compass size={17} aria-hidden="true" />
                <SharedAxisSwap stateKey={entered ? 'browse' : 'explore'} axis="y">
                  <span>{entered ? 'Browse All 21 Chapters' : 'Explore Timeline'}</span>
                </SharedAxisSwap>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Pinned Desktop / Native Touch Horizontal Scroll Stage (includes 5-Act strip so pinning starts immediately) */}
        <div
          ref={pinStageRef}
          className={`horizontal-scroll-stage${isPinned ? ' is-pinned-horizontal' : ''}`}
        >
          <div className="journey-acts-panel" aria-label="Five Narrative Acts">
            {JOURNEY_ACTS.map((act) => {
              const isActive = activeActId === act.id;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => jumpToAct(act.id)}
                  className={`act-step-btn${isActive ? ' is-active' : ''}`}
                >
                  <div className="act-step-meta">
                    <span className="mono-label">{act.roman}</span>
                    <span className="mono-label">{act.year}</span>
                  </div>
                  <div className="act-step-title">{act.title}</div>
                  <div className="act-step-desc">{act.summary}</div>
                </button>
              );
            })}
          </div>

          {/* SVG Draw-on-Scroll Connector */}
          <div className="journey-svg-wrap" aria-hidden="true">
            <svg viewBox="0 0 1000 44" preserveAspectRatio="none" className="journey-svg-line">
              <path
                d="M 8 22 Q 160 6, 320 22 T 660 22 T 992 22"
                fill="none"
                stroke="var(--border)"
                strokeWidth="2"
              />
              <path
                ref={progressPathRef}
                d="M 8 22 Q 160 6, 320 22 T 660 22 T 992 22"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                strokeDasharray={PATH_LENGTH}
                strokeDashoffset={PATH_LENGTH * 0.92}
              />
            </svg>
          </div>

          {/* 5 Exploration Paths Filter + Left/Right Controls */}
          <div className="journey-toolbar">
            <div className="segmented-tabs" role="tablist" aria-label="Filter journey by exploration path">
              {EXPLORATION_PATHS.map((path) => (
                <button
                  key={path}
                  type="button"
                  role="tab"
                  aria-selected={selectedPath === path}
                  className={`seg-tab${selectedPath === path ? ' is-active' : ''}`}
                  onClick={() => {
                    setSelectedPath(path);
                    scrollTrackToOffset(0);
                  }}
                >
                  {path === 'All' ? 'All 21 Chapters' : path}
                </button>
              ))}
            </div>

            <div className="journey-scroll-controls">
              <button
                type="button"
                className="icon-btn"
                aria-label="Scroll chapters left"
                onClick={() => scrollTrackByStep(-360)}
              >
                <ArrowLeft size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                aria-label="Scroll chapters right"
                onClick={() => scrollTrackByStep(360)}
              >
                <ArrowRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Horizontal Track Viewport */}
          <div
            ref={viewportRef}
            className={`horizontal-track-viewport${isPinned ? ' is-pinned-horizontal' : ''}`}
          >
            <div ref={trackRef} className="journey-track" aria-label="Horizontal milestone chapters">
              {filteredChapters.map((ch) => (
                <article
                  key={ch.id}
                  data-chapter-id={ch.id}
                  className="journey-card"
                >
                  <div className="journey-card-media">
                    <SafeImage
                      src={ch.image}
                      alt={`${ch.title} — ${ch.actTitle}`}
                      className="journey-card-img"
                      fallbackTitle={`Chapter ${ch.code}`}
                      fallbackSubtitle={ch.title}
                    />
                    <div className="journey-card-scrim" />
                    <span className="journey-card-num tabular-nums">{ch.code}</span>
                  </div>
                  <div className="journey-card-body">
                    <div className="journey-card-meta">
                      <span>{ch.actTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ch.year}</span>
                    </div>
                    <h3 className="journey-card-title">{ch.title}</h3>
                    <p className="journey-card-sub">{ch.subtitle}</p>
                    <div className="journey-card-paths">
                      {ch.paths.join(' · ')}
                    </div>
                    <button
                      type="button"
                      className="journey-open-btn"
                      onClick={() => setActiveChapter(ch)}
                    >
                      <span>Read Chapter {ch.code}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}

              {/* Open Horizon Final Card */}
              <article className="journey-card journey-horizon-card">
                <div className="journey-horizon-inner">
                  <span className="editorial-kicker">Act V · Open Horizon</span>
                  <h3 className="journey-horizon-title">
                    <TextEmphasis
                      text="Some journeys have a destination. Others create their own direction."
                      rules={[
                        { phrase: 'Some journeys have a destination.', kind: 'italic' },
                        { phrase: 'create their own direction.', kind: 'bold' },
                      ]}
                    />
                  </h3>
                  <AnimatedHeading
                    text="The next chapter is unwritten."
                    as="span"
                    variant="perspective-text-3d"
                    trigger="scroll"
                    className="journey-horizon-sub"
                    emphasisRules={[{ phrase: 'unwritten.', kind: 'underline' }]}
                  />
                  <MagneticButton
                    href="#enquiry"
                    className="btn btn-primary btn-sm"
                  >
                    <span>Start a Conversation</span>
                  </MagneticButton>
                </div>
              </article>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter Documentary Reader Modal */}
      {activeChapter && (
        <div
          className="archive-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-modal-title"
          onClick={() => setActiveChapter(null)}
        >
          <div className="archive-modal chapter-modal" onClick={(e) => e.stopPropagation()}>
            <div className="archive-modal-header">
              <div className="archive-modal-meta">
                <span>Chapter {activeChapter.code} of 21</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.actTitle}</span>
                <span aria-hidden="true">·</span>
                <span>{activeChapter.year}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close chapter reader"
                onClick={() => setActiveChapter(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <SharedAxisSwap stateKey={activeChapter.id} axis="x">
              <div className="chapter-modal-grid">
                <div className="chapter-modal-visual">
                  <SafeImage
                    src={activeChapter.image}
                    alt={activeChapter.title}
                    className="chapter-modal-img"
                    fallbackTitle={activeChapter.title}
                  />
                  <div className="chapter-evidence-box">
                    <div className="chapter-evidence-head">
                      <FileText size={16} aria-hidden="true" />
                      <span>Documentary Evidence · {activeChapter.evidenceType}</span>
                    </div>
                    <p className="chapter-evidence-title">{activeChapter.evidenceTitle}</p>
                  </div>
                </div>

                <div className="chapter-modal-content">
                  <AnimatedHeading
                    key={`ch-title-${activeChapter.id}`}
                    text={activeChapter.title}
                    as="h3"
                    variant="mask-reveal-up"
                    trigger="mount"
                    className="chapter-modal-title"
                  />
                  <p id="chapter-modal-title" className="sr-only">
                    {activeChapter.title}
                  </p>
                  <AnimatedParagraph
                    key={`ch-sub-${activeChapter.id}`}
                    text={activeChapter.subtitle}
                    variant="soft-blur-in"
                    trigger="mount"
                    delay={0.08}
                    className="chapter-modal-subtitle"
                  />
                  <AnimatedParagraph
                    key={`ch-nar-${activeChapter.id}`}
                    text={activeChapter.narrative}
                    variant="scroll-reveal-paragraph"
                    trigger="mount"
                    delay={0.14}
                    className="chapter-modal-narrative"
                  />

                  <div className="chapter-block">
                    <div className="chapter-block-label">
                      <Layers size={15} aria-hidden="true" />
                      <span>Associated Projects & Experiences</span>
                    </div>
                    <ul className="clean-bullet-list">
                      {activeChapter.associatedWork.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="chapter-reflection-box">
                    <span className="chapter-reflection-label">Personal Reflection</span>
                    <AnimatedParagraph
                      key={`ch-ref-${activeChapter.id}`}
                      text={activeChapter.reflection}
                      variant="soft-blur-in"
                      trigger="mount"
                      delay={0.18}
                      emphasisRules={[{ phrase: activeChapter.reflection, kind: 'italic' }]}
                    />
                  </div>

                  <div className="chapter-paths-line">
                    Exploration Paths: {activeChapter.paths.join(' · ')}
                  </div>
                </div>
              </div>
            </SharedAxisSwap>

            <div className="chapter-modal-footer">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={activeChapter.id === 1}
                onClick={() => openChapterByOffset(-1)}
              >
                <ArrowLeft size={16} aria-hidden="true" />
                <span>Previous Chapter</span>
              </button>
              <span className="mono-label tabular-nums">
                {activeChapter.code} / 21
              </span>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={activeChapter.id === JOURNEY_CHAPTERS.length}
                onClick={() => openChapterByOffset(1)}
              >
                <span>Next Chapter</span>
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
