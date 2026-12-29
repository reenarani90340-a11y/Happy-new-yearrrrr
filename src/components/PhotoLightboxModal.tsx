import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Heart, ImageOff, X } from 'lucide-react';
import type { GalleryMediaItem, HeroPhoto } from '../data/giftData';
import { MemoryImage } from './MemoryImage';

interface PhotoLightboxModalProps {
  galleryItem: GalleryMediaItem | null;
  galleryIndex: number | null;
  totalGalleryItems: number;
  heroPhoto: HeroPhoto | null;
  isLiked: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleLike: (mediaId: number) => void;
}

export function PhotoLightboxModal({
  galleryItem,
  galleryIndex,
  totalGalleryItems,
  heroPhoto,
  isLiked,
  onClose,
  onPrev,
  onNext,
  onToggleLike,
}: PhotoLightboxModalProps) {
  const [mediaFailed, setMediaFailed] = useState(false);
  const isOpen = galleryItem !== null || heroPhoto !== null;

  useEffect(() => {
    setMediaFailed(false);
  }, [galleryItem?.src, heroPhoto?.src]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (galleryItem) {
        if (event.key === 'ArrowRight') onNext();
        if (event.key === 'ArrowLeft') onPrev();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, galleryItem, onClose, onNext, onPrev]);

  if (!isOpen) return null;

  // Standalone Hero Photo Preview
  if (!galleryItem && heroPhoto) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-container-lowest/85 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lightbox-hero-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <div className="w-full max-w-md rounded-xl bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant p-4 sm:p-5 flex flex-col gap-4 animate-modal-enter shadow-2xl shadow-black/40">
          <header className="flex items-start justify-between gap-3">
            <h2
              id="lightbox-hero-title"
              className="font-title text-[18px] leading-6 font-semibold text-dark-on-surface"
            >
              {heroPhoto.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dialog"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-highest transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </header>

          <div className="overflow-hidden rounded border border-dark-outline-variant bg-dark-surface-container-lowest">
            <MemoryImage
              src={heroPhoto.src}
              alt={heroPhoto.alt}
              title={heroPhoto.title}
              objectPosition="object-top"
              className="w-full h-72 object-cover"
            />
          </div>

          <p className="font-body text-sm leading-[22px] text-dark-on-surface text-pretty">
            {heroPhoto.caption}
          </p>

          <footer className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-3.5 h-10 rounded-lg bg-dark-primary text-dark-on-primary font-label text-sm font-semibold hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Back to timeline
            </button>
          </footer>
        </div>
      </div>
    );
  }

  // Raw Gallery Dump Lightbox (zero tags, titles, or captions)
  if (!galleryItem) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-container-lowest/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery item ${(galleryIndex ?? 0) + 1} of ${totalGalleryItems}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[92vh] rounded-xl bg-dark-surface-container-high text-dark-on-surface border border-dark-outline-variant p-3.5 sm:p-5 flex flex-col gap-3.5 animate-modal-enter shadow-2xl shadow-black/50">
        <header className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-wider text-dark-on-surface-variant tabular-nums">
            {(galleryIndex ?? 0) + 1} / {totalGalleryItems}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:bg-dark-surface-container-highest transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </header>

        <div className="flex-1 min-h-0 flex items-center justify-center overflow-hidden rounded-md border border-dark-outline-variant bg-dark-surface-container-lowest">
          {mediaFailed ? (
            <div className="flex items-center justify-center w-full h-64 text-dark-on-surface-variant">
              <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
            </div>
          ) : galleryItem.type === 'video' ? (
            <video
              key={galleryItem.src}
              src={galleryItem.src}
              controls
              autoPlay
              playsInline
              onError={() => setMediaFailed(true)}
              className="max-h-[68vh] w-full object-contain bg-black"
            />
          ) : (
            <img
              key={galleryItem.src}
              src={galleryItem.src}
              alt={`Collected photo ${(galleryIndex ?? 0) + 1}`}
              onError={() => setMediaFailed(true)}
              className="max-h-[68vh] w-full object-contain bg-dark-surface-container-lowest"
            />
          )}
        </div>

        <footer className="flex items-center justify-between gap-2 pt-0.5">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleLike(galleryItem.id)}
              aria-label={isLiked ? 'Remove heart' : 'Heart this item'}
              aria-pressed={isLiked}
              className={`inline-flex items-center justify-center w-10 h-10 rounded-lg border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                isLiked
                  ? 'bg-dark-primary/15 text-dark-primary border-dark-primary/60'
                  : 'bg-dark-surface-container text-dark-primary border-dark-outline-variant hover:bg-dark-surface-container-highest'
              }`}
            >
              <Heart
                className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous item"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark-surface-container text-dark-secondary border border-dark-outline-variant hover:bg-dark-surface-container-highest transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next item"
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-dark-surface-container text-dark-secondary border border-dark-outline-variant hover:bg-dark-surface-container-highest transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center px-3.5 h-10 rounded-lg bg-dark-primary text-dark-on-primary font-label text-sm font-semibold hover:bg-dark-primary-container hover:text-dark-on-primary-container transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Back to timeline
          </button>
        </footer>
      </div>
    </div>
  );
}
