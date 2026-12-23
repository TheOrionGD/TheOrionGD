import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { MagneticButton } from './MotionAtoms';
import { ScrambleHoverText } from './motion/MotionPrimitives';
import { useGsapMotion } from '../hooks/useTextMotion';
import { AppLink, useAppRouter } from '../utils/router';

interface NotchGeometry {
  w: number;
  h: number;
  fillPath: string;
  strokePath: string;
}

export function SiteHeader() {
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const leftWingRef = useRef<HTMLDivElement | null>(null);
  const rightWingRef = useRef<HTMLDivElement | null>(null);
  const { route, navigate } = useAppRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [notchGeo, setNotchGeo] = useState<NotchGeometry | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 56);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [route.kind]);

  const isHomeTop = route.kind === 'home' && !isScrolled;

  useLayoutEffect(() => {
    if (!isHomeTop) {
      setNotchGeo(null);
      return;
    }

    const measure = () => {
      const header = headerRef.current;
      const nav = navRef.current;
      const leftWing = leftWingRef.current;
      const rightWing = rightWingRef.current;
      if (!header || !nav || !leftWing || !rightWing) return;
      if (window.innerWidth < 960) {
        setNotchGeo(null);
        return;
      }

      const hRect = header.getBoundingClientRect();
      const nRect = nav.getBoundingClientRect();
      const lRect = leftWing.getBoundingClientRect();
      const rRect = rightWing.getBoundingClientRect();

      const w = Math.max(320, Math.round(hRect.width));
      const h = Math.max(48, Math.round(hRect.height));

      const curveW = 54;
      const yBottom = h - 2;
      const yTop = 2;

      // Symmetrical sculpted arch around the centered nav links
      const navCenter = nRect.left - hRect.left + nRect.width / 2;
      const minLeftEnd = lRect.right - hRect.left + 8;
      const maxRightStart = rRect.left - hRect.left - 8;
      const desiredHalf = nRect.width / 2 + 48;

      const x1 = Math.max(minLeftEnd, navCenter - desiredHalf - curveW * 0.45);
      const x2 = Math.min(maxRightStart, navCenter + desiredHalf + curveW * 0.45);

      const safeX1 = Math.min(x1, w / 2 - curveW - 40);
      const safeX2 = Math.max(x2, w / 2 + curveW + 40);

      // Symmetrical sculpted arch contour curving down around center nav links (matches reference)
      const strokePath = [
        `M 0 ${yBottom}`,
        `L ${safeX1.toFixed(1)} ${yBottom}`,
        `C ${(safeX1 + curveW * 0.52).toFixed(1)} ${yBottom}, ${(safeX1 + curveW * 0.42).toFixed(1)} ${yTop}, ${(safeX1 + curveW).toFixed(1)} ${yTop}`,
        `L ${(safeX2 - curveW).toFixed(1)} ${yTop}`,
        `C ${(safeX2 - curveW * 0.42).toFixed(1)} ${yTop}, ${(safeX2 - curveW * 0.52).toFixed(1)} ${yBottom}, ${safeX2.toFixed(1)} ${yBottom}`,
        `L ${w} ${yBottom}`,
      ].join(' ');

      const fillPath = `M ${(safeX1 - 6).toFixed(1)} ${yBottom} C ${(safeX1 + curveW * 0.52).toFixed(1)} ${yBottom}, ${(safeX1 + curveW * 0.42).toFixed(1)} ${yTop}, ${(safeX1 + curveW).toFixed(1)} ${yTop} L ${(safeX2 - curveW).toFixed(1)} ${yTop} C ${(safeX2 - curveW * 0.42).toFixed(1)} ${yTop}, ${(safeX2 - curveW * 0.52).toFixed(1)} ${yBottom}, ${(safeX2 + 6).toFixed(1)} ${yBottom} Z`;

      setNotchGeo({ w, h, fillPath, strokePath });
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (headerRef.current) ro.observe(headerRef.current);
    if (navRef.current) ro.observe(navRef.current);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [isHomeTop, route.kind]);

  useGsapMotion(headerRef, ({ gsap, reduced }) => {
    if (reduced) return;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.1 });
    tl.fromTo(
      '.brand-lockup',
      { y: -8, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.45, clearProps: 'transform,opacity' }
    )
      .fromTo(
        '.header-nav .nav-link',
        { y: -6, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, clearProps: 'transform,opacity' },
        '-=0.28'
      )
      .fromTo(
        '.header-cta-zone',
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.36, clearProps: 'transform,opacity' },
        '-=0.25'
      );
  }, []);

  const isProjectsActive = route.kind === 'projects' || route.kind === 'project-detail';
  const isCertificatesActive = route.kind === 'certificates' || route.kind === 'certificate-detail';
  const isFreelanceActive = route.kind === 'freelance';

  return (
    <header
      ref={headerRef}
      className={`site-header${isHomeTop ? ' is-notched-hero' : ' is-solid-scrolled'}`}
      id="site-header"
    >
      {/* Continuous Sculpted Notch Fill + Infinitely Flowing Curved Separation Border */}
      {isHomeTop && notchGeo && (
        <svg
          className="header-notch-contour-svg"
          viewBox={`0 0 ${notchGeo.w} ${notchGeo.h}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="header-contour-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
              <stop offset="32%" stopColor="#E6B875" stopOpacity="0.88" />
              <stop offset="56%" stopColor="#FFFFFF" stopOpacity="0.82" />
              <stop offset="78%" stopColor="#E6B875" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d={notchGeo.fillPath} className="header-contour-fill" />
          <path d={notchGeo.strokePath} className="header-contour-base" />
          <path
            d={notchGeo.strokePath}
            className="header-contour-runner"
            pathLength="1000"
          />
          <path
            d={notchGeo.strokePath}
            className="header-contour-runner header-contour-runner-alt"
            pathLength="1000"
          />
        </svg>
      )}

      <div className="header-inner">
        <div ref={leftWingRef} className="header-wing header-wing-left">
          <AppLink
            to={route.kind === 'home' ? '/#hero' : '/'}
            className="brand-lockup"
            aria-label="TheOrionGD Home"
          >
            <ScrambleHoverText text="TheOrionGD" className="brand-wordmark" />
          </AppLink>
        </div>

        <nav ref={navRef} className="header-nav" aria-label="Primary">
          <AppLink to="/#journey" className="nav-link">
            Journey
          </AppLink>
          <AppLink to="/#stack" className="nav-link">
            Stack
          </AppLink>
          <AppLink to="/#profiles" className="nav-link">
            Profiles
          </AppLink>
          <AppLink
            to="/projects"
            className={`nav-link${isProjectsActive ? ' is-active' : ''}`}
            aria-current={isProjectsActive ? 'page' : undefined}
          >
            Projects
          </AppLink>
          <AppLink
            to="/certificates"
            className={`nav-link${isCertificatesActive ? ' is-active' : ''}`}
            aria-current={isCertificatesActive ? 'page' : undefined}
          >
            Certificates
          </AppLink>
          <AppLink
            to="/freelance"
            className={`nav-link${isFreelanceActive ? ' is-active' : ''}`}
            aria-current={isFreelanceActive ? 'page' : undefined}
          >
            Freelance
          </AppLink>
        </nav>

        <div ref={rightWingRef} className="header-wing header-wing-right">
          <div className="header-cta-zone">
            <MagneticButton
              className="header-ask-btn"
              onClick={() => navigate('/#enquiry')}
            >
              <span className="header-ask-pill">Let&apos;s Connect</span>
              <span className="header-ask-circle" aria-hidden="true">
                <ArrowUpRight size={15} strokeWidth={2.2} />
              </span>
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Straight infinite border shown only on scrolled / sub-page solid header */}
      {!isHomeTop && (
        <div className="header-infinite-border" aria-hidden="true">
          <span className="header-infinite-border-runner" />
        </div>
      )}
    </header>
  );
}


