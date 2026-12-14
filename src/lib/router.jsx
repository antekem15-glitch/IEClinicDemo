import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

const RouterContext = createContext({
  pathname: '/',
  search: '',
  hash: '',
  navigate: () => {},
});

function readLocation(initialPath) {
  if (typeof window === 'undefined') {
    const raw = initialPath || '/';
    const normalized = raw.length > 1 && raw.endsWith('/') ? raw.slice(0, -1) : raw;
    return { pathname: normalized, search: '', hash: '' };
  }
  const rawPath = window.location.pathname || '/';
  const normalized = rawPath.length > 1 && rawPath.endsWith('/') ? rawPath.slice(0, -1) : rawPath;
  return {
    pathname: normalized,
    search: '',
    hash: window.location.hash || '',
  };
}

function scrollToHashOrTop(hash) {
  if (typeof window === 'undefined') {
    return;
  }
  if (hash && hash.length > 1) {
    const id = hash.slice(1);
    const attemptScroll = (triesLeft) => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (triesLeft > 0) {
        window.setTimeout(() => attemptScroll(triesLeft - 1), 60);
      }
    };
    window.requestAnimationFrame(() => attemptScroll(8));
    return;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function RouterProvider({ children, initialPath }) {
  const [loc, setLoc] = useState(() => readLocation(initialPath));

  useEffect(() => {
    if (window.location.search) {
      setLoc((prev) => ({
        ...prev,
        search: window.location.search || '',
      }));
    }
    const onPopState = () => {
      const next = {
        ...readLocation(),
        search: window.location.search || '',
      };
      setLoc(next);
      scrollToHashOrTop(next.hash);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to) => {
    if (typeof window === 'undefined') {
      return;
    }
    const url = new URL(to, window.location.origin);
    const nextPath =
      url.pathname.length > 1 && url.pathname.endsWith('/')
        ? url.pathname.slice(0, -1)
        : url.pathname;
    const targetHref = `${nextPath}${url.search}${url.hash}`;
    const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (targetHref !== currentHref) {
      window.history.pushState({}, '', targetHref);
    }
    setLoc({ pathname: nextPath, search: url.search, hash: url.hash });
    scrollToHashOrTop(url.hash);
  }, []);

  return (
    <RouterContext.Provider value={{ ...loc, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function Link({ href, onClick, children, ...rest }) {
  const { navigate } = useRouter();

  const handleClick = (event) => {
    if (onClick) {
      onClick(event);
    }
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    if (typeof href === 'string' && href.startsWith('/')) {
      event.preventDefault();
      navigate(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
