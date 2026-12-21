import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';

// Mock all dependencies before importing
interface MockRoute {
  link: string;
  title: string;
}

interface MockSocialLink {
  url: string;
  icon: React.ReactNode;
}

jest.mock('../components/sidebar/routes', () => ({ routes }: { routes: MockRoute[] }) => (
  <div data-testid="mock-routes">
    <a href="/work">Work</a>
    <a href="/home" aria-current="page">Home</a>
  </div>
));
jest.mock('../components/sidebar/social-links', () => ({ socialLinks }: { socialLinks: MockSocialLink[] }) => (
  <div data-testid="mock-social-links">SocialLinks</div>
));
jest.mock('../data', () => ({
  routes: [{ link: '/work', title: 'Work' }],
  socialLinks: [{ url: 'https://github.com', icon: <span>GitHub</span> }],
}));

// Import the Sidebar component which contains Hamburger
import Sidebar from '../containers/sidebar/index';

describe('Sidebar (Hamburger mode)', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (window as unknown as { matchMedia: unknown }).matchMedia = () => ({
      matches: false,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    });
  });

  it('renders the hamburger menu button initially', () => {
    render(<Sidebar />);
    // The hamburger component has role="button" on the div
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('displays the menu icon when closed', () => {
    render(<Sidebar />);
    // The MenuIcon has bi-list class
    const iconContainer = document.querySelector('.bi');
    expect(iconContainer).toBeInTheDocument();
  });

  it('displays the close icon when open', () => {
    render(<Sidebar />);
    // Click to open
    fireEvent.click(screen.getByRole('button'));
    // The CloseIcon has bi-x-lg class
    const closeIcon = document.querySelector('.bi-x-lg');
    expect(closeIcon).toBeInTheDocument();
  });

  it('toggles menu visibility on click', () => {
    render(<Sidebar />);
    // Initially, the menu should not be in the document
    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();

    // Click to open
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('mock-routes')).toBeInTheDocument();
    expect(screen.getByTestId('mock-social-links')).toBeInTheDocument();

    // Click to close
    fireEvent.click(screen.getByRole('button'));
    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();
  });

  it('closes when clicking outside the menu', () => {
    render(<Sidebar />);
    // Open the menu
    fireEvent.click(screen.getByRole('button'));
    expect(screen.getByTestId('mock-routes')).toBeInTheDocument();

    // Click outside to close
    fireEvent.click(document.body);
    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();
  });

  it('handles Enter key press to toggle menu', () => {
    render(<Sidebar />);
    const button = screen.getByRole('button');

    // Open with Enter
    fireEvent.keyUp(button, { key: 'Enter', code: 'Enter' });

    // The menu should now be open
    expect(screen.getByTestId('mock-routes')).toBeInTheDocument();

    // Close with Enter
    fireEvent.keyUp(button, { key: 'Enter', code: 'Enter' });

    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();
  });

  it('handles Space key press to toggle menu', () => {
    render(<Sidebar />);
    const button = screen.getByRole('button');

    // Open with Space
    fireEvent.keyUp(button, { key: ' ', code: 'Space' });

    // The menu should now be open
    expect(screen.getByTestId('mock-routes')).toBeInTheDocument();

    // Close with Space
    fireEvent.keyUp(button, { key: ' ', code: 'Space' });

    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();
  });

  it('shows the user name in the hamburger button', () => {
    render(<Sidebar />);
    expect(screen.getByText('Amie Kuttruff')).toBeInTheDocument();
  });

  it('applies the hamburger class to the container', () => {
    render(<Sidebar />);
    expect(document.querySelector('.hamburger')).toBeInTheDocument();
  });

  it('stays open when a link to another page is tapped, so the new page replaces it with no gap', () => {
    render(<Sidebar />);
    fireEvent.click(screen.getByRole('button'));

    fireEvent.click(screen.getByText('Work'));
    expect(screen.getByTestId('mock-routes')).toBeInTheDocument();
  });

  it('closes when the link to the current page is tapped', () => {
    render(<Sidebar />);
    fireEvent.click(screen.getByRole('button'));

    fireEvent.click(screen.getByText('Home'));
    expect(screen.queryByTestId('mock-routes')).not.toBeInTheDocument();
  });
});
