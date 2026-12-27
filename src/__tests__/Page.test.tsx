import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import Page from '../components/page';
import ScrollToTop from '../components/scroll-to-top';
import SocialLinks from '../components/sidebar/social-links';

jest.mock('../containers/sidebar', () => () => null);

const renderPages = () => render(
  <MemoryRouter initialEntries={['/one']} useTransitions={false}>
    <ScrollToTop />
    <Routes>
      <Route path="/one" element={<div key="one"><Page title="One"><Link to="/two">Go to two</Link></Page></div>} />
      <Route path="/two" element={<div key="two"><Page title="Two">The second page</Page></div>} />
    </Routes>
  </MemoryRouter>,
);

describe('Page', () => {
  beforeAll(() => { window.scrollTo = jest.fn(); });

  it('titles the browser tab and leaves focus alone on the first page', () => {
    renderPages();
    expect(document.title).toBe('Amie Kuttruff – One');
    expect(document.body).toHaveFocus();
  });

  it('starts with a link past the menu to the content', async () => {
    renderPages();
    await userEvent.setup().tab();
    const skip = screen.getByRole('link', { name: 'Skip to content' });
    expect(skip).toHaveFocus();
    expect(skip).toHaveAttribute('href', `#${screen.getByRole('main').id}`);
  });

  it('retitles the tab and moves focus to the new content when a link is followed', async () => {
    renderPages();
    await userEvent.setup().click(screen.getByText('Go to two'));
    expect(document.title).toBe('Amie Kuttruff – Two');
    expect(screen.getByRole('main', { name: 'Two' })).toHaveFocus();
  });
});

describe('SocialLinks', () => {
  it('names a link that shows only an icon', () => {
    render(<SocialLinks socialLinks={[{ url: 'https://github.com/user', label: 'GitHub', icon: <svg /> }]} />);
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
  });
});
