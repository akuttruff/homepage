import React from 'react';
import { flushSync } from 'react-dom';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

export interface RouteType {
  link: string;
  title: string;
}

interface RouteProps {
  route: RouteType;
}

/**
 * Whether a click should follow the link with a cross-fade: a plain click to another page, in a browser that can
 * fade between views, for someone who has not asked for less motion. Any other click (opening in a new tab, say)
 * is left to the link as usual.
 */
const shouldFade = (event: React.MouseEvent<HTMLAnchorElement>, isCurrentPage: boolean): boolean => (
  !isCurrentPage
  && typeof document.startViewTransition === 'function'
  && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  && event.button === 0
  && !event.metaKey && !event.altKey && !event.ctrlKey && !event.shiftKey
);

/** The longest the old page holds while the new page's photos decode, so a slow photo never stalls a tap. */
const DECODE_WAIT_MS = 300;

/**
 * Resolves once the photos on the page are decoded and ready to draw, or after DECODE_WAIT_MS. A photo that has not
 * been decoded paints nothing for a moment, so fading to it straight away would flicker: the old page's photo fades
 * out, the new one's place shows empty, then the photo pops in. Lazy photos further down the page are not waited on.
 */
const photosDecoded = (): Promise<unknown> => {
  const decodes = Array.from(document.querySelectorAll<HTMLImageElement>('img:not([loading="lazy"])'))
    .map((img) => img.decode().catch(() => undefined));
  return Promise.race([
    Promise.all(decodes),
    new Promise((resolve) => { setTimeout(resolve, DECODE_WAIT_MS); }),
  ]);
};

const Route = ({ route }: RouteProps) => {
  const { link, title } = route;
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // The browser takes a picture of the page as it stands, the new page renders in full (flushSync), and once its
  // photos are ready the browser cross-fades from the picture to it. The open phone menu is in the picture and gone
  // from the new page. Until the fade starts, the picture stays on screen.
  const onClick = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    if (!shouldFade(event, pathname === link)) {
      return;
    }
    event.preventDefault();
    document.startViewTransition(() => {
      flushSync(() => {
        void navigate(link);
      });
      return photosDecoded();
    });
  };

  return (
    <li className="route">
      <NavLink
        to={link}
        onClick={onClick}
        className={({ isActive }) => (isActive ? 'anchor-styles active' : 'anchor-styles')}
      >
        {title}
      </NavLink>
    </li>
  );
};

export default Route;
