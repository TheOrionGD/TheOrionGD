import { useCallback, useEffect, useRef, useState } from 'react';
import heroAlpineDawnLedge from './assets/images/hero_alpine_dawn_ledge_1798026631464.jpg';
import { prefersReducedMotion } from './config/textMotionPresets';
import {
  ACADEMIC_HIGHLIGHTS,
  ALL_46_PROJECTS,
  TECH_STACK_CATEGORIES,
} from './data/portfolioData';
import { VALID_CERTIFICATES } from './data/certificatesData';
import {
  AnimatedHeading,
  AnimatedParagraph,
  DigitRollCounter,
  TextEmphasis,
} from './components/motion/MotionPrimitives';
import { useRefreshScrollTrigger } from './hooks/useTextMotion';
import { useSectionElasticTransition } from './hooks/useSectionElasticTransition';
import { DeveloperHero } from './components/hero/DeveloperHero';
import { JourneySection } from './components/JourneySection';
import { CodingProfilesSection } from './components/CodingProfilesSection';
import { ProjectsAndGallerySection } from './components/ProjectsAndGallerySection';
import { CredentialsAndLeadershipSection } from './components/CredentialsAndLeadershipSection';
import { HackathonsAndContactSection } from './components/HackathonsAndContactSection';
import { VideoScrollBackdrop } from './components/VideoScrollBackdrop';
import { SiteHeader } from './components/SiteHeader';
import { SplashScreen } from './components/SplashScreen';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { CertificatesPage } from './pages/CertificatesPage';
import { CertificateDetailPage } from './pages/CertificateDetailPage';
import { FreelancePage } from './pages/FreelancePage';
import { RouterProvider, useAppRouter } from './utils/router';

function HomePage({ heroRevealed }: { heroRevealed: boolean }) {
  const [activeStackCategory, setActiveStackCategory] = useState<string>('all');

  const stackSectionRef = useRef<HTMLElement | null>(null);
  const transmissionRef = useRef<HTMLDivElement | null>(null);
  const seamPathRef = useRef<SVGPathElement | null>(null);

  // Section-to-section elastic spring transmission strictly between #stack and #profiles
  useSectionElasticTransition({
    wrapperRef: transmissionRef,
    fromSectionId: 'stack',
    toSectionId: 'profiles',
    seamPathRef,
  });

  useRefreshScrollTrigger([activeStackCategory]);

  const visibleStackCategories =
    activeStackCategory === 'all'
      ? TECH_STACK_CATEGORIES
      : TECH_STACK_CATEGORIES.filter((c) => c.id === activeStackCategory);

  return (
    <>
      <VideoScrollBackdrop />

      <main>
        <div className="hero-journey-cover-stack">
          {/* SECTION 1: Cinematic Asymmetric Three-Column Developer Hero */}
          <DeveloperHero heroRevealed={heroRevealed} />

          {/* SECTION 2: Horizontal Journey — "THE WORLD AFTER THE BELL" */}
          <JourneySection />
        </div>

        {/* SECTION 3 <-> SECTION 4: Elastic Section-to-Section Transmission */}
        <div ref={transmissionRef} className="stack-profiles-transmission">
          {/* SECTION 3: Tech Stack / Skill Set */}
          <section ref={stackSectionRef} id="stack" className="stack-section has-elastic-transmission">
            <div className="container">
            <div className="section-header-row">
              <div>
                <span className="editorial-kicker">Role-Aligned Engineering Stack</span>
                <AnimatedHeading
                  text="Architecture & Technical Stack"
                  as="h2"
                  variant="perspective-text-3d"
                  trigger="scroll"
                  className="section-title"
                />
              </div>
              <div className="stack-header-meta">
                <AnimatedParagraph
                  text="Organized across systems programming, full-stack frameworks, applied AI pipelines, vector persistence, cloud security, and product design."
                  variant="scroll-reveal-paragraph"
                  className="section-sub"
                  emphasisRules={[
                    { phrase: 'applied AI pipelines', kind: 'highlight' },
                    { phrase: 'cloud security', kind: 'bold' },
                  ]}
                />
              </div>
            </div>

            <div className="stack-filter-row">
              <div className="segmented-tabs" role="tablist" aria-label="Filter tech stack category">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeStackCategory === 'all'}
                  className={`seg-tab${activeStackCategory === 'all' ? ' is-active' : ''}`}
                  onClick={() => setActiveStackCategory('all')}
                >
                  All 5 Roles
                </button>
                {TECH_STACK_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStackCategory === cat.id}
                    className={`seg-tab${activeStackCategory === cat.id ? ' is-active' : ''}`}
                    onClick={() => setActiveStackCategory(cat.id)}
                  >
                    {cat.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="stack-grid-layout">
              <div className="stack-cards-grid">
                {visibleStackCategories.map((cat, idx) => (
                  <article key={cat.id} className="stack-card">
                    <div className="stack-card-head">
                      <span className="mono-label tabular-nums">
                        0<DigitRollCounter target={idx + 1} duration={0.6} />
                      </span>
                      <span className="stack-role-align">{cat.roleAlignment}</span>
                    </div>
                    <AnimatedHeading
                      text={cat.title}
                      as="h3"
                      variant="line-by-line-slide"
                      trigger="scroll"
                      className="stack-card-title"
                    />
                    <div className="stack-items-flow">
                      {cat.items.map((tech) => (
                        <span key={tech} className="stack-token">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="academic-highlights-strip" aria-label="Academic and patent highlights">
              {ACADEMIC_HIGHLIGHTS.map((item) => (
                <div key={item.title} className="academic-highlight-card">
                  <div className="academic-highlight-title">
                    <TextEmphasis
                      text={item.title}
                      rules={[
                        { phrase: 'CGPA 7.29/10', kind: 'highlight' },
                        { phrase: 'Indian Patent Published', kind: 'bold' },
                        { phrase: 'Play Release', kind: 'bold' },
                      ]}
                    />
                  </div>
                  <p className="academic-highlight-desc">
                    <TextEmphasis
                      text={item.desc}
                      rules={[
                        { phrase: '202441033032 A', kind: 'underline' },
                        { phrase: 'Connify', kind: 'underline' },
                        { phrase: 'CSE23A Labs', kind: 'bold' },
                      ]}
                    />
                  </p>
                </div>
              ))}
            </div>
          </div>
          </section>

          {/* Elastic Bowed Seam Divider — bows down on scroll-down, up on scroll-up */}
          <div className="elastic-section-seam" aria-hidden="true">
            <svg viewBox="0 0 1000 80" preserveAspectRatio="none">
              <path ref={seamPathRef} d="M 0 40 Q 500 40 1000 40" className="elastic-seam-stroke" />
            </svg>
          </div>

          {/* SECTION 4: Coding Profile & DevStats */}
          <CodingProfilesSection />
        </div>

        {/* SECTION 5 & 6: Selected Projects Preview & 16:9 Gallery */}
        <ProjectsAndGallerySection />

        {/* SECTION 7, 8, 9, 10: Certifications Preview, Leadership, Freelancing Portal, Internships */}
        <CredentialsAndLeadershipSection />

        {/* SECTION 11, 12, 13: Hackathons, Studio Enquiry, Umbra Footer */}
        <HackathonsAndContactSection />
      </main>
    </>
  );
}

function AppShell() {
  const [showSplash, setShowSplash] = useState(() => !prefersReducedMotion());
  const [heroRevealed, setHeroRevealed] = useState(() => prefersReducedMotion());
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const { route } = useAppRouter();

  const handleSplashReveal = useCallback(() => {
    setHeroRevealed(true);
  }, []);

  const handleSplashComplete = useCallback(() => {
    setHeroRevealed(true);
    setShowSplash(false);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  useEffect(() => {
    if (route.kind === 'projects') {
      document.title = `Projects (${ALL_46_PROJECTS.length}) — Godfrey T R (@TheOrionGD)`;
    } else if (route.kind === 'project-detail') {
      const p = ALL_46_PROJECTS.find((item) => item.slug.toLowerCase() === route.slug.toLowerCase());
      document.title = p ? `${p.name} — Projects · Godfrey T R` : 'Project — Godfrey T R (@TheOrionGD)';
    } else if (route.kind === 'certificates') {
      document.title = `Certificates (${VALID_CERTIFICATES.length}) — Godfrey T R (@TheOrionGD)`;
    } else if (route.kind === 'certificate-detail') {
      const c = VALID_CERTIFICATES.find((item) => item.id.toLowerCase() === route.id.toLowerCase());
      document.title = c ? `${c.title} — Certificates · Godfrey T R` : 'Certificate — Godfrey T R (@TheOrionGD)';
    } else if (route.kind === 'freelance') {
      document.title = 'Freelance (15+ Builds) — Godfrey T R (@TheOrionGD)';
    } else {
      document.title = 'Godfrey T R (@TheOrionGD) — Engineering Portfolio';
    }
  }, [route]);

  useEffect(() => {
    let rafScroll = 0;
    const updateScrollBar = () => {
      rafScroll = 0;
      const bar = scrollBarRef.current;
      if (!bar) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (rafScroll) return;
      rafScroll = requestAnimationFrame(updateScrollBar);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollBar();

    return () => {
      if (rafScroll) cancelAnimationFrame(rafScroll);
      window.removeEventListener('scroll', onScroll);
    };
  }, [route.kind]);

  return (
    <>
      {showSplash && (
        <SplashScreen
          imageSrc={heroAlpineDawnLedge}
          onRevealStart={handleSplashReveal}
          onComplete={handleSplashComplete}
        />
      )}

      <div className="grain-overlay" aria-hidden="true" />
      <div ref={scrollBarRef} className="scroll-progress-bar" aria-hidden="true" />

      <SiteHeader />

      {route.kind === 'home' && <HomePage heroRevealed={heroRevealed || !showSplash} />}
      {route.kind === 'projects' && <ProjectsPage />}
      {route.kind === 'project-detail' && <ProjectDetailPage slug={route.slug} />}
      {route.kind === 'certificates' && <CertificatesPage />}
      {route.kind === 'certificate-detail' && <CertificateDetailPage certId={route.id} />}
      {route.kind === 'freelance' && <FreelancePage />}
    </>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <AppShell />
    </RouterProvider>
  );
}
