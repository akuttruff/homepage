import { useLayoutEffect } from 'react';
import Sidebar from '../containers/sidebar';

interface PageProps {
  /** Names the page in the browser tab, and to a screen reader when a link leads here. */
  title: string;
  children: React.ReactNode;
}

/** What every page shares: a link past the menu for keyboards, the header, and the page's own content in <main>. */
const Page = ({ title, children }: PageProps): React.JSX.Element => {
  useLayoutEffect(() => {
    document.title = `Amie Kuttruff – ${title}`;
  }, [title]);

  return (
    <div>
      <a className="skip-link" href="#main">Skip to content</a>
      <Sidebar />
      {/* Focusable by script, so ScrollToTop can move the keyboard here when a link opens the page. */}
      <main id="main" className="content" tabIndex={-1} aria-label={title}>
        {children}
      </main>
    </div>
  );
};

export default Page;
