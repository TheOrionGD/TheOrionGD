import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Compass, Layers, Trophy, X } from 'lucide-react';
import { HACKATHONS, HackathonItem } from '../data/portfolioData';
import { MagneticButton, SafeImage } from './MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  SharedAxisSwap,
  TextEmphasis,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { StudioEnquirySection } from './StudioEnquirySection';
import { UmbraFooter } from './UmbraFooter';

type ArenaFilter = 'All' | 'National & Cohort' | '24-Hr Sprints' | 'Honors & MVPs';

const ARENA_FILTERS: ArenaFilter[] = [
  'All',
  'National & Cohort',
  '24-Hr Sprints',
  'Honors & MVPs',
];

const PATH_LENGTH = 1000;

function getArenaCategory(hack: HackathonItem): Exclude<ArenaFilter, 'All'> {
  if (hack.id === 'nhai-7' || hack.id === 'ai-medtech') return 'National & Cohort';
  if (hack.id === 'oasys' || hack.id === 'jet-hackathon') return 'Honors & MVPs';
  return '24-Hr Sprints';
}

export function HackathonsAndContactSection() {
  const [selectedFilter, setSelectedFilter] = useState<ArenaFilter>('All');
  const [activeArenaIdx, setActiveArenaIdx] = useState<number>(0);
  const [activeHackathon, setActiveHackathon] = useState<HackathonItem | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);

  const filteredHackathons = useMemo(() => {
    if (selectedFilter === 'All') return HACKATHONS;
    return HACKATHONS.filter((h) => getArenaCategory(h) === selectedFilter);
  }, [selectedFilter]);

  useGsapMotion(sectionRef, ({ gsap, reduced }) => {
    if (reduced) return;

    gsap.fromTo(
      '.hackathons-section .journey-intro-copy .editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: {
          trigger: '.hackathons-section',
          start: 'top 86%',
          once: true,
        },
      }
    );

    gsap.fromTo(
      '.hackathon-arenas-panel .act-step-btn',
      { y: 16, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: { each: 0.055, from: 'edges' },
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.hackathon-arenas-panel',
          start: 'top 88%',
          once: true,
        },
      }
    );
  }, []);

  const jumpToArena = (idx: number, hackId: string) => {
    setActiveArenaIdx(idx);
    const locateAndScroll = () => {
      const card = document.querySelector(`[data-hackathon-id="${hackId}"]`) as HTMLElement | null;
      if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    if (selectedFilter !== 'All') {
      setSelectedFilter('All');
      window.setTimeout(locateAndScroll, 140);
    } else {
      locateAndScroll();
    }
  };

  const openArenaByOffset = (delta: number) => {
    if (!activeHackathon) return;
    const idx = HACKATHONS.findIndex((h) => h.id === activeHackathon.id);
    const next = HACKATHONS[idx + delta];
    if (next) setActiveHackathon(next);
  };

  useEffect(() => {
    if (!activeHackathon) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveHackathon(null);
      if (e.key === 'ArrowRight') openArenaByOffset(1);
      if (e.key === 'ArrowLeft') openArenaByOffset(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  return (
    <>
      {/* SECTION 11: Hackathons & Cohorts â€” Native Smooth Horizontal Journey */}
      <section ref={sectionRef} id="hackathons" className="hackathons-section">
        <div className="container">
          {/* Opening Intro + 7 Arenas Quick-Jump Stepper */}
          <div className="journey-intro">
            <div className="journey-intro-copy">
              <span className="editorial-kicker">Competitive Rapid Engineering Â· 7 Arenas</span>
              <AnimatedHeading
                text="Hackathons & Cohorts"
                as="h2"
                variant="kinetic-type-scroll"
                trigger="scroll"
                className="section-title"
              />
              <AnimatedParagraph
                text="A horizontal chronological sprint across national EdgeAI challenges, Ministry-backed MedTech cohorts, 24-hour engineering sprints, and best-participant honors from 2025 through 2026."
                variant="scroll-reveal-paragraph"
                className="section-sub"
                emphasisRules={[
                  { phrase: 'national EdgeAI challenges', kind: 'highlight' },
                  { phrase: 'Ministry-backed MedTech cohorts', kind: 'bold' },
                ]}
              />
              <div className="journey-cta-row">
                <MagneticButton
                  className="btn btn-primary"
                  onClick={() => setActiveHackathon(HACKATHONS[0])}
                >
                  <span>Inspect Arena 01</span>
                  <ArrowRight size={17} aria-hidden="true" />
                </MagneticButton>
                <MagneticButton
                  className="btn btn-ghost"
                  onClick={() =>
                    document
                      .querySelector('.hackathon-stack-list')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                >
                  <Compass size={17} aria-hidden="true" />
                  <span>Browse All 7 Arenas</span>
                </MagneticButton>
              </div>
            </div>

            {/* 7 Arenas Index Grid (Horizontal strip on mobile, multi-col on desktop) */}
            <div className="hackathon-arenas-panel" aria-label="Seven Hackathon Arenas">
              {HACKATHONS.map((hack, idx) => {
                const isActive = activeArenaIdx === idx;
                return (
                  <button
                    key={hack.id}
                    type="button"
                    onClick={() => jumpToArena(idx, hack.id)}
                    className={`act-step-btn${isActive ? ' is-active' : ''}`}
                  >
                    <div className="act-step-meta">
                      <span className="mono-label tabular-nums">{hack.index}</span>
                      <span className="mono-label">{hack.date}</span>
                    </div>
                    <div className="act-step-title">{hack.name}</div>
                    <div className="act-step-desc">{hack.projectBuilt}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Pinned Desktop / Native Touch Horizontal Scroll Stage */}
          <div className="journey-toolbar">
            <div className="segmented-tabs" role="tablist" aria-label="Filter hackathons by arena category">
              {ARENA_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={selectedFilter === filter}
                  className={`seg-tab${selectedFilter === filter ? ' is-active' : ''}`}
                  onClick={() => setSelectedFilter(filter)}
                >
                  {filter === 'All' ? 'All 7 Arenas' : filter}
                </button>
              ))}
            </div>
          </div>

          <div className="hackathon-stack-list" aria-label="Horizontal sticky stacking hackathon cards">
            {filteredHackathons.map((hack, idx) => (
              <article
                key={hack.id}
                data-hackathon-id={hack.id}
                className="hackathon-stack-card"
                style={{ left: `calc(${idx} * 18px)` }}
              >
                <div className="hackathon-stack-media">
                  <SafeImage
                    src={hack.image}
                    alt={hack.name}
                    className="hackathon-stack-img"
                    fallbackTitle={hack.name}
                  />
                  <span className="journey-card-num tabular-nums">{hack.index}</span>
                </div>
                <div className="hackathon-stack-body">
                  <div className="journey-card-meta">
                    <span>{hack.organizer}</span>
                    <span aria-hidden="true">·</span>
                    <span>{hack.date}</span>
                  </div>
                  <h3 className="hackathon-stack-title">{hack.name}</h3>
                  <p className="hackathon-stack-summary">{hack.summary}</p>
                  <div className="journey-card-paths">{hack.stack.slice(0, 4).join(' · ')}</div>
                  <button
                    type="button"
                    className="journey-open-btn"
                    onClick={() => setActiveHackathon(hack)}
                  >
                    <span>Inspect Arena {hack.index}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: Studio Enquiry â€” Dark Translucent Contact Section above Footer */}
      <StudioEnquirySection />

      {/* SECTION 13: Umbra Dark Halftone Eclipse & Dot-Matrix Footer */}
      <UmbraFooter />
    </>
  );
}
