import { useLayoutEffect, useRef } from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router-dom';

/**
 * A new page opens at its top. Moving between pages here swaps the content in place, so the
 * window would otherwise keep the last page's scroll. Back and Forward are left alone: there the
 * browser puts you back where you were. It scrolls before the browser paints, so the new page never shows for a
 * frame at the old page's scroll.
 *
 * The swap also removes the link that had the keyboard's focus, so focus moves to the new page's content, which has
 * a screen reader announce the page. The first page of a visit, and a redirect from an old address, leave focus alone.
 */
const ScrollToTop = (): null => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const lastPathname = useRef(pathname);

  useLayoutEffect(() => {
    if (navigationType !== NavigationType.Pop) {
      window.scrollTo(0, 0);
    }
    if (pathname !== lastPathname.current && navigationType !== NavigationType.Replace) {
      document.getElementById('main')?.focus({ preventScroll: true });
    }
    lastPathname.current = pathname;
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;
