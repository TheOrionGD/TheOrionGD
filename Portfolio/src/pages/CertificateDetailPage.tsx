import { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  Download,
  FileCheck2,
  FolderGit2,
  Maximize2,
} from 'lucide-react';
import { VALID_CERTIFICATES } from '../data/certificatesData';
import { ALL_46_PROJECTS } from '../data/portfolioData';
import { MagneticButton } from '../components/MotionAtoms';
import { AnimatedHeading, AnimatedParagraph } from '../components/motion/MotionPrimitives';
import {
  CertificatePdfViewer,
  downloadCertificatePdf,
} from '../components/CertificatePdfPreview';
import { CertificateViewerModal } from '../components/CertificateViewerModal';
import { useGsapMotion } from '../hooks/useTextMotion';
import { AppLink, useAppRouter } from '../utils/router';
import { UmbraFooter } from '../components/UmbraFooter';

export function CertificateDetailPage({ certId }: { certId: string }) {
  const { navigate } = useAppRouter();
  const pageRef = useRef<HTMLElement | null>(null);
  const [viewerModalOpen, setViewerModalOpen] = useState(false);

  const certIndex = useMemo(
    () => VALID_CERTIFICATES.findIndex((c) => c.id.toLowerCase() === certId.toLowerCase()),
    [certId]
  );

  const cert = certIndex >= 0 ? VALID_CERTIFICATES[certIndex] : undefined;

  useGsapMotion(
    pageRef,
    ({ gsap, reduced }) => {
      if (reduced || !cert) return;
      gsap.fromTo(
        '.cert-detail-sheet-wrap, .detail-bento-card',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    },
    [certId]
  );

  if (!cert) {
    return (
      <>
        <main className="detail-page-shell">
          <div className="container detail-not-found">
            <span className="editorial-kicker">404 · Credential Not Found</span>
            <h1 className="section-title">Certificate Not Found</h1>
            <p className="section-sub">
              No valid credential matches identifier "{certId}".
            </p>
            <MagneticButton className="btn btn-primary btn-sm" onClick={() => navigate('/certificates')}>
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Back to Certificates</span>
            </MagneticButton>
          </div>
        </main>
        <UmbraFooter />
      </>
    );
  }

  const prevCert = certIndex > 0 ? VALID_CERTIFICATES[certIndex - 1] : null;
  const nextCert =
    certIndex < VALID_CERTIFICATES.length - 1 ? VALID_CERTIFICATES[certIndex + 1] : null;

  const findMatchingProject = (label: string) => {
    const clean = label.toLowerCase().trim();
    return ALL_46_PROJECTS.find(
      (p) => clean === p.name.toLowerCase() || clean.startsWith(`${p.name.toLowerCase()} `)
    );
  };

  return (
    <>
      <main ref={pageRef} className="detail-page-shell">
        <div className="container">
          <div className="detail-top-bar">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <AppLink to="/" className="breadcrumb-link">
                <span>Portfolio</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <AppLink to="/certificates" className="breadcrumb-link">
                <span>Certificates</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">{cert.title}</span>
            </nav>

            <AppLink to="/certificates" className="detail-back-link">
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Back to Certificates</span>
            </AppLink>
          </div>

          {/* Archival Certificate Header Sheet */}
          <section className="cert-detail-sheet-wrap" aria-label="Certificate document verification">
            <div className="cert-preview-card">
              <div className="cert-preview-head">
                <div className="cert-preview-badge">
                  <FileCheck2 size={18} aria-hidden="true" />
                  <span>Verified Document · {cert.filename}</span>
                </div>
                <div className="cert-preview-head-actions">
                  <MagneticButton
                    className="btn btn-ghost btn-sm"
                    onClick={() => setViewerModalOpen(true)}
                  >
                    <Maximize2 size={14} aria-hidden="true" />
                    <span>Open Fullscreen</span>
                  </MagneticButton>
                  <MagneticButton
                    className="btn btn-primary btn-sm"
                    onClick={() => downloadCertificatePdf(cert.previewUrl, cert.filename)}
                  >
                    <Download size={14} aria-hidden="true" />
                    <span>Download PDF</span>
                  </MagneticButton>
                </div>
              </div>

              <div className="cert-document-sheet cert-detail-hero-sheet">
                <div className="cert-sheet-issuer">
                  {cert.provider} · {cert.category}
                </div>
                <AnimatedHeading
                  key={`cert-h1-${cert.id}`}
                  text={cert.title}
                  as="h1"
                  variant="mask-reveal-up"
                  trigger="mount"
                  className="cert-detail-hero-title"
                />
                <div className="cert-sheet-meta">
                  <span>
                    Issued {cert.month} {cert.year} ({cert.semester})
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Recipient: Godfrey T R (@TheOrionGD)</span>
                  {cert.credentialId && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">Verification ID: {cert.credentialId}</span>
                    </>
                  )}
                </div>
              </div>

              <div className="cert-detail-pdf-embed">
                <CertificatePdfViewer
                  url={cert.previewUrl}
                  title={cert.title}
                  filename={cert.filename}
                  maxHeight={680}
                  onOpenFullscreen={() => setViewerModalOpen(true)}
                />
              </div>
            </div>
          </section>

          {/* Breakdown Grid */}
          <section className="detail-specs-grid" aria-label="Certificate details">
            <article className="detail-bento-card detail-span-full">
              <div className="detail-card-head">
                <Award size={16} aria-hidden="true" />
                <span>Credential Summary & Scope</span>
              </div>
              <AnimatedParagraph
                key={`cert-desc-${cert.id}`}
                text={cert.shortDesc}
                variant="scroll-reveal-paragraph"
                trigger="mount"
                className="detail-full-description"
              />
            </article>

            <article className="detail-bento-card">
              <div className="detail-card-head">
                <FileCheck2 size={16} aria-hidden="true" />
                <span>Key Learnings</span>
              </div>
              <ul className="clean-bullet-list">
                {cert.keyLearnings.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="detail-subblock">
                <div className="mono-label">Knowledge Outcome</div>
                <p className="detail-maint-copy">{cert.knowledgeGained}</p>
              </div>
            </article>

            <article className="detail-bento-card">
              <div className="detail-card-head">
                <FolderGit2 size={16} aria-hidden="true" />
                <span>Applied in Projects & Experience</span>
              </div>
              <div className="cert-applied-links-list">
                {cert.appliedInProjects.map((projName) => {
                  const matched = findMatchingProject(projName);
                  if (matched) {
                    return (
                      <AppLink
                        key={projName}
                        to={`/projects/${matched.slug}`}
                        className="cert-applied-project-link"
                      >
                        <div>
                          <strong>{matched.name}</strong>
                          <span>{matched.domain}</span>
                        </div>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </AppLink>
                    );
                  }
                  return (
                    <div key={projName} className="cert-applied-project-static">
                      <strong>{projName}</strong>
                      <span>Verified portfolio reference</span>
                    </div>
                  );
                })}
              </div>
            </article>
          </section>

          {/* Sequential Navigation */}
          <nav className="detail-seq-nav" aria-label="Certificate sequence navigation">
            {prevCert ? (
              <AppLink to={`/certificates/${prevCert.id}`} className="detail-seq-card">
                <span className="detail-seq-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Certificate</span>
                </span>
                <strong className="detail-seq-title">{prevCert.title}</strong>
                <span className="detail-seq-sub">{prevCert.provider}</span>
              </AppLink>
            ) : (
              <AppLink to="/certificates" className="detail-seq-card">
                <span className="detail-seq-dir">
                  <ArrowLeft size={14} aria-hidden="true" />
                  <span>Certificates Index</span>
                </span>
                <strong className="detail-seq-title">All {VALID_CERTIFICATES.length} Credentials</strong>
                <span className="detail-seq-sub">Return to archive</span>
              </AppLink>
            )}

            {nextCert ? (
              <AppLink to={`/certificates/${nextCert.id}`} className="detail-seq-card is-next">
                <span className="detail-seq-dir">
                  <span>Next Certificate</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong className="detail-seq-title">{nextCert.title}</strong>
                <span className="detail-seq-sub">{nextCert.provider}</span>
              </AppLink>
            ) : (
              <AppLink to="/certificates" className="detail-seq-card is-next">
                <span className="detail-seq-dir">
                  <span>Complete Index</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
                <strong className="detail-seq-title">Browse All {VALID_CERTIFICATES.length} Credentials</strong>
                <span className="detail-seq-sub">Return to archive</span>
              </AppLink>
            )}
          </nav>
        </div>
      </main>

      {viewerModalOpen && (
        <CertificateViewerModal
          certificate={cert}
          list={VALID_CERTIFICATES}
          showDetailsLink={false}
          onClose={() => setViewerModalOpen(false)}
          onSelectCertificate={(next) => navigate(`/certificates/${next.id}`)}
        />
      )}

      <UmbraFooter />
    </>
  );
}
