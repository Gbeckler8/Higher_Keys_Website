import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * React Router doesn't reset scroll position on navigation like a full page
 * load would — except when the URL carries a hash (e.g. `/#about`), in which
 * case we jump to that section instead of forcing the top. This matters for
 * cross-page anchor links (like Nav's "About" link from /members): the
 * browser's own scroll-to-fragment fires before React has rendered the
 * target element, so it silently fails and we have to redo it ourselves.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}
