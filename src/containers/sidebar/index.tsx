import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useMediaQuery from '../../components/hooks/useMediaQuery';
import SocialLinks from '../../components/sidebar/social-links';
import Routes from '../../components/sidebar/routes';
import { routes, socialLinks } from '../../data';
import { DESKTOP_MIN_WIDTH, DESKTOP_QUERY } from '../../components/breakpoints';

export { DESKTOP_MIN_WIDTH };

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M13.854 2.146a.5.5 0 0 1 0 .708l-11 11a.5.5 0 0 1-.708-.708l11-11a.5.5 0 0 1 .708 0Z" />
    <path fillRule="evenodd" d="M2.146 2.146a.5.5 0 0 0 0 .708l11 11a.5.5 0 0 0 .708-.708l-11-11a.5.5 0 0 0-.708 0Z" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16">
    <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
  </svg>
);

interface HamburgerProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Hamburger = ({ isOpen, setIsOpen }: HamburgerProps) => {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (event: MouseEvent) => {
      if (isOpen && !menuRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener('click', handler as EventListener);
    }
    return () => window.removeEventListener('click', handler as EventListener);
  }, [isOpen]);

  const toggleMenuState = (e: React.MouseEvent | React.KeyboardEvent) => {
    e.stopPropagation();
    // A tap on a link to another page leaves the menu open: each page draws its own header, so the new page arrives
    // with a closed menu. Closing it here would paint the last page without the menu before the new page appears.
    const link = (e.target as Element).closest('a');
    if (link && menuRef.current?.contains(link) && link.getAttribute('aria-current') !== 'page') {
      return;
    }
    setIsOpen(!isOpen);
  };

  return (
    <div
      ref={menuRef}
      className="hamburger"
      onClick={toggleMenuState}
      onKeyUp={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }
      }}
      role="button"
      tabIndex={0}
    >
      <h2 className="bio">Amie Kuttruff</h2>

      {isOpen ? <CloseIcon /> : <MenuIcon />}
      { isOpen ? (
        <div className="menu">
          <Routes routes={routes} />
          <SocialLinks socialLinks={socialLinks} />
        </div>
      ) : null }
    </div>
  );
};

/**
 * On wide screens, a light header across the top: the name and tagline on the left, and on the right one row of
 * page links ending in the GitHub and LinkedIn icons. Its edges line up with the text column below.
 */
const DesktopSidebar = () => (
  <div className="site-header">
    <header className="site-header-inner">
      <div className="site-title">
        <h1 className="name"><Link to="/home">Amie Kuttruff</Link></h1>
        <h2 className="bio">Software engineer, violinist, knitter.</h2>
      </div>
      <div className="site-nav">
        <Routes routes={routes} />
        <div className="site-social">
          <SocialLinks socialLinks={socialLinks} />
        </div>
      </div>
    </header>
  </div>
);

/**
 * The top header on wide screens and the hamburger menu on narrow ones. It asks the same media query as the
 * stylesheet, because window.innerWidth grows when a phone's page is zoomed out and would draw the desktop
 * menu under phone styles.
 */
const Sidebar = (): React.JSX.Element => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const isDesktop = useMediaQuery(DESKTOP_QUERY);

  if (isDesktop) {
    return <DesktopSidebar />;
  }

  return <Hamburger isOpen={isOpen} setIsOpen={setIsOpen} />;
};

export { Hamburger, DesktopSidebar };
export default Sidebar;
