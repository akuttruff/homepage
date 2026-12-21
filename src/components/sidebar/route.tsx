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

const Route = ({ route }: RouteProps) => {
  const { link, title } = route;
  const { pathname } = useLocation();
  const navigate = useNavigate();

  // The browser takes a picture of the page as it stands, the new page renders in full (flushSync), and the
  // browser cross-fades from the picture to it. The open phone menu is in the picture and gone from the new page.
  const onClick = (event: React.MouseEvent<HTMLAnchorElement>): void => {
    if (!shouldFade(event, pathname === link)) {
      return;
    }
    event.preventDefault();
    document.startViewTransition(() => {
      flushSync(() => {
        void navigate(link);
      });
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
