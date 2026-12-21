import type React from 'react';
import { useCallback, useState } from 'react';
import placeholders from '../img/placeholders';

/**
 * The placeholder for a photo, by its URL: the file's name, less the hash a build adds ("violin-B5QQI6yo.webp"),
 * names it in placeholders.ts. A photo with none (a logo, say) gets undefined, and simply fades in.
 */
const placeholderFor = (src: string): [number, number, string] | undefined => {
  const name = (src.split('/').pop() ?? '').replace(/\.webp$/, '');
  return placeholders[name] ?? placeholders[name.slice(0, -9)];
};

/**
 * Style for the box a photo sits in: its tiny copy, blurred and stretched to fill the box, as the box's background.
 * The blur runs inside an SVG, so its soft edges stay inside the box rather than fading out at the sides.
 * `focus` is the photo's CSS object-position, so the blurred copy is cropped the same way as the photo.
 */
export const placeholderStyle = (src: string, focus?: string): React.CSSProperties | undefined => {
  const placeholder = placeholderFor(src);
  if (!placeholder) {
    return undefined;
  }
  const [width, height, data] = placeholder;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">`
    + '<filter id="b" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="1"/>'
    + '<feComponentTransfer><feFuncA type="discrete" tableValues="1 1"/></feComponentTransfer></filter>'
    + `<image filter="url(#b)" width="${width}" height="${height}" href="data:image/webp;base64,${data}"/></svg>`;
  return {
    backgroundImage: `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`,
    backgroundSize: 'cover',
    backgroundPosition: focus ?? 'center',
    backgroundRepeat: 'no-repeat',
  };
};

/** What an image needs to report that it has arrived: whether it loaded, or failed, so the page never waits on it forever. */
export interface LoadProps {
  ref: (img: HTMLImageElement | null) => void;
  onLoad: () => void;
  onError: () => void;
}

/**
 * Every image that has arrived since the site opened. A page mounts afresh each time you go to it, so without this
 * its photos would start blurred and fade in again on every visit, even with the files in the browser's cache.
 */
const arrivedBefore = new Set<string>();

/**
 * Whether each of a group of images has arrived, by key, so a group (a Knitting row) can appear all at once.
 * An image already in the browser's cache may finish before React listens for it; the ref catches that case.
 * One that arrived on an earlier visit to the page shows from the start, with no fade.
 */
export const useArrived = (): [(key: string) => boolean, (key: string) => LoadProps] => {
  const [arrived, setArrived] = useState<Record<string, true>>({});
  const mark = useCallback((key: string) => {
    arrivedBefore.add(key);
    setArrived((current) => (current[key] ? current : { ...current, [key]: true }));
  }, []);
  const has = (key: string) => Boolean(arrived[key]) || arrivedBefore.has(key);
  const props = (key: string): LoadProps => ({
    ref: (img) => {
      if (img?.complete && img.naturalWidth > 0) {
        mark(key);
      }
    },
    onLoad: () => mark(key),
    onError: () => mark(key),
  });
  return [has, props];
};
