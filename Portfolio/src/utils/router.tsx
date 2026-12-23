import { AnchorHTMLAttributes, ReactNode, createContext, useCallback, useContext, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ensureGsapPlugins } from '../config/textMotionPresets';

export type ParsedRoute =
  | { kind: 'home' }
  | { kind: 'projects' }
  | { kind: 'project-detail'; slug: string }
  | { kind: 'certificates' }
  | { kind: 'certificate-detail'; id: string }
  | { kind: 'freelance' };

export function parsePathname(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '') {
    return { kind: 'home' };
  }
  if (clean === '/projects') {
    return { kind: 'projects' };
  }
  if (clean.startsWith('/projects/')) {
    const slug = decodeURIComponent(clean.slice('/projects/'.length));
    if (slug) return { kind: 'project-detail', slug };
    return { kind: 'projects' };
  }
  if (clean === '/certificates') {
    return { kind: 'certificates' };
  }
  if (clean.startsWith('/certificates/')) {
    const id = decodeURIComponent(clean.slice('/certificates/'.length));
    if (id) return { kind: 'certificate-detail', id };
    return { kind: 'certificates' };
  }
  if (clean === '/freelance') {
    return { kind: 'freelance' };
  }
  return { kind: 'home' };
}

interface RouterContextValue {
  pathname: string;
  route: ParsedRoute;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  route: { kind: 'home' },
  navigate: () => {},
});

function scrollToHashOrTop(hash: string) {
  if (hash) {
    const targetId = hash.startsWith('#') ? hash.slice(1) : hash;
    window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      ensureGsapPlugins();
      ScrollTrigger.refresh();
    }, 80);
    return;
  }

  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
  });
  window.setTimeout(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    ensureGsapPlugins();
    ScrollTrigger.refresh();
  }, 80);
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname || '/');
      scrollToHashOrTop(window.location.hash || '');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (/^https?:\/\//i.test(to)) {
      window.open(to, '_blank', 'noopener,noreferrer');
      return;
    }

    const [rawPath, rawHash] = to.split('#');
    const nextPath = rawPath ? (rawPath.startsWith('/') ? rawPath : `/${rawPath}`) : '/';
    const hash = rawHash ? `#${rawHash}` : '';
    const currentClean = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    const nextClean = nextPath.replace(/\/+$/, '') || '/';

    if (currentClean === nextClean && hash) {
      if (window.location.hash !== hash) {
        window.history.pushState({}, '', `${nextClean}${hash}`);
      }
      const el = document.getElementById(rawHash);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    window.history.pushState({}, '', `${nextPath}${hash}`);
    setPathname(nextPath);
    scrollToHashOrTop(hash);
  }, []);

  const route = parsePathname(pathname);

  return (
    <RouterContext.Provider value={{ pathname, route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useAppRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: string;
  children: ReactNode;
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useAppRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (/^https?:\/\//i.test(to)) return;
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
