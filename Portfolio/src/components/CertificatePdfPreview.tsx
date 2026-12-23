import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Loader2,
  Maximize2,
  RefreshCw,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import pdfjsWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

const pdfDocCache = new Map<string, Promise<pdfjsLib.PDFDocumentProxy>>();
const thumbnailCache = new Map<string, string>();

function loadPdfDocument(url: string): Promise<pdfjsLib.PDFDocumentProxy> {
  const existing = pdfDocCache.get(url);
  if (existing) return existing;

  const task = pdfjsLib.getDocument({
    url,
    withCredentials: false,
  });

  const promise = task.promise.catch((err) => {
    pdfDocCache.delete(url);
    throw err;
  });

  pdfDocCache.set(url, promise);
  return promise;
}

export async function downloadCertificatePdf(url: string, filename: string): Promise<void> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Download failed');
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename || 'certificate.pdf';
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

interface CertificatePdfThumbnailProps {
  url: string;
  title: string;
  fallbackLabel?: string;
}

export function CertificatePdfThumbnail({
  url,
  title,
  fallbackLabel = 'PDF',
}: CertificatePdfThumbnailProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [thumbSrc, setThumbSrc] = useState<string | null>(() => thumbnailCache.get(url) ?? null);
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | 'error'>(() =>
    thumbnailCache.has(url) ? 'ready' : 'idle'
  );

  useEffect(() => {
    const cached = thumbnailCache.get(url);
    if (cached) {
      setThumbSrc(cached);
      setStatus('ready');
      return;
    }
    setThumbSrc(null);
    setStatus('idle');
  }, [url]);

  useEffect(() => {
    if (thumbSrc) return;
    const el = wrapRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: '260px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [thumbSrc]);

  useEffect(() => {
    if (!inView || thumbSrc) return;
    let cancelled = false;
    setStatus('loading');

    (async () => {
      try {
        const doc = await loadPdfDocument(url);
        const page = await doc.getPage(1);
        const baseViewport = page.getViewport({ scale: 1 });
        const targetWidth = 640;
        const scale = targetWidth / baseViewport.width;
        const viewport = page.getViewport({ scale });

        const canvas = document.createElement('canvas');
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);

        const renderTask = page.render({
          canvas,
          viewport,
          background: '#ffffff',
        });
        await renderTask.promise;

        if (cancelled) return;
        const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
        thumbnailCache.set(url, dataUrl);
        setThumbSrc(dataUrl);
        setStatus('ready');
      } catch {
        if (!cancelled) {
          setStatus('error');
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [inView, thumbSrc, url]);

  return (
    <div ref={wrapRef} className="cert-pdf-thumb-frame">
      {thumbSrc ? (
        <img
          src={thumbSrc}
          alt={`${title} certificate preview`}
          className="cert-pdf-thumb-img"
          loading="lazy"
        />
      ) : status === 'error' ? (
        <div className="cert-pdf-thumb-fallback" aria-label={`${title} preview unavailable`}>
          <span className="safe-img-monogram">TØG</span>
          <span className="cert-pdf-thumb-fallback-label">{fallbackLabel}</span>
        </div>
      ) : (
        <div className="cert-pdf-thumb-loading" aria-hidden="true">
          <Loader2 size={18} className="cert-pdf-spinner" />
          <span>Rendering preview…</span>
        </div>
      )}
    </div>
  );
}

interface CertificatePdfViewerProps {
  url: string;
  title: string;
  filename: string;
  maxHeight?: number;
  onOpenFullscreen?: () => void;
}

export function CertificatePdfViewer({
  url,
  title,
  filename,
  maxHeight = 640,
  onOpenFullscreen,
}: CertificatePdfViewerProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const [doc, setDoc] = useState<pdfjsLib.PDFDocumentProxy | null>(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [numPages, setNumPages] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(720);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [rendering, setRendering] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      const w = el.clientWidth;
      if (w > 120) setContainerWidth(w - 32);
    };

    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    setStatus('loading');
    setPageNumber(1);
    setZoom(1);
    setDoc(null);

    loadPdfDocument(url)
      .then((loadedDoc) => {
        if (cancelled) return;
        setDoc(loadedDoc);
        setNumPages(loadedDoc.numPages || 1);
        setStatus('ready');
      })
      .catch(() => {
        if (cancelled) return;
        setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [url, reloadNonce]);

  useEffect(() => {
    if (!doc || !canvasRef.current) return;
    let cancelled = false;
    let activeTask: pdfjsLib.RenderTask | null = null;
    setRendering(true);

    (async () => {
      try {
        const page = await doc.getPage(pageNumber);
        if (cancelled || !canvasRef.current) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const fitScale = Math.min(2.2, Math.max(0.45, containerWidth / baseViewport.width));
        const cssScale = fitScale * zoom;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        const displayViewport = page.getViewport({ scale: cssScale });
        const renderViewport = page.getViewport({ scale: cssScale * dpr });

        const canvas = canvasRef.current;
        canvas.width = Math.round(renderViewport.width);
        canvas.height = Math.round(renderViewport.height);
        canvas.style.width = `${Math.round(displayViewport.width)}px`;
        canvas.style.height = `${Math.round(displayViewport.height)}px`;

        activeTask = page.render({
          canvas,
          viewport: renderViewport,
          background: '#ffffff',
        });

        await activeTask.promise;
        if (!cancelled) {
          setRendering(false);
        }
      } catch (err) {
        if (!cancelled && (err as { name?: string })?.name !== 'RenderingCancelledException') {
          setRendering(false);
          setStatus('error');
        }
      }
    })();

    return () => {
      cancelled = true;
      activeTask?.cancel();
    };
  }, [doc, pageNumber, containerWidth, zoom]);

  const handleDownload = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      await downloadCertificatePdf(url, filename);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="cert-pdf-viewer">
      <div className="cert-pdf-toolbar">
        <div className="cert-pdf-toolbar-group">
          {numPages > 1 && (
            <>
              <button
                type="button"
                className="cert-pdf-tool-btn"
                aria-label="Previous page"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft size={15} aria-hidden="true" />
              </button>
              <span className="cert-pdf-meta tabular-nums">
                {pageNumber} / {numPages}
              </span>
              <button
                type="button"
                className="cert-pdf-tool-btn"
                aria-label="Next page"
                disabled={pageNumber >= numPages}
                onClick={() => setPageNumber((p) => Math.min(numPages, p + 1))}
              >
                <ChevronRight size={15} aria-hidden="true" />
              </button>
              <span className="cert-pdf-divider" aria-hidden="true" />
            </>
          )}

          <button
            type="button"
            className="cert-pdf-tool-btn"
            aria-label="Zoom out"
            disabled={zoom <= 0.6}
            onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.2).toFixed(2))))}
          >
            <ZoomOut size={15} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="cert-pdf-meta cert-pdf-zoom-reset tabular-nums"
            title="Reset zoom to fit width"
            onClick={() => setZoom(1)}
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            className="cert-pdf-tool-btn"
            aria-label="Zoom in"
            disabled={zoom >= 2.2}
            onClick={() => setZoom((z) => Math.min(2.2, Number((z + 0.2).toFixed(2))))}
          >
            <ZoomIn size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="cert-pdf-toolbar-group">
          {onOpenFullscreen && (
            <button
              type="button"
              className="cert-pdf-tool-btn is-labeled"
              onClick={onOpenFullscreen}
            >
              <Maximize2 size={14} aria-hidden="true" />
              <span>Expand</span>
            </button>
          )}
          <button
            type="button"
            className="cert-pdf-tool-btn is-labeled"
            disabled={downloading}
            onClick={handleDownload}
          >
            {downloading ? (
              <Loader2 size={14} className="cert-pdf-spinner" aria-hidden="true" />
            ) : (
              <Download size={14} aria-hidden="true" />
            )}
            <span>Download</span>
          </button>
        </div>
      </div>

      <div
        ref={stageRef}
        className="cert-pdf-stage"
        style={{ maxHeight: `${maxHeight}px` }}
      >
        {status === 'loading' && (
          <div className="cert-pdf-state">
            <Loader2 size={22} className="cert-pdf-spinner" aria-hidden="true" />
            <span>Loading {title}…</span>
          </div>
        )}

        {status === 'error' && (
          <div className="cert-pdf-state is-error">
            <p>Unable to render this certificate inline right now.</p>
            <div className="cert-pdf-state-actions">
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setReloadNonce((n) => n + 1)}
              >
                <RefreshCw size={14} aria-hidden="true" />
                <span>Retry Preview</span>
              </button>
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary btn-sm"
              >
                <Download size={14} aria-hidden="true" />
                <span>Open PDF File</span>
              </a>
            </div>
          </div>
        )}

        <div
          className={`cert-pdf-canvas-wrap${status === 'ready' ? ' is-visible' : ''}${
            rendering ? ' is-rendering' : ''
          }`}
        >
          <canvas
            ref={canvasRef}
            className="cert-pdf-canvas"
            aria-label={`${title} document page ${pageNumber}`}
          />
        </div>
      </div>
    </div>
  );
}
