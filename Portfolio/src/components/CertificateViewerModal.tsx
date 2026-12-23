import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FileCheck2, X } from 'lucide-react';
import { CertificateItem } from '../data/certificatesData';
import { CertificatePdfViewer } from './CertificatePdfPreview';
import { AppLink } from '../utils/router';

interface CertificateViewerModalProps {
  certificate: CertificateItem;
  list?: CertificateItem[];
  onClose: () => void;
  onSelectCertificate?: (cert: CertificateItem) => void;
  showDetailsLink?: boolean;
}

export function CertificateViewerModal({
  certificate,
  list = [],
  onClose,
  onSelectCertificate,
  showDetailsLink = true,
}: CertificateViewerModalProps) {
  const currentIdx = list.findIndex((item) => item.id === certificate.id);
  const hasSequence = currentIdx >= 0 && list.length > 1 && Boolean(onSelectCertificate);
  const prevCert = hasSequence && currentIdx > 0 ? list[currentIdx - 1] : null;
  const nextCert =
    hasSequence && currentIdx < list.length - 1 ? list[currentIdx + 1] : null;

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevCert && onSelectCertificate) {
        onSelectCertificate(prevCert);
      }
      if (e.key === 'ArrowRight' && nextCert && onSelectCertificate) {
        onSelectCertificate(nextCert);
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, prevCert, nextCert, onSelectCertificate]);

  return (
    <div
      className="archive-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-viewer-modal-title"
      onClick={onClose}
    >
      <div
        className="archive-modal cert-viewer-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="archive-modal-header cert-viewer-modal-head">
          <div className="cert-viewer-head-copy">
            <div className="archive-modal-meta">
              <FileCheck2 size={14} aria-hidden="true" />
              <span>{certificate.provider}</span>
              <span aria-hidden="true">·</span>
              <span>
                {certificate.month} {certificate.year}
              </span>
              {certificate.credentialId && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">ID {certificate.credentialId}</span>
                </>
              )}
            </div>
            <h2 id="cert-viewer-modal-title" className="cert-viewer-modal-title">
              {certificate.title}
            </h2>
          </div>

          <div className="cert-viewer-head-actions">
            {showDetailsLink && (
              <AppLink
                to={`/certificates/${certificate.id}`}
                className="btn btn-ghost btn-sm"
                onClick={onClose}
              >
                <span>Full Details</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </AppLink>
            )}
            <button
              type="button"
              className="icon-btn"
              aria-label="Close certificate viewer"
              onClick={onClose}
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="cert-viewer-modal-body">
          <CertificatePdfViewer
            url={certificate.previewUrl}
            title={certificate.title}
            filename={certificate.filename}
            maxHeight={Math.max(420, Math.min(720, Math.round(window.innerHeight * 0.72)))}
          />
        </div>

        {hasSequence && (
          <div className="chapter-modal-footer cert-viewer-modal-foot">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={!prevCert}
              onClick={() => prevCert && onSelectCertificate?.(prevCert)}
            >
              <ArrowLeft size={15} aria-hidden="true" />
              <span>Previous</span>
            </button>
            <span className="mono-label tabular-nums">
              {String(currentIdx + 1).padStart(2, '0')} / {String(list.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={!nextCert}
              onClick={() => nextCert && onSelectCertificate?.(nextCert)}
            >
              <span>Next</span>
              <ArrowRight size={15} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
