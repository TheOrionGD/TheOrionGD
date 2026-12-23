import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  Globe,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  ALL_46_PROJECTS,
  getProjectLifecycleMeta,
  ProjectRecord,
} from '../data/portfolioData';
import { fetchRepoCollaborators } from '../data/codingProfilesData';
import { MagneticButton, SafeImage } from '../components/MotionAtoms';
import {
  AnimatedHeading,
  AnimatedParagraph,
  DigitRollCounter,
  TextEmphasis,
} from '../components/motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { AppLink, useAppRouter } from '../utils/router';
import { UmbraFooter } from '../components/UmbraFooter';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const { navigate } = useAppRouter();
  const pageRef = useRef<HTMLElement | null>(null);

  const projectIndex = useMemo(
    () => ALL_46_PROJECTS.findIndex((p) => p.slug.toLowerCase() === slug.toLowerCase()),
    [slug]
  );

  const project: ProjectRecord | undefined =
    projectIndex >= 0 ? ALL_46_PROJECTS[projectIndex] : undefined;

  const [collaborators, setCollaborators] = useState<
    { login: string; role: string; avatar?: string; url?: string }[]
  >(project?.fallbackCollaborators ?? []);

  useEffect(() => {
    if (!project) return;
    let active = true;
    setCollaborators(project.fallbackCollaborators);
    fetchRepoCollaborators(project.repoName, project.fallbackCollaborators).then((list) => {
      if (active) setCollaborators(list);
    });
    return () => {
      active = false;
    };
  }, [project]);

  useGsapMotion(
    pageRef,
    ({ gsap, reduced }) => {
      if (reduced || !project) return;
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(
        '.detail-hero-banner',
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, clearProps: 'transform,opacity' }
      ).fromTo(
        '.detail-bento-card',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.06,
          clearProps: 'transform,opacity',
        },
        '-=0.25'
      );
    },
    [slug]
  );

  if (!project) {
    return (
      <>
        <main className="detail-page-shell">
          <div className="container detail-not-found">
            <span className="editorial-kicker">404 · Unknown Slug</span>
            <h1 className="section-title">Project Not Found</h1>
            <p className="section-sub">
              The requested project identifier "{slug}" does not match any of the {ALL_46_PROJECTS.length} documented builds.
            </p>
            <MagneticButton className="btn btn-primary btn-sm" onClick={() => navigate('/projects')}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Projects</span>
            </MagneticButton>
          </div>
        </main>
        <UmbraFooter />
      </>
    );
  }

  const lifecycle = getProjectLifecycleMeta(project);
  const prevProject =
    projectIndex > 0 ? ALL_46_PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < ALL_46_PROJECTS.length - 1 ? ALL_46_PROJECTS[projectIndex + 1] : null;
  const relatedProjects = ALL_46_PROJECTS.filter(
    (p) => p.category === project.category && p.id !== project.id
  ).slice(0, 3);
  const languages = project.programmingLanguage
    .split(',')
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <>
      <main ref={pageRef} className="detail-page-shell">
        <div className="container">
          {/* Top Breadcrumb & Back Action */}
          <div className="detail-top-bar">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <AppLink to="/" className="breadcrumb-link">
                <span>Portfolio</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <AppLink to="/projects" className="breadcrumb-link">
                <span>Projects</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">{project.name}</span>
            </nav>

            <AppLink to="/projects" className="detail-back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Projects</span>
            </AppLink>
          </div>

          {/* Project Hero Banner (Uses actual bannerUrl from database) */}
          <section className="detail-hero-banner" aria-label={`${project.name} project banner`}>
            <div className="detail-banner-media">
              <SafeImage
                src={project.bannerUrl}
                alt={`${project.name} GitHub repository preview banner`}
                className="detail-banner-img"
                fallbackTitle={project.name}
                fallbackSubtitle={project.domain}
              />
              <div className="detail-banner-scrim" aria-hidden="true" />
              <div className="detail-banner-index tabular-nums">
                Build {String(projectIndex + 1).padStart(2, '0')} of {ALL_46_PROJECTS.length}
              </div>
            </div>

            <div className="detail-hero-intro">
              <div className="detail-intro-main">
                <div className="detail-meta-line">
                  <span>{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.domain}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lifecycle.status}</span>
                </div>

                <AnimatedHeading
                  key={`title-${project.id}`}
                  text={project.name}
                  as="h1"
                  variant="mask-reveal-up"
                  trigger="mount"
                  className="detail-hero-title"
                />

                <AnimatedParagraph
                  key={`sum-${project.id}`}
                  text={lifecycle.oneLineSummary}
                  variant="focus-blur-resolve"
                  trigger="mount"
                  delay={0.05}
                  className="detail-hero-summary"
                />

                <div className="detail-actions-row">
                  <MagneticButton
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    <FolderGit2 size={15} aria-hidden="true" />
                    <span>View Source on GitHub</span>
                    <ExternalLink size={14} aria-hidden="true" />
                  </MagneticButton>

                  {project.liveUrl && (
                    <MagneticButton
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <Globe size={15} aria-hidden="true" />
                      <span>Open Live Deployment</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </MagneticButton>
                  )}
                </div>
              </div>

              {/* Paired GitHub Preview Card */}
              <div className="detail-poster-companion">
                <div className="detail-poster-frame">
                  <SafeImage
                    src={project.bannerUrl}
                    alt={`${project.name} GitHub preview banner`}
                    className="detail-poster-img"
                    fallbackTitle={project.name}
                    fallbackSubtitle={project.category}
                  />
                </div>
                <span className="detail-poster-caption tabular-nums">
                  GitHub Preview · {project.platform}
                </span>
              </div>
            </div>
          </section>

          {/* Primary Specification Grid */}
          <section className="detail-specs-grid" aria-label="Technical specifications">
            {/* Full Architecture Overview */}
            <article className="detail-bento-card detail-span-full">
              <div className="detail-card-head">
                <Layers size={16} aria-hidden="true" />
                <span>Architecture & Overview</span>
              </div>
              <p className="detail-full-description">{project.description}</p>
              <div className="detail-facts-strip">
                <div className="detail-fact-item">
                  <span className="mono-label">Domain</span>
                  <strong>{project.domain}</strong>
                </div>
                <div className="detail-fact-item">
                  <span className="mono-label">Target Platform</span>
                  <strong>{project.platform}</strong>
                </div>
                <div className="detail-fact-item">
                  <span className="mono-label">Scope / Semester</span>
                  <strong>{project.semester}</strong>
                </div>
                <div className="detail-fact-item">
                  <span className="mono-label">Lifecycle Status</span>
                  <strong>{lifecycle.status}</strong>
                </div>
              </div>
            </article>

            {/* Technology Stack */}
            <article className="detail-bento-card">
              <div className="detail-card-head">
                <Code2 size={16} aria-hidden="true" />
                <span>Technology Stack & Languages</span>
              </div>

              <div className="detail-subblock">
                <div className="mono-label">Primary Languages</div>
                <div className="detail-inline-values">
                  {languages.map((lang) => (
                    <span key={lang} className="detail-inline-token is-strong">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>

              <div className="detail-subblock">
                <div className="mono-label">Frameworks, Databases & Tooling</div>
                <ul className="detail-stack-list" aria-label="Technologies used">
                  {project.techStack.map((item) => (
                    <li key={item} className="detail-stack-item">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>

            {/* Repository Composition */}
            <article className="detail-bento-card">
              <div className="detail-card-head">
                <FolderGit2 size={16} aria-hidden="true" />
                <span>Codebase Composition</span>
              </div>
              <p className="detail-comp-summary">{project.compositionSummary}</p>

              <div className="detail-comp-bars">
                {project.composition.map((comp, idx) => (
                  <div key={comp.label} className="detail-comp-row">
                    <div className="detail-comp-labels">
                      <span>{comp.label}</span>
                      <span className="tabular-nums">
                        <DigitRollCounter target={comp.pct} suffix="%" trigger="mount" duration={0.6} />
                      </span>
                    </div>
                    <div className="detail-comp-track" aria-hidden="true">
                      <div
                        className={`detail-comp-fill lang-seg-${idx % 5}`}
                        style={{ width: `${Math.min(100, Math.max(2, comp.pct))}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Collaborators */}
            <article className="detail-bento-card">
              <div className="detail-card-head">
                <Users size={16} aria-hidden="true" />
                <span>Collaborators & Attribution</span>
              </div>
              <p className="detail-card-subnote">{lifecycle.ownershipLabel}</p>

              <div className="collaborator-list">
                {collaborators.map((collab) => (
                  <div key={collab.login} className="collaborator-row">
                    <SafeImage
                      src={collab.avatar || 'https://avatars.githubusercontent.com/u/179440918?v=4'}
                      alt={collab.login}
                      className="collaborator-avatar"
                      fallbackTitle={collab.login.slice(0, 2).toUpperCase()}
                    />
                    <div>
                      <div className="collaborator-login">
                        {collab.url ? (
                          <a href={collab.url} target="_blank" rel="noreferrer">
                            @{collab.login}
                          </a>
                        ) : (
                          `@${collab.login}`
                        )}
                      </div>
                      <div className="collaborator-role">{collab.role}</div>
                    </div>
                  </div>
                ))}
              </div>
            </article>

            {/* Maintenance & Lifecycle Context */}
            <article className="detail-bento-card">
              <div className="detail-card-head">
                <ShieldCheck size={16} aria-hidden="true" />
                <span>Maintenance & Repository Scope</span>
              </div>
              <div className="detail-maintenance-rows">
                <div className="detail-maint-row">
                  <span className="mono-label">Repository Architecture</span>
                  <strong>{lifecycle.repositoryKind}</strong>
                </div>
                <div className="detail-maint-row">
                  <span className="mono-label">Current Status</span>
                  <strong>{lifecycle.status} ({project.year})</strong>
                </div>
                <div className="detail-maint-row">
                  <span className="mono-label">Maintenance Note</span>
                  <p className="detail-maint-copy">
                    <TextEmphasis
                      text={lifecycle.maintenanceSummary}
                      rules={[{ phrase: `TheOrionGD/${project.repoName}`, kind: 'bold' }]}
                    />
                  </p>
                </div>
              </div>
            </article>
          </section>

          {/* Sequential Previous / Next Navigation */}
          <nav className="detail-seq-nav" aria-label="Project sequence navigation">
            {prevProject ? (
              <AppLink to={`/projects/${prevProject.slug}`} className="detail-seq-card">
                <span className="detail-seq-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Project</span>
                </span>
                <strong className="detail-seq-title">{prevProject.name}</strong>
                <span className="detail-seq-sub">{prevProject.category}</span>
              </AppLink>
            ) : (
              <AppLink to="/projects" className="detail-seq-card">
                <span className="detail-seq-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Gallery Index</span>
                </span>
                <strong className="detail-seq-title">All {ALL_46_PROJECTS.length} Projects</strong>
                <span className="detail-seq-sub">Return to poster wall</span>
              </AppLink>
            )}

            {nextProject ? (
              <AppLink to={`/projects/${nextProject.slug}`} className="detail-seq-card is-next">
                <span className="detail-seq-dir">
                  <span>Next Project</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong className="detail-seq-title">{nextProject.name}</strong>
                <span className="detail-seq-sub">{nextProject.category}</span>
              </AppLink>
            ) : (
              <AppLink to="/projects" className="detail-seq-card is-next">
                <span className="detail-seq-dir">
                  <span>Complete Index</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong className="detail-seq-title">Browse All {ALL_46_PROJECTS.length} Builds</strong>
                <span className="detail-seq-sub">Return to poster wall</span>
              </AppLink>
            )}
          </nav>

          {/* Related Builds in Same Category */}
          {relatedProjects.length > 0 && (
            <section className="detail-related-section" aria-label={`More in ${project.category}`}>
              <div className="detail-related-head">
                <div>
                  <span className="editorial-kicker">More in {project.category}</span>
                  <h2 className="detail-related-title">Related Systems</h2>
                </div>
                <AppLink to="/projects" className="inline-ext-link">
                  <span>Explore All {ALL_46_PROJECTS.length}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </AppLink>
              </div>

              <div className="detail-related-grid">
                {relatedProjects.map((rel) => (
                  <AppLink
                    key={rel.id}
                    to={`/projects/${rel.slug}`}
                    className="detail-related-card"
                  >
                    <div className="detail-related-poster">
                      <SafeImage
                        src={rel.bannerUrl}
                        alt={`${rel.name} GitHub preview banner`}
                        loading="lazy"
                        className="detail-related-img"
                        fallbackTitle={rel.name}
                      />
                    </div>
                    <div className="detail-related-copy">
                      <div className="detail-related-meta tabular-nums">
                        {rel.platform} · {rel.year}
                      </div>
                      <h3>{rel.name}</h3>
                      <p>{rel.domain}</p>
                    </div>
                  </AppLink>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <UmbraFooter />
    </>
  );
}
