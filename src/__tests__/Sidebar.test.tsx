import React from 'react';
import { render, screen, act } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Sidebar, { DesktopSidebar, Hamburger, DESKTOP_MIN_WIDTH } from '../containers/sidebar/index';

// Mock the child components
interface MockRoute {
  link: string;
  title: string;
}

interface MockSocialLink {
  url: string;
  icon: React.ReactNode;
}

jest.mock('../components/sidebar/routes', () => ({ routes }: { routes: MockRoute[] }) => (
  <div data-testid="mock-routes">Routes</div>
));
jest.mock('../components/sidebar/social-links', () => ({ socialLinks }: { socialLinks: MockSocialLink[] }) => (
  <div data-testid="mock-social-links">SocialLinks</div>
));
jest.mock('../data', () => ({
  routes: [{ link: '/work', title: 'Work' }],
  socialLinks: [{ url: 'https://github.com', label: 'GitHub', icon: <span>GitHub</span> }],
}));

/** Stands in for window.matchMedia at a given window width, and tells listeners when the width changes. */
let viewportWidth = 1024;
const mediaListeners = new Set<() => void>();
const setViewportWidth = (width: number) => {
  viewportWidth = width;
  mediaListeners.forEach((listener) => listener());
};
beforeAll(() => {
  (window as unknown as { matchMedia: unknown }).matchMedia = (query: string) => ({
    get matches() {
      const min = Number(/min-width:\s*(\d+)px/.exec(query)?.[1] ?? 0);
      return viewportWidth >= min;
    },
    addEventListener: (_: string, listener: () => void) => mediaListeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => mediaListeners.delete(listener),
  });
});

describe('Sidebar', () => {
  describe('Desktop mode (width >= DESKTOP_MIN_WIDTH)', () => {
    beforeAll(() => {
      setViewportWidth(1024);
    });

    it('renders the DesktopSidebar at desktop widths', () => {
      render(<MemoryRouter><Sidebar /></MemoryRouter>);

      // Desktop sidebar should have the sidebar class
      expect(document.querySelector('.site-header')).toBeInTheDocument();
      expect(screen.getByText('Software engineer, violinist, knitter.')).toBeInTheDocument();
    });

    it('does not render the hamburger menu at desktop widths', () => {
      render(<MemoryRouter><Sidebar /></MemoryRouter>);

      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('Mobile mode (width < DESKTOP_MIN_WIDTH)', () => {
    beforeAll(() => {
      setViewportWidth(500);
    });

    it('renders the Hamburger component at mobile widths', () => {
      render(<MemoryRouter><Sidebar /></MemoryRouter>);

      expect(screen.getByRole('button')).toBeInTheDocument();
    });

    it('does not render the desktop sidebar at mobile widths', () => {
      render(<MemoryRouter><Sidebar /></MemoryRouter>);

      expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
    });
  });

  describe('responsive behavior', () => {
    it('switches to the sidebar when the window grows past the breakpoint', () => {
      setViewportWidth(500);

      render(<MemoryRouter><Sidebar /></MemoryRouter>);

      // Should show hamburger initially
      expect(screen.getByRole('button')).toBeInTheDocument();

      act(() => setViewportWidth(1024));

      // Should show desktop sidebar now
      expect(document.querySelector('.site-header')).toBeInTheDocument();
    });
  });

  it('shows the hamburger on a phone even when the zoomed-out page reports a desktop innerWidth', () => {
    setViewportWidth(390);
    Object.defineProperty(window, 'innerWidth', { writable: true, configurable: true, value: 980 });

    render(<MemoryRouter><Sidebar /></MemoryRouter>);

    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(document.querySelector('.site-header')).not.toBeInTheDocument();
  });
});

describe('DESKTOP_MIN_WIDTH', () => {
  it('is set to 913', () => {
    expect(DESKTOP_MIN_WIDTH).toBe(913);
  });
});
