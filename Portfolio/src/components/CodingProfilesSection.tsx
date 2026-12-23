import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  ExternalLink,
  GitBranch,
  Layers,
  X,
} from 'lucide-react';
import {
  CODING_PLATFORMS,
  CodingPlatformProfile,
  fetchLiveGitHubSnapshot,
  GitHubLiveSnapshot,
  INITIAL_GITHUB_SNAPSHOT,
  PlatformId,
} from '../data/codingProfilesData';
import { MagneticButton } from './MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  DigitRollCounter,
  ScrambleHoverText,
  SharedAxisSwap,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';

function renderAnimatedMetric(value: string, trigger: 'mount' | 'scroll' = 'mount') {
  const match = value.trim().match(/^(\d+)([%+])?$/);
  if (match) {
    return (
      <DigitRollCounter
        target={Number(match[1])}
        suffix={match[2] ?? ''}
        duration={0.65}
        trigger={trigger}
      />
    );
  }
  return <span className="tabular-nums">{value}</span>;
}

export function CodingProfilesSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [gh, setGh] = useState<GitHubLiveSnapshot>(INITIAL_GITHUB_SNAPSHOT);
  const [expandedPlatform, setExpandedPlatform] = useState<PlatformId | null>(null);
  const wheelLockRef = useRef(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let active = true;
    fetchLiveGitHubSnapshot().then((snapshot) => {
      if (active) setGh(snapshot);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && expandedPlatform) setExpandedPlatform(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [expandedPlatform]);



  useGsapMotion(
    modalBodyRef,
    ({ gsap, reduced }) => {
      if (reduced || !expandedPlatform || !modalBodyRef.current) return;
      const rows = modalBodyRef.current.querySelectorAll('.gh-repo-row, .gh-lang-row, .platform-detail-list li');
      if (rows.length) {
        gsap.fromTo(
          rows,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.36,
            stagger: 0.03,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }
      const bars = modalBodyRef.current.querySelectorAll('.gh-lang-fill');
      if (bars.length) {
        gsap.fromTo(
          bars,
          { scaleX: 0, transformOrigin: 'left center' },
          {
            scaleX: 1,
            duration: 0.6,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }
    },
    [expandedPlatform]
  );

  // Right-pane wheel cycles 6 platforms sequentially while holding scroll until boundary;
  // Left-pane wheel passes through naturally to skip directly to the next section.
  const handleRightPaneWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const now = performance.now();
    const goingDown = e.deltaY > 18;
    const goingUp = e.deltaY < -18;

    if (goingDown && activeIdx < CODING_PLATFORMS.length - 1) {
      e.preventDefault();
      if (now - wheelLockRef.current > 240) {
        wheelLockRef.current = now;
        setActiveIdx((prev) => Math.min(CODING_PLATFORMS.length - 1, prev + 1));
      }
    } else if (goingUp && activeIdx > 0) {
      e.preventDefault();
      if (now - wheelLockRef.current > 240) {
        wheelLockRef.current = now;
        setActiveIdx((prev) => Math.max(0, prev - 1));
      }
    }
  };

  const activePlatform: CodingPlatformProfile = CODING_PLATFORMS[activeIdx];
  const modalPlatform = expandedPlatform
    ? CODING_PLATFORMS.find((p) => p.id === expandedPlatform) ?? null
    : null;

  const displayedPrimaryValue =
    activePlatform.id === 'github' ? String(gh.publicRepos) : activePlatform.primaryMetricValue;

  const displayedSecondary =
    activePlatform.id === 'github'
      ? [
          { label: 'Documented Projects', value: '46' },
          { label: 'Followers', value: String(gh.followers) },
          { label: 'Following', value: String(gh.following) },
        ]
      : activePlatform.secondaryMetrics;

  return (
    <section ref={sectionRef} id="profiles" className="profiles-section has-elastic-transmission">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="editorial-kicker">Verified Developer Ecosystem</span>
            <AnimatedHeading
              text="Coding Profiles & DevStats"
              as="h2"
              variant="kinetic-type-scroll"
              trigger="scroll"
              className="section-title"
            />
          </div>
          <AnimatedParagraph
            text="Scroll inside the right showcase pane to step sequentially through all six platforms, or scroll on the left index to continue straight to Projects."
            variant="scroll-reveal-paragraph"
            className="section-sub"
            emphasisRules={[
              { phrase: 'all six platforms', kind: 'highlight' },
              { phrase: 'Projects', kind: 'bold' },
            ]}
          />
        </div>

        <div className="profiles-split">
          {/* Left Pane: Platform Selector & Handle List (normal page scroll skips section) */}
          <div className="profiles-left-pane">
            <div className="profiles-index-list" role="tablist" aria-label="Developer platforms">
              {CODING_PLATFORMS.map((platform, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={platform.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`profile-index-btn${isActive ? ' is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <div className="profile-index-left">
                      <span className="mono-label tabular-nums">0{idx + 1}</span>
                      <div>
                        <div className="profile-index-name">{platform.name}</div>
                        <div className="profile-index-handle">
                          <ScrambleHoverText text={platform.handle} />
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="profiles-left-actions">
              <div className="profiles-step-controls">
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Previous platform"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                >
                  <ArrowUp size={16} aria-hidden="true" />
                </button>
                <SharedAxisSwap stateKey={activeIdx} axis="y">
                  <span className="mono-label tabular-nums">
                    {activeIdx + 1} / {CODING_PLATFORMS.length}
                  </span>
                </SharedAxisSwap>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Next platform"
                  disabled={activeIdx === CODING_PLATFORMS.length - 1}
                  onClick={() => setActiveIdx((i) => Math.min(CODING_PLATFORMS.length - 1, i + 1))}
                >
                  <ArrowDown size={16} aria-hidden="true" />
                </button>
              </div>
              <MagneticButton href="#projects" className="btn btn-ghost btn-sm">
                <span>Skip to Projects</span>
              </MagneticButton>
            </div>
          </div>

          {/* Right Pane: Live Replicated Platform Card */}
          <div
            className="profiles-right-pane"
            onWheel={handleRightPaneWheel}
            aria-live="polite"
          >
            <div
              className={`profile-live-card profile-live-card--${activePlatform.id}`}
              data-platform={activePlatform.id}
            >
              <SharedAxisSwap stateKey={activePlatform.id} axis="z">
                <div className="profile-card-top">
                  <div>
                    <span
                      className={`editorial-kicker${
                        activePlatform.id === 'github' && gh.isLive ? ' tm-shimmer-sweep' : ''
                      }`}
                    >
                      {activePlatform.id === 'github'
                        ? gh.isLive
                          ? 'GitHub REST API Â· Live Synced'
                          : 'GitHub Verified Profile'
                        : activePlatform.accentTag}
                    </span>
                    <AnimatedHeading
                      key={`pf-title-${activePlatform.id}`}
                      text={`${activePlatform.name} Â· ${activePlatform.handle}`}
                      as="h3"
                      variant="focus-blur-resolve"
                      trigger="mount"
                      className="profile-card-title"
                    />
                  </div>
                  <span className="profile-expand-link">
                    <span>Open Analytics</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </span>
                </div>

                {activePlatform.id === 'github' ? (
                  <a
                    href="https://githubcard.com/THEORIONGD/card?utm_source=github&utm_medium=readme"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="https://githubcard.com/THEORIONGD.svg"
                      alt="GitHubCard"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'linkedin' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/linkedin-profile-card.jpg"
                      alt="LinkedIn Profile Card â€” Godfrey T R"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'hackerrank' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/hackerrank-profile-card.png"
                      alt="HackerRank Profile Card â€” @OrionGD07"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'leetcode' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/leetcode-profile-card.png"
                      alt="LeetCode Profile Card â€” @OrionGD"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'googleplay' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/googleplay-profile-card.jpg"
                      alt="Google Play App Card â€” Connify"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'kaggle' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/kaggle-profile-card.jpg"
                      alt="Kaggle Profile Card â€” godfreytr"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : (
                  <>
                    <AnimatedParagraph
                      key={`pf-head-${activePlatform.id}`}
                      text={activePlatform.headline}
                      variant="fade-through"
                      trigger="mount"
                      delay={0.05}
                      className="profile-card-headline"
                    />
                    <AnimatedParagraph
                      key={`pf-sum-${activePlatform.id}`}
                      text={activePlatform.summary}
                      variant="short-slide-right"
                      trigger="mount"
                      delay={0.1}
                      className="profile-card-summary"
                    />

                    <div className="profile-metrics-grid">
                      <div className="profile-metric-cell is-primary">
                        <span className="profile-metric-val tabular-nums">
                          {renderAnimatedMetric(displayedPrimaryValue, 'mount')}
                        </span>
                        <span className="profile-metric-lbl">{activePlatform.primaryMetricLabel}</span>
                      </div>
                      {displayedSecondary.map((m) => (
                        <div key={m.label} className="profile-metric-cell">
                          <span className="profile-metric-val tabular-nums">
                            {renderAnimatedMetric(m.value, 'mount')}
                          </span>
                          <span className="profile-metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="clean-bullet-list profile-highlights">
                      {activePlatform.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}

                <div className="profile-card-footer">
                  <span className="mono-label">Click card for full platform analytics</span>
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-ext-link"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ScrambleHoverText text={`Visit ${activePlatform.name}`} />
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </SharedAxisSwap>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Full-Page Platform Analytics Modal */}
      {modalPlatform && (
        <div
          className="archive-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="platform-modal-title"
          onClick={() => setExpandedPlatform(null)}
        >
          <div className="archive-modal" onClick={(e) => e.stopPropagation()}>
            <div className="archive-modal-header">
              <div className="archive-modal-meta">
                <span>{modalPlatform.name}</span>
                <span aria-hidden="true">Â·</span>
                <span>{modalPlatform.handle}</span>
                <span aria-hidden="true">Â·</span>
                <span>{modalPlatform.accentTag}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close platform analytics"
                onClick={() => setExpandedPlatform(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div ref={modalBodyRef} className="platform-modal-body">
              <div className="platform-switcher-row">
                {CODING_PLATFORMS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`seg-tab${p.id === modalPlatform.id ? ' is-active' : ''}`}
                    onClick={() => setExpandedPlatform(p.id)}
                  >
                    {p.name}
                  </button>
                ))}
              </div>

              <SharedAxisSwap stateKey={modalPlatform.id} axis="x">
                <div className="platform-modal-hero">
                  <div>
                    <AnimatedHeading
                      key={`pm-head-${modalPlatform.id}`}
                      text={modalPlatform.headline}
                      as="h3"
                      variant="mask-reveal-up"
                      trigger="mount"
                      className="archive-modal-title"
                    />
                    <span id="platform-modal-title" className="sr-only">
                      {modalPlatform.headline}
                    </span>
                    <AnimatedParagraph
                      key={`pm-sum-${modalPlatform.id}`}
                      text={modalPlatform.summary}
                      variant="scroll-reveal-paragraph"
                      trigger="mount"
                      delay={0.08}
                      className="archive-modal-desc"
                    />
                  </div>
                  <MagneticButton
                    href={modalPlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <span>Open Live Profile</span>
                    <ExternalLink size={15} aria-hidden="true" />
                  </MagneticButton>
                </div>

                {modalPlatform.id === 'github' ? (
                  <div className="gh-analytics-grid">
                    <div className="gh-panel">
                      <div className="gh-panel-head">
                        <GitBranch size={16} aria-hidden="true" />
                        <span>Active Repositories ({gh.publicRepos} public Â· 46 documented builds)</span>
                      </div>
                      <div className="gh-repo-list">
                        {gh.topRepos.map((repo) => (
                          <a
                            key={repo.name}
                            href={repo.url}
                            target="_blank"
                            rel="noreferrer"
                            className="gh-repo-row"
                          >
                            <div>
                              <div className="gh-repo-name">{repo.name}</div>
                              <div className="gh-repo-desc">{repo.description}</div>
                            </div>
                            <div className="gh-repo-meta tabular-nums">
                              <span>{repo.language}</span>
                              <span aria-hidden="true">Â·</span>
                              <span>{repo.updatedAt}</span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>

                    <div className="gh-panel">
                      <div className="gh-panel-head">
                        <Layers size={16} aria-hidden="true" />
                        <span>Language Distribution & Recent Public Activity</span>
                      </div>
                      <div className="gh-lang-bars">
                        {gh.languages.map((lang) => (
                          <div key={lang.name} className="gh-lang-row">
                            <div className="gh-lang-label">
                              <span>{lang.name}</span>
                              <span className="tabular-nums">{lang.pct}%</span>
                            </div>
                            <div className="gh-lang-track">
                              <div className="gh-lang-fill" style={{ width: `${lang.pct}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="gh-events-wrap">
                        <div className="mono-label">Recent Public Events</div>
                        {gh.recentEvents.length > 0 ? (
                          <ul className="clean-bullet-list">
                            {gh.recentEvents.map((ev, i) => (
                              <li key={`${ev.repo}-${i}`} className="tabular-nums">
                                {ev.type} Â· {ev.repo} ({ev.createdAt})
                              </li>
                            ))}
                          </ul>
                        ) : activePlatform.id === 'hackerrank' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/hackerrank-profile-card.png"
                      alt="HackerRank Profile Card â€” @OrionGD07"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'leetcode' ? (
                  <a
                    href="https://leetcode.com/u/OrionGD/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="https://coderstatscard.vercel.app/api/card?platform=leetcode&username=OrionGD"
                      alt="OrionGD on LeetCode"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : (
                          <p className="muted-note">
                            Monorepo architecture active: Academic (10+), Kaggle (6+), and Internships (10+) maintained under @TheOrionGD.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ) : activePlatform.id === 'hackerrank' ? (
                  <a
                    href={activePlatform.url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="/assets/hackerrank-profile-card.png"
                      alt="HackerRank Profile Card â€” @OrionGD07"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : activePlatform.id === 'leetcode' ? (
                  <a
                    href="https://leetcode.com/u/OrionGD/"
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ display: 'block', width: '100%' }}
                  >
                    <img
                      src="https://coderstatscard.vercel.app/api/card?platform=leetcode&username=OrionGD"
                      alt="OrionGD on LeetCode"
                      style={{ width: '100%', height: 'auto', borderRadius: '10px', display: 'block' }}
                    />
                  </a>
                ) : (
                  <div className="platform-detail-card">
                    <div className="profile-metrics-grid">
                      <div className="profile-metric-cell is-primary">
                        <span className="profile-metric-val tabular-nums">
                          {renderAnimatedMetric(modalPlatform.primaryMetricValue, 'mount')}
                        </span>
                        <span className="profile-metric-lbl">{modalPlatform.primaryMetricLabel}</span>
                      </div>
                      {modalPlatform.secondaryMetrics.map((m) => (
                        <div key={m.label} className="profile-metric-cell">
                          <span className="profile-metric-val tabular-nums">
                            {renderAnimatedMetric(m.value, 'mount')}
                          </span>
                          <span className="profile-metric-lbl">{m.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="platform-detail-list">
                      <h4>Verified Highlights</h4>
                      <ul className="clean-bullet-list">
                        {modalPlatform.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>

                    {modalPlatform.id === 'googleplay' && (
                      <div className="connify-store-note">
                        <strong>Store Distribution Scope:</strong> Displaying dedicated store intelligence exclusively for <strong>Connify (com.connify)</strong> published under CSE23A Labs.
                      </div>
                    )}
                  </div>
                )}
              </SharedAxisSwap>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
