import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { placeholderStyle, useArrived } from '../components/photo';

/** A row of images that appear together, as a Knitting row's photos do. */
const Row = ({ srcs }: { srcs: string[] }) => {
  const [arrived, loadProps] = useArrived();
  const shown = srcs.every((src) => arrived(src));
  return (
    <div>
      {srcs.map((src) => (
        <img key={src} src={src} alt={src} className={shown ? 'photo-fade is-shown' : 'photo-fade'} {...loadProps(src)} />
      ))}
    </div>
  );
};

describe('useArrived', () => {
  it('shows a row only once every image in it has arrived', () => {
    render(<Row srcs={['a.webp', 'b.webp', 'c.webp']} />);
    const images = screen.getAllByRole('img');

    fireEvent.load(images[0]);
    fireEvent.load(images[2]);
    images.forEach((img) => expect(img).not.toHaveClass('is-shown'));

    fireEvent.load(images[1]);
    images.forEach((img) => expect(img).toHaveClass('is-shown'));
  });

  it('counts an image that fails to load as arrived, so the rest of its row still shows', () => {
    render(<Row srcs={['d.webp', 'missing.webp']} />);
    const [first, missing] = screen.getAllByRole('img');

    fireEvent.load(first);
    fireEvent.error(missing);
    expect(first).toHaveClass('is-shown');
  });

  it('shows an image that arrived on an earlier visit from the start, so it does not fade in again', () => {
    const { unmount } = render(<Row srcs={['e.webp']} />);
    fireEvent.load(screen.getByRole('img'));
    unmount();

    render(<Row srcs={['e.webp']} />);
    expect(screen.getByRole('img')).toHaveClass('is-shown');
  });
});

describe('placeholderStyle', () => {
  it('finds a photo\'s placeholder by its file name, in development and in a build', () => {
    expect(placeholderStyle('/src/img/violin.webp')?.backgroundImage).toMatch(/^url\("data:image\/svg\+xml/);
    expect(placeholderStyle('/static/violin-C9kf7qd7.webp')?.backgroundImage).toMatch(/^url\("data:image\/svg\+xml/);
    expect(placeholderStyle('/static/darkwater-4-4Gg4BUYD.webp', '50% 25%')?.backgroundPosition).toBe('50% 25%');
  });

  it('gives no placeholder for an image without one, such as a logo', () => {
    expect(placeholderStyle('/static/zendesk-logo-AbCd1234.webp')).toBeUndefined();
  });
});
