import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ALL_46_PROJECTS,
  ArchiveFilterCategory,
  getProjectLifecycleMeta,
  ProjectRecord,
} from '../data/portfolioData';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import { SafeImage } from '../components/MotionAtoms';
import { AnimatedHeading, AnimatedParagraph, TextEmphasis } from '../components/motion/MotionPrimitives';
import { AppLink } from '../utils/router';
import { UmbraFooter } from '../components/UmbraFooter';

ensureGsapPlugins();

const PROJECT_CATEGORIES: ('All' | ArchiveFilterCategory)[] = [
  'All',
  'Applied AI & RAG',
  'Security & Systems',
  'Full-Stack & SaaS',
  'Mobile, AR & Games',
  'Desktop, CLI & Tooling',
];

const ASPECT_VARIANTS = ['aspect-3-4', 'aspect-4-5', 'aspect-5-7'] as const;

interface ColumnMotionSpec {
  topOffsetPx: number;
  fromY: number;
  toY: number;
  fromX: number;
  toX: number;
  fromRotate: number;
  toRotate: number;
}

const DESKTOP_COLUMN_SPECS: ColumnMotionSpec[] = [
  { topOffsetPx: 0, fromY: 20, toY: -54, fromX: -4, toX: 4, fromRotate: -0.35, toRotate: 0.25 },
  { topOffsetPx: 72, fromY: -28, toY: 48, fromX: 4, toX: -4, fromRotate: 0.3, toRotate: -0.25 },
  { topOffsetPx: 26, fromY: 14, toY: -36, fromX: 0, toX: 0, fromRotate: 0, toRotate: 0 },
  { topOffsetPx: 96, fromY: -34, toY: 54, fromX: -4, toX: 4, fromRotate: -0.28, toRotate: 0.3 },
  { topOffsetPx: 44, fromY: 24, toY: -44, fromX: 4, toX: -4, fromRotate: 0.25, toRotate: -0.2 },
];

function getColumnCount(width: number): number {
  if (width >= 1200) return 4;
  if (width >= 860) return 3;
  if (width >= 560) return 2;
  return 1;
}

export function ProjectsPage() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | ArchiveFilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [columnCount, setColumnCount] = useState<number>(() =>
    typeof window === 'undefined' ? 5 : getColumnCount(window.innerWidth)
  );

  const pageRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onResize = () => {
      const next = getColumnCount(window.innerWidth);
      setColumnCount((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_46_PROJECTS.filter((project) => {
      const matchesCategory = categoryFilter === 'All' || project.category === categoryFilter;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.domain.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.programmingLanguage.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchQuery]);

  // Distribute filtered projects into vertical columns cleanly without empty trailing orphan columns
  const columns = useMemo(() => {
    const effectiveCols = Math.max(1, Math.min(columnCount, Math.max(1, filteredProjects.length)));
    const buckets: { project: ProjectRecord; globalIndex: number; aspectClass: string; indentClass: string }[][] =
      Array.from({ length: effectiveCols }, () => []);

    filteredProjects.forEach((project, idx) => {
      const colIdx = idx % effectiveCols;
      const rowIdx = Math.floor(idx / effectiveCols);
      const aspectClass = ASPECT_VARIANTS[(colIdx + rowIdx * 2) % ASPECT_VARIANTS.length];
      const indentClass =
        (colIdx + rowIdx) % 3 === 1
          ? 'is-inset-right'
          : (colIdx + rowIdx) % 3 === 2
          ? 'is-inset-left'
          : 'is-full';
      buckets[colIdx].push({
        project,
        globalIndex: idx,
        aspectClass,
        indentClass,
      });
    });

    return buckets;
  }, [filteredProjects, columnCount]);

  // GSAP + ScrollTrigger Staggered Column Parallax (pure GPU translate3d, zero scroll React state)
  useLayoutEffect(() => {
    const galleryEl = galleryRef.current;
    if (!galleryEl) return;
    ensureGsapPlugins();

    if (prefersReducedMotion()) {
      return;
    }

    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      const colEls = gsap.utils.toArray<HTMLElement>('.stagger-parallax-col', galleryEl);

      colEls.forEach((colEl, colIdx) => {
        const spec = DESKTOP_COLUMN_SPECS[colIdx % DESKTOP_COLUMN_SPECS.length];
        const yFrom = isMobile ? (colIdx % 2 === 0 ? 10 : -10) : spec.fromY;
        const yTo = isMobile ? (colIdx % 2 === 0 ? -16 : 16) : spec.toY;
        const xFrom = isMobile ? 0 : spec.fromX;
        const xTo = isMobile ? 0 : spec.toX;
        const rFrom = isMobile ? 0 : spec.fromRotate;
        const rTo = isMobile ? 0 : spec.toRotate;

        gsap.fromTo(
          colEl,
          {
            y: yFrom,
            x: xFrom,
            rotate: rFrom,
          },
          {
            y: yTo,
            x: xTo,
            rotate: rTo,
            ease: 'none',
            scrollTrigger: {
              trigger: galleryEl,
              start: 'top bottom',
              end: 'bottom top',
              scrub: isMobile ? 0.45 : 0.75,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      const cards = gsap.utils.toArray<HTMLElement>('.poster-gallery-card', galleryEl);
      if (cards.length) {
        gsap.fromTo(
          cards.slice(0, 15),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.03,
            ease: 'power3.out',
            clearProps: 'opacity',
          }
        );
      }
    }, galleryEl);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 80);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [columns]);

  return (
    <>
      <main ref={pageRef} className="posters-page-surface">
        {/* Editorial Intro Band */}
        <section className="posters-intro-section">
          <div className="container">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <AppLink to="/" className="breadcrumb-link">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Portfolio</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Projects</span>
            </nav>

            <div className="posters-intro-grid">
              <div>
                <span className="editorial-kicker on-paper">
                  Complete Engineering Index ·{' '}
                  <strong className="tabular-nums">{ALL_46_PROJECTS.length}</strong> Documented Systems
                </span>
                <AnimatedHeading
                  text="Projects"
                  as="h1"
                  variant="perspective-text-3d"
                  trigger="mount"
                  className="posters-page-title"
                />
              </div>

              <div className="posters-intro-copy">
                <AnimatedParagraph
                  text="Every working system engineered across Applied AI, Zero-Trust security, Full-Stack SaaS, Mobile AR, and Developer Tooling—presented as an editorial poster collection."
                  variant="scroll-reveal-paragraph"
                  trigger="mount"
                  className="posters-page-desc"
                  emphasisRules={[
                    { phrase: 'Applied AI', kind: 'bold' },
                    { phrase: 'Zero-Trust security', kind: 'underline' },
                  ]}
                />
                <div className="posters-count-line tabular-nums">
                  <span>
                    <TextEmphasis
                      text={`Showing ${filteredProjects.length} of ${ALL_46_PROJECTS.length} published builds`}
                      rules={[{ phrase: `${filteredProjects.length}`, kind: 'bold' }]}
                    />
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Select any poster to inspect full architecture & stack</span>
                </div>
              </div>
            </div>

            {/* Category Filters & Search Controls */}
            <div className="posters-controls-bar">
              <div className="posters-tabs" role="tablist" aria-label="Filter projects by category">
                {PROJECT_CATEGORIES.map((cat) => {
                  const isActive = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`posters-tab-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => setCategoryFilter(cat)}
                    >
                      {cat === 'All' ? `All (${ALL_46_PROJECTS.length})` : cat}
                    </button>
                  );
                })}
              </div>

              <div className="posters-search-box">
                <Search size={15} aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by title, domain, stack, or language..."
                  aria-label="Search all 46 projects"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="posters-search-clear"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery('')}
                  >
                    <X size={14} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Staggered Parallax Editorial Poster Gallery */}
        <section className="posters-gallery-section" aria-label="Project poster gallery">
          <div className="posters-gallery-container">
            {filteredProjects.length === 0 ? (
              <div className="posters-empty-state">
                <p>No matching projects found for "{searchQuery}".</p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    setCategoryFilter('All');
                    setSearchQuery('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                ref={galleryRef}
                className="stagger-parallax-grid"
                style={{ '--gallery-cols': columns.length } as React.CSSProperties}
              >
                {columns.map((colItems, colIdx) => {
                  const spec = DESKTOP_COLUMN_SPECS[colIdx % DESKTOP_COLUMN_SPECS.length];
                  const colOffset = columnCount >= 3 ? spec.topOffsetPx : colIdx % 2 === 1 ? 36 : 0;

                  return (
                    <div
                      key={`col-${columns.length}-${colIdx}`}
                      className="stagger-parallax-col"
                      style={{ '--col-offset': `${colOffset}px` } as React.CSSProperties}
                    >
                      {colItems.map(({ project, globalIndex, aspectClass, indentClass }) => {
                        const lifecycle = getProjectLifecycleMeta(project);
                        return (
                          <AppLink
                            key={project.id}
                            to={`/projects/${project.slug}`}
                            className={`poster-gallery-card ${indentClass}`}
                            aria-label={`${project.name} — ${project.category} (${project.year})`}
                          >
                            <div className={`poster-media-frame ${aspectClass}`}>
                              <SafeImage
                                src={project.bannerUrl}
                                alt={`${project.name} GitHub preview banner`}
                                loading={globalIndex < 10 ? 'eager' : 'lazy'}
                                className="poster-media-img"
                                fallbackTitle={project.name}
                                fallbackSubtitle={project.domain}
                              />
                              <div className="poster-hover-scrim">
                                <div className="poster-hover-top">
                                  <span className="poster-hover-index tabular-nums">
                                    #{String(globalIndex + 1).padStart(2, '0')}
                                  </span>
                                  <span className="poster-hover-status">{lifecycle.status}</span>
                                </div>
                                <div className="poster-hover-bottom">
                                  <div className="poster-hover-title-row">
                                    <span className="poster-hover-title">{project.name}</span>
                                    <ArrowUpRight size={17} aria-hidden="true" />
                                  </div>
                                  <p className="poster-hover-desc">{lifecycle.oneLineSummary}</p>
                                </div>
                              </div>
                            </div>

                            <div className="poster-caption-strip">
                              <div className="poster-caption-head">
                                <h2 className="poster-caption-title">{project.name}</h2>
                                <span className="poster-caption-year tabular-nums">{project.year}</span>
                              </div>
                              <div className="poster-caption-sub">
                                <span>{project.category}</span>
                                <span aria-hidden="true">·</span>
                                <span>{project.platform}</span>
                              </div>
                            </div>
                          </AppLink>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <UmbraFooter />
    </>
  );
}
