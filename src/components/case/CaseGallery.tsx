'use client';

import { useRef, useState, type MouseEvent } from 'react';
import styles from './case.module.css';

type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export function CaseGallery({ images }: { images: readonly GalleryImage[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  const image = images[index];
  const canBrowse = images.length > 1;

  function open(event: MouseEvent<HTMLAnchorElement>, position: number) {
    const dialog = dialogRef.current;
    if (!dialog?.showModal || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    triggerRef.current = event.currentTarget;
    setIndex(position);
    dialog.showModal();
    closeRef.current?.focus();
  }

  function move(offset: number) {
    setIndex(current => (current + offset + images.length) % images.length);
  }

  return (
    <>
      <div className={styles.gallery}>
        {images.map((item, position) => (
          <figure key={item.src}>
            <a href={item.src} onClick={event => open(event, position)} aria-label={`Ampliar imagem: ${item.caption}`}>
              {/* Static export uses pre-optimized source images. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.src} width={item.width} height={item.height} alt={item.alt} loading="lazy" decoding="async" />
            </a>
            <figcaption>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
      <dialog
        ref={dialogRef}
        className={styles.dialog}
        aria-label="Galeria do projeto"
        onClose={() => triggerRef.current?.focus()}
        onKeyDown={event => {
          if (!canBrowse) return;
          if (event.key === 'ArrowLeft') {
            event.preventDefault();
            move(-1);
          }
          if (event.key === 'ArrowRight') {
            event.preventDefault();
            move(1);
          }
        }}
      >
        <div className={styles.dialogControls}>
          <div className={styles.dialogNavigation}>
            {canBrowse && (
              <>
                <button type="button" onClick={() => move(-1)} aria-label="Imagem anterior">←</button>
                <button type="button" onClick={() => move(1)} aria-label="Próxima imagem">→</button>
              </>
            )}
          </div>
          <form method="dialog">
            <button type="submit" ref={closeRef}>Fechar</button>
          </form>
        </div>
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} width={image.width} height={image.height} alt={image.alt} loading="lazy" />
          <figcaption aria-live="polite">{index + 1} de {images.length} · {image.caption}</figcaption>
        </figure>
      </dialog>
    </>
  );
}
