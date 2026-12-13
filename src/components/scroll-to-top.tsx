import { useEffect } from 'react';
import { NavigationType, useLocation, useNavigationType } from 'react-router-dom';

/**
 * A new page opens at its top. Moving between pages here swaps the content in place, so the
 * window would otherwise keep the last page's scroll. Back and Forward are left alone: there the
 * browser puts you back where you were.
 */
const ScrollToTop = (): null => {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (navigationType !== NavigationType.Pop) {
      window.scrollTo(0, 0);
    }
  }, [pathname, navigationType]);

  return null;
};

export default ScrollToTop;
