import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import Route from '../components/sidebar/route';

describe('Route', () => {
  it('renders a link with the correct title and to attribute', () => {
    const route = { link: '/work', title: 'Work' };

    render(
      <MemoryRouter>
        <Route route={route} />
      </MemoryRouter>
    );

    const linkElement = screen.getByRole('link', { name: /work/i });
    expect(linkElement).toBeInTheDocument();
    expect(linkElement).toHaveAttribute('href', '/work');
  });

  it('applies the anchor-styles class to the link', () => {
    const route = { link: '/music', title: 'Music' };

    render(
      <MemoryRouter>
        <Route route={route} />
      </MemoryRouter>
    );

    const linkElement = screen.getByRole('link', { name: /music/i });
    expect(linkElement).toHaveClass('anchor-styles');
  });

  it('applies the route class to the list item', () => {
    const route = { link: '/talks', title: 'Talks' };

    render(
      <MemoryRouter>
        <Route route={route} />
      </MemoryRouter>
    );

    const listItemElement = screen.getByRole('listitem');
    expect(listItemElement).toHaveClass('route');
  });

  describe('cross-fade between pages', () => {
    const Where = () => <span data-testid="where">{useLocation().pathname}</span>;
    let startViewTransition: jest.Mock;

    const renderAt = (path: string, link: string) => render(
      <MemoryRouter initialEntries={[path]}>
        <Route route={{ link, title: 'Go' }} />
        <Where />
      </MemoryRouter>
    );

    beforeEach(() => {
      startViewTransition = jest.fn((update: () => void) => update());
      (document as unknown as { startViewTransition: unknown }).startViewTransition = startViewTransition;
      (window as unknown as { matchMedia: unknown }).matchMedia = () => ({ matches: false });
    });

    afterEach(() => {
      delete (document as unknown as { startViewTransition?: unknown }).startViewTransition;
    });

    it('fades to another page, rendering it inside the transition', () => {
      renderAt('/home', '/work');
      fireEvent.click(screen.getByRole('link', { name: 'Go' }));
      expect(startViewTransition).toHaveBeenCalledTimes(1);
      expect(screen.getByTestId('where')).toHaveTextContent('/work');
    });

    describe('waiting for the new page\'s photos', () => {
      let finishDecode: () => void;
      const realDecode = HTMLImageElement.prototype.decode;

      beforeEach(() => {
        jest.useFakeTimers();
        HTMLImageElement.prototype.decode = jest.fn(() => new Promise<void>((resolve) => { finishDecode = resolve; }));
      });

      afterEach(() => {
        jest.useRealTimers();
        HTMLImageElement.prototype.decode = realDecode;
      });

      /** Follows the link with a photo on the page, and reports whether the fade may begin yet. */
      const followWithPhoto = () => {
        let fadeMayBegin = false;
        startViewTransition.mockImplementation((update: () => Promise<unknown>) => {
          void update().then(() => { fadeMayBegin = true; });
        });
        render(
          <MemoryRouter initialEntries={['/home']}>
            <Route route={{ link: '/work', title: 'Go' }} />
            <img src="photo.webp" alt="" />
          </MemoryRouter>
        );
        fireEvent.click(screen.getByRole('link', { name: 'Go' }));
        return () => fadeMayBegin;
      };

      it('holds the fade until the photos are decoded', async () => {
        const fadeMayBegin = followWithPhoto();
        await Promise.resolve();
        expect(fadeMayBegin()).toBe(false);

        finishDecode();
        await jest.advanceTimersByTimeAsync(0);
        expect(fadeMayBegin()).toBe(true);
      });

      it('fades anyway after a short wait, so a slow photo never stalls the tap', async () => {
        const fadeMayBegin = followWithPhoto();
        await jest.advanceTimersByTimeAsync(299);
        expect(fadeMayBegin()).toBe(false);

        await jest.advanceTimersByTimeAsync(1);
        expect(fadeMayBegin()).toBe(true);
      });
    });

    it('does not fade when the link is to the current page', () => {
      renderAt('/work', '/work');
      fireEvent.click(screen.getByRole('link', { name: 'Go' }));
      expect(startViewTransition).not.toHaveBeenCalled();
    });

    it('leaves a modified click (a new tab, say) to the browser', () => {
      renderAt('/home', '/work');
      fireEvent.click(screen.getByRole('link', { name: 'Go' }), { metaKey: true });
      expect(startViewTransition).not.toHaveBeenCalled();
    });

    it('does not fade for someone who prefers less motion', () => {
      (window as unknown as { matchMedia: unknown }).matchMedia = () => ({ matches: true });
      renderAt('/home', '/work');
      fireEvent.click(screen.getByRole('link', { name: 'Go' }));
      expect(startViewTransition).not.toHaveBeenCalled();
      expect(screen.getByTestId('where')).toHaveTextContent('/work');
    });

    it('navigates as usual where the browser cannot fade', () => {
      delete (document as unknown as { startViewTransition?: unknown }).startViewTransition;
      renderAt('/home', '/work');
      fireEvent.click(screen.getByRole('link', { name: 'Go' }));
      expect(screen.getByTestId('where')).toHaveTextContent('/work');
    });
  });
});
