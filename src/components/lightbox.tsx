import type React from 'react';
import { useEffect, useRef } from 'react';

export interface LightboxPhotoType {
  src: string;
  alt: string;
}

interface LightboxProps {
  photos: LightboxPhotoType[];
  /** The photo showing, or null when the lightbox is closed. */
  index: number | null;
  onIndex: (index: number) => void;
  onClose: () => void;
}

/** How far, in pixels, a finger has to travel sideways for a swipe to change the photo. */
const SWIPE_DISTANCE = 50;

/**
 * A photo shown as large as the screen allows, over the page. It closes on Escape, on the ×, or on a
 * click or tap outside the photo; arrows, arrow keys and swipes step through its set.
 */
const Lightbox = ({
  photos, index, onIndex, onClose,
}: LightboxProps): React.JSX.Element => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const touchStartX = useRef<number | null>(null);
  const open = index !== null;
  const photo = open ? photos[index] : null;
  const many = photos.length > 1;

  const step = (by: number): void => {
    if (index === null) return;
    onIndex((index + by + photos.length) % photos.length);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
    // The page behind stays put while a photo is open.
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return (): void => { document.documentElement.style.overflow = ''; };
  }, [open]);

  const onKeyDown = (event: React.KeyboardEvent): void => {
    if (event.key === 'ArrowRight') step(1);
    if (event.key === 'ArrowLeft') step(-1);
  };

  const onTouchEnd = (event: React.TouchEvent): void => {
    const start = touchStartX.current;
    touchStartX.current = null;
    if (start === null || !many) return;
    const distance = event.changedTouches[0].clientX - start;
    if (Math.abs(distance) >= SWIPE_DISTANCE) step(distance < 0 ? 1 : -1);
  };

  return (
    // The dialog itself is the dark backdrop: a click that lands on it, not on the photo or a
    // button, closes it. Escape is the keyboard's way out, which the dialog handles on its own.
    // eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/click-events-have-key-events
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={photo?.alt ?? 'Photo'}
      onClose={onClose}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
      onKeyDown={onKeyDown}
      onTouchStart={(event) => { touchStartX.current = event.touches[0].clientX; }}
      onTouchEnd={onTouchEnd}
    >
      {photo && (
        <>
          <figure className="lightbox-figure">
            <img src={photo.src} alt={photo.alt} />
            <figcaption>{photo.alt}</figcaption>
          </figure>
          <button type="button" className="lightbox-close" aria-label="Close" onClick={onClose}>×</button>
          {many && (
            <>
              <button type="button" className="lightbox-step lightbox-prev" aria-label="Previous photo" onClick={() => step(-1)}>‹</button>
              <button type="button" className="lightbox-step lightbox-next" aria-label="Next photo" onClick={() => step(1)}>›</button>
            </>
          )}
        </>
      )}
    </dialog>
  );
};

export default Lightbox;
