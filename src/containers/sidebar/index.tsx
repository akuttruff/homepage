import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useMediaQuery from '../../components/hooks/useMediaQuery';
import SocialLinks from '../../components/sidebar/social-links';
import Routes from '../../components/sidebar/routes';
import { routes, socialLinks } from '../../data';
import { DESKTOP_MIN_WIDTH, DESKTOP_QUERY } from '../../components/breakpoints';

export { DESKTOP_MIN_WIDTH };

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" className="bi bi-x-lg" viewBox="0 0 16 16" aria-hidden="true">
    <path fillRule="evenodd" d="M13.854 2.146a.5.5 0 0 1 0 .708l-11 11a.5.5 0 0 1-.708-.708l11-11a.5.5 0 0 1 .708 0Z" />
    <path fillRule="evenodd" d="M2.146 2.146a.5.5 0 0 0 0 .708l11 11a.5.5 0 0 0 .708-.708l-11-11a.5.5 0 0 0-.708 0Z" />
  </svg>
);

const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="45" height="45" fill="currentColor" className="bi bi-list" viewBox="0 0 16 16" aria-hidden="true">
    <path fillRule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5zm0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5z" />
  </svg>
);

interface HamburgerProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Hamburger = ({ isOpen, setIsOpen }: HamburgerProps) => {
  const headerRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    // A click anywhere closes the menu, on it or off it, except on a link to another page. That leaves it open: each
    // page draws its own header, so the new page arrives with a closed menu. Closing it here would paint the last
    // page without the menu before the new page appears.
    const onClick = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.('a');
      if (link && headerRef.current?.contains(link) && link.getAttribute('aria-current') !== 'page') return;
      setIsOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    // The open menu covers the page, so it closes when the keyboard moves on to something underneath it.
    const onFocusIn = (event: FocusEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    window.addEventListener('click', onClick);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('focusin', onFocusIn);
    return () => {
      window.removeEventListener('click', onClick);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('focusin', onFocusIn);
    };
  }, [isOpen, setIsOpen]);

  return (
    <header ref={headerRef} className="hamburger">
      <p className="bio">Amie Kuttruff</p>
      {/* The stylesheet stretches the button's tap area across the whole bar, so a tap on the name works too. */}
      <button
        ref={buttonRef}
        type="button"
        className="menu-button"
        aria-label="Menu"
        aria-expanded={isOpen}
        aria-controls="site-menu"
        onClick={(event) => {
          // Kept from the window's listener above, which would close the menu again.
          event.stopPropagation();
          setIsOpen(!isOpen);
        }}
      >
        {isOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      {isOpen && (
        <div id="site-menu" className="menu">
          <Routes routes={routes} />
          <SocialLinks socialLinks={socialLinks} />
        </div>
      )}
    </header>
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
        <p className="name"><Link to="/home">Amie Kuttruff</Link></p>
        <p className="bio">Software engineer, violinist, knitter.</p>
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
