import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Award, Eye, Search, X } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CertificateItem, VALID_CERTIFICATES } from '../data/certificatesData';
import { ensureGsapPlugins, prefersReducedMotion } from '../config/textMotionPresets';
import { AnimatedHeading, AnimatedParagraph, TextEmphasis } from '../components/motion/MotionPrimitives';
import { CertificatePdfThumbnail } from '../components/CertificatePdfPreview';
import { CertificateViewerModal } from '../components/CertificateViewerModal';
import { AppLink } from '../utils/router';
import { UmbraFooter } from '../components/UmbraFooter';

ensureGsapPlugins();

const CERT_CATEGORIES: ('All' | CertificateItem['category'])[] = [
  'All',
  'Course',
  'Hackathon & Events',
  'Internship & Career',
  'Workshop',
  'NPTEL',
  'Automation & Tools',
  'Event',
];

export function CertificatesPage() {
  const [categoryFilter, setCategoryFilter] = useState<'All' | CertificateItem['category']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePreviewCert, setActivePreviewCert] = useState<CertificateItem | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const filteredCertificates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return VALID_CERTIFICATES.filter((cert) => {
      const catOk = categoryFilter === 'All' || cert.category === categoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        cert.title.toLowerCase().includes(q) ||
        cert.provider.toLowerCase().includes(q) ||
        cert.shortDesc.toLowerCase().includes(q) ||
        cert.keyLearnings.some((k) => k.toLowerCase().includes(q)) ||
        cert.appliedInProjects.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [categoryFilter, searchQuery]);

  useLayoutEffect(() => {
    const gridEl = gridRef.current;
    if (!gridEl) return;
    ensureGsapPlugins();
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.cert-editorial-card', gridEl);
      if (!cards.length) return;
      gsap.fromTo(
        cards,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.03,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, gridEl);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 60);
    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [filteredCertificates]);

  return (
    <>
      <main className="posters-page-surface">
        {/* Editorial Intro Band */}
        <section className="posters-intro-section">
          <div className="container">
            <nav className="page-breadcrumb" aria-label="Breadcrumb">
              <AppLink to="/" className="breadcrumb-link">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Portfolio</span>
              </AppLink>
              <span aria-hidden="true" className="breadcrumb-sep">/</span>
              <span className="breadcrumb-current">Certificates</span>
            </nav>

            <div className="posters-intro-grid">
              <div>
                <span className="editorial-kicker on-paper">
                  Verified Academic & Industry Record ·{' '}
                  <strong className="tabular-nums">{VALID_CERTIFICATES.length}</strong> Valid Credentials
                </span>
                <AnimatedHeading
                  text="Certificates"
                  as="h1"
                  variant="perspective-text-3d"
                  trigger="mount"
                  className="posters-page-title"
                />
              </div>

              <div className="posters-intro-copy">
                <AnimatedParagraph
                  text="Verified credentials, proctored assessments, NPTEL credit coursework, internships, and competitive hackathon records backing applied engineering."
                  variant="scroll-reveal-paragraph"
                  trigger="mount"
                  className="posters-page-desc"
                  emphasisRules={[
                    { phrase: 'proctored assessments,', kind: 'bold' },
                    { phrase: 'NPTEL credit coursework,', kind: 'underline' },
                  ]}
                />
                <div className="posters-count-line tabular-nums">
                  <span>
                    <TextEmphasis
                      text={`Showing ${filteredCertificates.length} of ${VALID_CERTIFICATES.length} valid credentials`}
                      rules={[{ phrase: `${filteredCertificates.length}`, kind: 'bold' }]}
                    />
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>Select any credential for full breakdown & PDF verification</span>
                </div>
              </div>
            </div>

            {/* Category Filters & Search */}
            <div className="posters-controls-bar">
              <div className="posters-tabs" role="tablist" aria-label="Filter certificates by category">
                {CERT_CATEGORIES.map((cat) => {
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
                      {cat === 'All' ? `All (${VALID_CERTIFICATES.length})` : cat}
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
                  placeholder="Search title, issuer, or applied project..."
                  aria-label="Search all 40 valid certificates"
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

        {/* Editorial Credential Archival Grid */}
        <section className="posters-gallery-section" aria-label="Verified certificate gallery">
          <div className="container">
            {filteredCertificates.length === 0 ? (
              <div className="posters-empty-state">
                <p>No matching certificates found for "{searchQuery}".</p>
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
              <div ref={gridRef} className="certs-editorial-grid">
                {filteredCertificates.map((cert, idx) => (
                  <article key={cert.id} className="cert-editorial-card">
                    <button
                      type="button"
                      className="cert-preview-thumb-btn"
                      aria-label={`Preview ${cert.title} in app`}
                      onClick={() => setActivePreviewCert(cert)}
                    >
                      <CertificatePdfThumbnail
                        url={cert.previewUrl}
                        title={cert.title}
                        fallbackLabel={cert.provider}
                      />
                      <span className="cert-thumb-overlay" aria-hidden="true">
                        <span className="cert-thumb-overlay-pill">
                          <Eye size={13} aria-hidden="true" />
                          <span>Preview in App</span>
                        </span>
                      </span>
                      <span className="cert-thumb-index tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </button>

                    <AppLink
                      to={`/certificates/${cert.id}`}
                      className="cert-editorial-main-link"
                      aria-label={`Inspect ${cert.title} certificate details`}
                    >
                      <div className="cert-archival-sheet">
                        <div className="cert-archival-top">
                          <span className="cert-archival-issuer">{cert.provider}</span>
                          <span className="cert-archival-cat">{cert.category}</span>
                        </div>

                        <h2 className="cert-archival-title">{cert.title}</h2>

                        <div className="cert-archival-seal-row">
                          <span className="cert-archival-date tabular-nums">
                            {cert.month} {cert.year} · {cert.semester}
                          </span>
                          {cert.credentialId && (
                            <span className="cert-archival-id tabular-nums">
                              ID {cert.credentialId}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="cert-editorial-body">
                        <p className="cert-editorial-desc">{cert.shortDesc}</p>
                        <div className="cert-editorial-applied">
                          <span className="mono-label">Applied In</span>
                          <span className="cert-editorial-projects">
                            {cert.appliedInProjects.join(' · ')}
                          </span>
                        </div>
                      </div>
                    </AppLink>

                    <div className="cert-editorial-footer">
                      <button
                        type="button"
                        className="cert-card-action cert-card-action-btn"
                        onClick={() => setActivePreviewCert(cert)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>Open Preview</span>
                      </button>

                      <AppLink to={`/certificates/${cert.id}`} className="cert-card-pdf-link">
                        <Award size={13} aria-hidden="true" />
                        <span>Details</span>
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </AppLink>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      {activePreviewCert && (
        <CertificateViewerModal
          certificate={activePreviewCert}
          list={filteredCertificates}
          onClose={() => setActivePreviewCert(null)}
          onSelectCertificate={(next) => setActivePreviewCert(next)}
        />
      )}

      <UmbraFooter />
    </>
  );
}
