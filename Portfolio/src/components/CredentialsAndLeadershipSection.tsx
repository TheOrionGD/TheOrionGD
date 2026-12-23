import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import {
  ArrowUpRight,
  ExternalLink,
  FileCheck2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FEATURED_PROOF_CARDS } from '../data/certificatesData';
import {
  BRAND_ASSETS,
  FREELANCE_DOMAINS,
  INTERNSHIPS,
  InternshipItem,
  LEADERSHIP_ROLES,
} from '../data/portfolioData';
import { MagneticButton, SafeImage } from './MotionAtoms';
import {
  CertificatePdfViewer,
  downloadCertificatePdf,
} from './CertificatePdfPreview';
import {
  AnimatedHeading,
  AnimatedParagraph,
  SharedAxisSwap,
  TextEmphasis,
} from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { AppLink, useAppRouter } from '../utils/router';

export function CredentialsAndLeadershipSection() {
  const { navigate } = useAppRouter();

  // Internship Detail Modal state
  const [selectedInternship, setSelectedInternship] = useState<InternshipItem | null>(null);

  const certSectionRef = useRef<HTMLElement | null>(null);
  const leadershipSectionRef = useRef<HTMLElement | null>(null);
  const freelanceSectionRef = useRef<HTMLElement | null>(null);
  const internSectionRef = useRef<HTMLElement | null>(null);

  useGsapMotion(certSectionRef, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: certSectionRef.current, start: 'top 86%', once: true },
      }
    );
    gsap.fromTo(
      '.timeline-row',
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.timeline-list', start: 'top 88%', once: true },
      }
    );
  }, []);

  useGsapMotion(leadershipSectionRef, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: leadershipSectionRef.current, start: 'top 86%', once: true },
      }
    );
    // Animate inner content of sticky cards so position:sticky on .stacking-card stays unobstructed
    const cards = leadershipSectionRef.current?.querySelectorAll('.stacking-card') ?? [];
    cards.forEach((card) => {
      const inner = card.querySelectorAll(
        '.stacking-card-top, .stacking-card-title, .stacking-card-org, .stacking-card-summary, .clean-bullet-list li'
      );
      if (!inner.length) return;
      gsap.fromTo(
        inner,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.04,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: card, start: 'top 88%', once: true },
        }
      );
    });
  }, []);

  useGsapMotion(freelanceSectionRef, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.freelance-nda-box',
      { x: -12, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.52,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.freelance-nda-box', start: 'top 90%', once: true },
      }
    );
    gsap.fromTo(
      '.freelance-domain-row',
      { y: 12, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.freelance-domains-preview', start: 'top 90%', once: true },
      }
    );
  }, []);

  useGsapMotion(internSectionRef, ({ gsap, reduced }) => {
    if (reduced) return;
    gsap.fromTo(
      '.editorial-kicker',
      { y: 8, opacity: 0, filter: 'blur(4px)' },
      {
        y: 0,
        opacity: 1,
        filter: 'blur(0px)',
        duration: 0.5,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter',
        scrollTrigger: { trigger: internSectionRef.current, start: 'top 86%', once: true },
      }
    );
    gsap.fromTo(
      '.timeline-row',
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.52,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: '.timeline-list', start: 'top 88%', once: true },
      }
    );
  }, []);

  // Smooth Cover + Zoom + Invert scroll transition from Freelancing -> Internships
  useLayoutEffect(() => {
    const freelanceEl = freelanceSectionRef.current;
    const internEl = internSectionRef.current;
    if (!freelanceEl || !internEl || prefersReducedMotion()) return;
    ensureGsapPlugins();

    const invertStage = freelanceEl.querySelector('.freelance-invert-stage');
    const coverDimmer = freelanceEl.querySelector('.freelance-cover-dimmer');
    const internInner = internEl.querySelector('.container');
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px) and (min-height: 640px)', () => {
      if (invertStage) {
        gsap.fromTo(
          invertStage,
          { scale: 1, filter: 'invert(0) contrast(1)' },
          {
            scale: 1.06,
            filter: 'invert(1) contrast(0.96)',
            ease: 'none',
            scrollTrigger: {
              trigger: internEl,
              start: 'top bottom',
              end: 'top 10%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      if (coverDimmer) {
        gsap.fromTo(
          coverDimmer,
          { opacity: 0 },
          {
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: internEl,
              start: 'top bottom',
              end: 'top 14%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      const startRadius = () => Math.min(38, Math.max(22, window.innerWidth * 0.028));
      gsap.fromTo(
        internEl,
        { borderTopLeftRadius: startRadius, borderTopRightRadius: startRadius },
        {
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: internEl,
            start: 'top 56%',
            end: 'top top',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        }
      );

      if (internInner) {
        gsap.fromTo(
          internInner,
          { scale: 0.965, y: 20, opacity: 0.85 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: internEl,
              start: 'top 95%',
              end: 'top 38%',
              scrub: 0.4,
              invalidateOnRefresh: true,
            },
          }
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (selectedInternship) setSelectedInternship(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedInternship]);

  return (
    <>
      {/* SECTION 7: Certifications & Proof — Original 7-Card Timeline -> /certificates */}
      <section ref={certSectionRef} id="certificates" className="timeline-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="editorial-kicker">
                <TextEmphasis
                  text="Verified Technical Proof · 7 Featured"
                  rules={[
                    { phrase: 'Verified Technical Proof', kind: 'highlight' },
                    { phrase: '7 Featured', kind: 'bold' },
                  ]}
                />
              </span>
              <AnimatedHeading
                text="Certifications & Proof"
                as="h2"
                variant="perspective-text-3d"
                trigger="scroll"
                className="section-title"
              />
            </div>
            <div className="section-header-actions">
              <AnimatedParagraph
                text="Text-driven proof timeline. Select any entry to inspect its verified details, or open the dedicated certificates page."
                variant="scroll-reveal-paragraph"
                className="section-sub"
                emphasisRules={[{ phrase: 'dedicated certificates page.', kind: 'underline' }]}
              />
              <MagneticButton
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/certificates')}
              >
                <span>Explore Certificates</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          <div className="timeline-list" role="list" aria-label="Featured certificates">
            {FEATURED_PROOF_CARDS.map((card) => (
              <AppLink
                key={card.certId}
                to={`/certificates/${card.certId}`}
                role="listitem"
                className="timeline-row"
              >
                <span className="timeline-index tabular-nums">({card.index})</span>
                <div className="timeline-content">
                  <div className="timeline-title-row">
                    <h3 className="timeline-title">
                      <TextEmphasis
                        text={card.title}
                        rules={[
                          { phrase: 'Azure AI', kind: 'highlight' },
                          { phrase: 'Applied Generative AI', kind: 'bold' },
                          { phrase: 'Hugging Face', kind: 'bold' },
                        ]}
                      />
                    </h3>
                    <ArrowUpRight className="timeline-arrow" size={22} aria-hidden="true" />
                  </div>
                  <p className="timeline-desc">
                    {card.year} · {card.description}
                  </p>
                </div>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: Leadership — Sticky Stacking Cards Effect */}
      <section ref={leadershipSectionRef} id="leadership" className="leadership-section">
        <div className="container">
          <div className="leadership-layout">
            <div className="leadership-sticky-header">
              <span className="editorial-kicker">Campus & Community Stewardship</span>
              <AnimatedHeading
                text="Leadership & Ownership"
                as="h2"
                variant="mask-reveal-up"
                trigger="scroll"
                className="section-title"
              />
              <AnimatedParagraph
                text="Leading 150-volunteer field camps, spatial computing cohorts, inter-collegiate technical festivals, and competitive engineering squads."
                variant="scroll-reveal-paragraph"
                className="section-sub"
                emphasisRules={[
                  { phrase: '150-volunteer field camps', kind: 'highlight' },
                  { phrase: 'spatial computing cohorts', kind: 'bold' },
                ]}
              />
            </div>

            <div className="stacking-cards-col">
              {LEADERSHIP_ROLES.map((item, idx) => (
                <article
                  key={item.id}
                  className="stacking-card"
                  style={{ '--stack-offset': `${88 + idx * 24}px` } as React.CSSProperties}
                >
                  <div className="stacking-card-top">
                    <span className="mono-label tabular-nums">{item.index}</span>
                    <span className="stacking-card-scope">
                      {item.scope} · {item.period}
                    </span>
                  </div>
                  <h3 className="stacking-card-title">{item.role}</h3>
                  <div className="stacking-card-org">
                    <TextEmphasis
                      text={`${item.organization} · ${item.impactMetric}`}
                      rules={[{ phrase: item.impactMetric, kind: 'italic' }]}
                    />
                  </div>
                  <p className="stacking-card-summary">{item.summary}</p>
                  <ul className="clean-bullet-list">
                    {item.outcomes.map((out) => (
                      <li key={out}>{out}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="freelance-intern-cover-stack">
        {/* SECTION 9: Freelancing -> Expandable Freelancer Portal Page (NDA-Safe) */}
        <section ref={freelanceSectionRef} id="freelancing" className="freelance-section">
          <div className="freelance-invert-stage">
            <div className="container">
              <div className="freelance-stage-grid">
            <div className="freelance-banner-card">
              <SafeImage
                src={BRAND_ASSETS.bannerUrl}
                fallbackSrc="/src/assets/images/freelance_portal_banner_1797264331104.jpg"
                alt="TheOrionGD Freelancing Engineering Banner"
                className="freelance-banner-img"
                fallbackTitle="TheOrionGD Studio"
              />
              <div className="freelance-banner-scrim" />
              <div className="freelance-banner-caption">
                <span className="editorial-kicker on-dark">
                  <TextEmphasis
                    text="15+ Delivered Builds · NDA Compliant"
                    rules={[{ phrase: 'NDA Compliant', kind: 'shimmer' }]}
                  />
                </span>
                <AnimatedHeading
                  text="Client Engineering Without Compromise"
                  as="h2"
                  variant="perspective-text-3d"
                  trigger="scroll"
                  className="freelance-banner-title"
                />
              </div>
            </div>

            <div className="freelance-copy-col">
              <span className="editorial-kicker">Freelancer Portal · Confidential Delivery</span>
              <AnimatedHeading
                text="Production Systems Shipped End-to-End"
                as="h2"
                variant="perspective-text-3d"
                trigger="scroll"
                className="section-title"
              />
              <AnimatedParagraph
                text="From full-stack web platforms and AI/LLM-integrated workflows to responsive UI/UX redesigns and Android builds—delivered under strict client confidentiality."
                variant="scroll-reveal-paragraph"
                className="section-sub"
                emphasisRules={[
                  { phrase: 'full-stack web platforms', kind: 'highlight' },
                  { phrase: 'AI/LLM-integrated workflows', kind: 'bold' },
                  { phrase: 'responsive UI/UX redesigns', kind: 'underline' },
                  { phrase: 'Android builds', kind: 'italic' },
                ]}
              />

              <div className="freelance-nda-box">
                <ShieldCheck size={18} aria-hidden="true" />
                <span>
                  <TextEmphasis
                    text="Strict Confidentiality Policy: No client names, proprietary product names, or private client URLs are disclosed publicly."
                    rules={[{ phrase: 'Strict Confidentiality Policy:', kind: 'underline' }]}
                  />
                </span>
              </div>

              <div className="freelance-domains-preview">
                {FREELANCE_DOMAINS.slice(0, 4).map((d) => (
                  <div key={d.id} className="freelance-domain-row">
                    <strong>{d.title}</strong>
                    <span>{d.architecturePattern}</span>
                  </div>
                ))}
              </div>

              <MagneticButton
                className="btn btn-primary"
                onClick={() => navigate('/freelance')}
              >
                <span>Open Freelancer Portal</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </MagneticButton>
            </div>
              </div>
            </div>
          </div>
          <div className="freelance-cover-dimmer" aria-hidden="true" />
        </section>

        {/* SECTION 10: Internships — Timeline Scroll (01)..(04) -> Expandable Detail */}
        <section ref={internSectionRef} id="internships" className="timeline-section internships-cover-sheet">
          <div className="container">
          <div className="section-header-row">
            <div>
              <span className="editorial-kicker">Industry & Applied Experience · 4 Roles</span>
              <AnimatedHeading
                text="Internships & On-Job Training"
                as="h2"
                variant="line-by-line-slide"
                trigger="scroll"
                className="section-title"
              />
            </div>
            <AnimatedParagraph
              text="Click any internship to view its verified completion certificate, key learnings, and production work delivered."
              variant="scroll-reveal-paragraph"
              className="section-sub"
              emphasisRules={[{ phrase: 'verified completion certificate', kind: 'highlight' }]}
            />
          </div>

          <div className="timeline-list" role="list" aria-label="Internships timeline">
            {INTERNSHIPS.map((intern) => (
              <button
                key={intern.id}
                type="button"
                role="listitem"
                className="timeline-row"
                onClick={() => setSelectedInternship(intern)}
              >
                <span className="timeline-index tabular-nums">({intern.index})</span>
                <div className="timeline-content">
                  <div className="timeline-title-row">
                    <h3 className="timeline-title">
                      {intern.role} — {intern.company}
                    </h3>
                    <ArrowUpRight className="timeline-arrow" size={22} aria-hidden="true" />
                  </div>
                  <p className="timeline-desc">
                    {intern.period} · {intern.location} — {intern.shortSummary}
                  </p>
                </div>
              </button>
            ))}
          </div>
          </div>
        </section>
      </div>

      {/* Expandable Internship Detail Modal */}
      {selectedInternship && (
        <div
          className="archive-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="internship-modal-title"
          onClick={() => setSelectedInternship(null)}
        >
          <div className="archive-modal" onClick={(e) => e.stopPropagation()}>
            <div className="archive-modal-header">
              <div className="archive-modal-meta">
                <span>Internship {selectedInternship.index}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedInternship.company}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedInternship.period}</span>
              </div>
              <button
                type="button"
                className="icon-btn"
                aria-label="Close internship detail"
                onClick={() => setSelectedInternship(null)}
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <SharedAxisSwap stateKey={selectedInternship.id} axis="z">
              <div className="platform-modal-body">
                <div className="cert-preview-card">
                  <div className="cert-preview-head">
                    <div className="cert-preview-badge">
                      <FileCheck2 size={18} aria-hidden="true" />
                      <span>Internship Certificate · {selectedInternship.certificateFile}</span>
                    </div>
                    <MagneticButton
                      className="inline-ext-link"
                      onClick={() =>
                        downloadCertificatePdf(
                          selectedInternship.certificateUrl,
                          selectedInternship.certificateFile
                        )
                      }
                    >
                      <span>Download PDF</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </MagneticButton>
                  </div>
                  <div className="cert-document-sheet">
                    <div className="cert-sheet-issuer">{selectedInternship.company} · {selectedInternship.location}</div>
                    <div className="cert-sheet-title">{selectedInternship.role}</div>
                    <div className="cert-sheet-meta">
                      Tenure: {selectedInternship.period} · Verified Industry Credential
                    </div>
                  </div>
                  <div className="cert-detail-pdf-embed">
                    <CertificatePdfViewer
                      url={selectedInternship.certificateUrl}
                      title={`${selectedInternship.role} — ${selectedInternship.company}`}
                      filename={selectedInternship.certificateFile}
                      maxHeight={460}
                    />
                  </div>
                </div>

                <AnimatedHeading
                  key={`intern-title-${selectedInternship.id}`}
                  text={`${selectedInternship.role} at ${selectedInternship.company}`}
                  as="h3"
                  variant="mask-reveal-up"
                  trigger="mount"
                  className="archive-modal-title"
                />
                <span id="internship-modal-title" className="sr-only">
                  {selectedInternship.role} at {selectedInternship.company}
                </span>
                <AnimatedParagraph
                  key={`intern-sum-${selectedInternship.id}`}
                  text={selectedInternship.shortSummary}
                  variant="scroll-reveal-paragraph"
                  trigger="mount"
                  delay={0.05}
                  className="archive-modal-desc"
                />

                <div className="cert-detail-blocks">
                  <div>
                    <div className="mono-label">Key Learnings</div>
                    <ul className="clean-bullet-list">
                      {selectedInternship.keyLearnings.map((k) => (
                        <li key={k}>{k}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mono-label">Knowledge Gained</div>
                    <AnimatedParagraph
                      key={`intern-kg-${selectedInternship.id}`}
                      text={selectedInternship.knowledgeGained}
                      variant="soft-blur-in"
                      trigger="mount"
                      delay={0.08}
                      className="muted-prose"
                    />
                  </div>

                  <div>
                    <div className="mono-label">Applied in Projects / Live Work</div>
                    <AnimatedParagraph
                      key={`intern-app-${selectedInternship.id}`}
                      text={selectedInternship.appliedWork}
                      variant="fade-through"
                      trigger="mount"
                      delay={0.12}
                      className="muted-prose"
                    />
                    <div className="unboxed-meta-list">{selectedInternship.stack.join(' · ')}</div>
                  </div>
                </div>
              </div>
            </SharedAxisSwap>
          </div>
        </div>
      )}
    </>
  );
}
