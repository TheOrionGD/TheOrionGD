import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Layers,
  Lock,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { BRAND_ASSETS, FREELANCE_DOMAINS } from '../data/portfolioData';
import { CODING_PLATFORMS } from '../data/codingProfilesData';
import { MagneticButton, SafeImage } from '../components/MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  ScrambleHoverText,
  SharedAxisSwap,
  TextEmphasis,
} from '../components/motion/MotionPrimitives';
import { AppLink, useAppRouter } from '../utils/router';
import { UmbraFooter } from '../components/UmbraFooter';

const DELIVERY_STEPS = [
  {
    index: '01',
    title: 'Requirement Scoping & Architecture Spec',
    desc: 'Clarify business outcomes, data models, security constraints, milestones, and handoff criteria before writing code.',
  },
  {
    index: '02',
    title: 'Interactive Prototype & Schema Design',
    desc: 'Rapidly validate user flows, responsive UI systems, and API/database schemas for early alignment.',
  },
  {
    index: '03',
    title: 'Full-Stack / AI Implementation + QA',
    desc: 'Build clean, typed production services, LLM workflows, or Android builds with thorough edge-case verification.',
  },
  {
    index: '04',
    title: 'Production Rollout & Maintainable Handoff',
    desc: 'Deploy to staging/production with clean docs, environment configuration, and maintainable ownership transfer.',
  },
] as const;

const FREELANCE_METRICS = [
  { value: '15+', label: 'Delivered Client Builds' },
  { value: `${FREELANCE_DOMAINS.length}`, label: 'Engineering Domains' },
  { value: '100%', label: 'NDA Compliant' },
  { value: '4-Phase', label: 'Delivery Lifecycle' },
] as const;

export function FreelancePage() {
  const { navigate } = useAppRouter();
  const [expandedDomainId, setExpandedDomainId] = useState<string>(FREELANCE_DOMAINS[0].id);
  const [activeDomainFilter, setActiveDomainFilter] = useState<string>('all');

  const portalProfiles = useMemo(
    () => CODING_PLATFORMS.filter((p) => ['github', 'linkedin', 'hackerrank'].includes(p.id)),
    []
  );

  const visibleDomains = useMemo(() => {
    if (activeDomainFilter === 'all') return FREELANCE_DOMAINS;
    return FREELANCE_DOMAINS.filter((d) => d.id === activeDomainFilter);
  }, [activeDomainFilter]);

  return (
    <>
      <main className="posters-page-surface freelance-page-surface">
        {/* Editorial Intro Band matching Projects & Certificates pages */}
        <section className="posters-intro-section">
          <div className="container">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <AppLink to="/" className="breadcrumb-link">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Portfolio</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Freelance</span>
            </nav>

            <div className="posters-intro-grid">
              <div>
                <span className="editorial-kicker on-paper">
                  Freelancer Portal ·{' '}
                  <strong className="tabular-nums">15+</strong> Confidential Builds · NDA Safe
                </span>
                <AnimatedHeading
                  text="Freelance"
                  as="h1"
                  variant="perspective-text-3d"
                  trigger="mount"
                  className="posters-page-title"
                />
              </div>

              <div className="posters-intro-copy">
                <AnimatedParagraph
                  text="End-to-end client engineering across full-stack web platforms, AI/LLM-integrated workflows, responsive UI/UX redesigns, and native Android applications—delivered under strict client confidentiality."
                  variant="scroll-reveal-paragraph"
                  trigger="mount"
                  className="posters-page-desc"
                  emphasisRules={[
                    { phrase: 'full-stack web platforms', kind: 'bold' },
                    { phrase: 'AI/LLM-integrated workflows', kind: 'underline' },
                    { phrase: 'Android applications', kind: 'italic' },
                  ]}
                />
                <div className="posters-count-line">
                  <span>
                    <TextEmphasis
                      text="Zero public client disclosure · Architecture-first delivery"
                      rules={[{ phrase: 'Zero public client disclosure', kind: 'bold' }]}
                    />
                  </span>
                </div>
              </div>
            </div>

            {/* Frosted-glass NDA policy banner */}
            <div className="freelance-nda-box freelance-page-nda">
              <ShieldCheck size={18} aria-hidden="true" />
              <span>
                <strong>Strict Confidentiality Policy:</strong> No client names, proprietary product
                names, internal source code, or private client URLs are disclosed publicly. Only
                verified architectural patterns and engineering deliverables are summarized below.
              </span>
            </div>
          </div>
        </section>

        {/* Banner & Key Delivery Metrics */}
        <section className="freelance-page-section">
          <div className="container">
            <div className="freelance-page-hero-card">
              <SafeImage
                src={BRAND_ASSETS.bannerUrl}
                fallbackSrc="/src/assets/images/freelance_portal_banner_1797264331104.jpg"
                alt="TheOrionGD Freelancing Engineering Banner"
                className="freelance-page-hero-img"
                fallbackTitle="TheOrionGD Studio"
              />
              <div className="freelance-page-hero-scrim" />
              <div className="freelance-page-hero-content">
                <div className="freelance-page-hero-copy">
                  <span className="editorial-kicker on-dark">
                    <Lock size={12} aria-hidden="true" />
                    <span>Confidential Client Delivery</span>
                  </span>
                  <h2 className="freelance-page-hero-heading">
                    Production Systems Shipped End-to-End
                  </h2>
                  <p className="freelance-page-hero-sub">
                    From early scoping and interactive prototypes to resilient cloud deployment and
                    maintainable handoff documentation.
                  </p>
                </div>

                <div className="freelance-page-stats-grid" aria-label="Freelance delivery metrics">
                  {FREELANCE_METRICS.map((m) => (
                    <div key={m.label} className="freelance-page-stat-card">
                      <span className="freelance-page-stat-val tabular-nums">{m.value}</span>
                      <span className="freelance-page-stat-lbl">{m.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Engineering Domains & Filter Tabs */}
        <section className="freelance-page-section">
          <div className="container">
            <div className="freelance-page-section-head">
              <div>
                <span className="editorial-kicker on-paper">
                  <Layers size={12} aria-hidden="true" />
                  <span>Core Capabilities · {FREELANCE_DOMAINS.length} Domains</span>
                </span>
                <h2 className="section-title">What I Architect & Ship</h2>
              </div>
              <p className="section-sub">
                Select any capability to inspect its architecture pattern and typical deliverables.
              </p>
            </div>

            <div className="posters-controls-bar freelance-page-controls">
              <div className="posters-tabs" role="tablist" aria-label="Filter freelance capabilities">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeDomainFilter === 'all'}
                  className={`posters-tab-btn${activeDomainFilter === 'all' ? ' is-active' : ''}`}
                  onClick={() => setActiveDomainFilter('all')}
                >
                  All ({FREELANCE_DOMAINS.length})
                </button>
                {FREELANCE_DOMAINS.map((domain) => {
                  const isActive = activeDomainFilter === domain.id;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`posters-tab-btn${isActive ? ' is-active' : ''}`}
                      onClick={() => {
                        setActiveDomainFilter(domain.id);
                        setExpandedDomainId(domain.id);
                      }}
                    >
                      {domain.title}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="portal-domains-grid freelance-page-domains-grid">
              {visibleDomains.map((domain) => {
                const isOpen = activeDomainFilter !== 'all' || expandedDomainId === domain.id;
                return (
                  <div key={domain.id} className="portal-domain-card freelance-page-domain-card">
                    <button
                      type="button"
                      className="portal-domain-trigger"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setExpandedDomainId(isOpen && activeDomainFilter === 'all' ? '' : domain.id)
                      }
                    >
                      <div>
                        <div className="portal-domain-title">{domain.title}</div>
                        <div className="portal-domain-stack">{domain.architecturePattern}</div>
                      </div>
                      {isOpen ? (
                        <ChevronUp size={18} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={18} aria-hidden="true" />
                      )}
                    </button>
                    {isOpen && (
                      <SharedAxisSwap stateKey={domain.id} axis="y" className="portal-domain-expand">
                        <p>{domain.summary}</p>
                        <ul className="clean-bullet-list">
                          {domain.deliverables.map((del) => (
                            <li key={del}>{del}</li>
                          ))}
                        </ul>
                      </SharedAxisSwap>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4-Phase Delivery Lifecycle */}
        <section className="freelance-page-section">
          <div className="container">
            <div className="freelance-page-section-head">
              <div>
                <span className="editorial-kicker on-paper">
                  <Terminal size={12} aria-hidden="true" />
                  <span>Execution Process</span>
                </span>
                <h2 className="section-title">Delivery Lifecycle</h2>
              </div>
              <p className="section-sub">
                Structured engineering workflow keeping client engagements predictable, transparent,
                and maintainable.
              </p>
            </div>

            <div className="freelance-lifecycle-grid">
              {DELIVERY_STEPS.map((step) => (
                <article key={step.index} className="freelance-lifecycle-card">
                  <span className="freelance-lifecycle-index tabular-nums">{step.index}</span>
                  <h3 className="freelance-lifecycle-title">{step.title}</h3>
                  <p className="freelance-lifecycle-desc">{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Credibility & Verified Profiles */}
        <section className="freelance-page-section freelance-page-bottom-section">
          <div className="container">
            <div className="freelance-page-section-head">
              <div>
                <span className="editorial-kicker on-paper">Technical Credibility</span>
                <h2 className="section-title">Verified Engineering Profiles</h2>
              </div>
              <MagneticButton className="btn btn-primary" onClick={() => navigate('/#enquiry')}>
                <span>Start a Confidential Enquiry</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </MagneticButton>
            </div>

            <div className="portal-profiles-grid">
              {portalProfiles.map((prof) => (
                <a
                  key={prof.id}
                  href={prof.url}
                  target="_blank"
                  rel="noreferrer"
                  className="portal-profile-card"
                >
                  <div className="portal-prof-top">
                    <strong>{prof.name}</strong>
                    <ExternalLink size={14} aria-hidden="true" />
                  </div>
                  <div className="portal-prof-handle">
                    <ScrambleHoverText text={prof.handle} />
                  </div>
                  <div className="portal-prof-metric tabular-nums">
                    {prof.primaryMetricValue} · {prof.primaryMetricLabel}
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <UmbraFooter />
    </>
  );
}
