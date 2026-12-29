import { useState } from 'react';
import { ImageOff, Play } from 'lucide-react';
import type { GalleryMediaItem } from '../data/giftData';

interface GalleryTileProps {
  item: GalleryMediaItem;
  index: number;
  onSelect: (index: number) => void;
}

function GalleryTile({ item, index, onSelect }: GalleryTileProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(index)}
      aria-label={
        item.type === 'video'
          ? `Play video ${index + 1}`
          : `View photo ${index + 1}`
      }
      className="group relative block w-full break-inside-avoid mb-2.5 sm:mb-3 rounded-md overflow-hidden bg-dark-surface-container-lowest border border-dark-outline-variant transition-colors duration-150 hover:border-dark-secondary cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {failed ? (
        <div className="flex items-center justify-center w-full aspect-[4/5] bg-dark-surface-container-high text-dark-on-surface-variant">
          <ImageOff className="h-5 w-5 opacity-60" aria-hidden="true" />
        </div>
      ) : item.type === 'video' ? (
        <>
          <video
            src={item.src}
            muted
            playsInline
            preload="metadata"
            onError={() => setFailed(true)}
            className="block w-full h-auto bg-dark-surface-container-lowest pointer-events-none transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center bg-black/20 transition-colors duration-150 group-hover:bg-black/30"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-dark-surface-container-lowest/80 text-dark-on-surface border border-dark-outline-variant backdrop-blur-[2px]">
              <Play className="h-4 w-4 fill-current translate-x-[1px]" />
            </span>
          </span>
        </>
      ) : (
        <img
          src={item.src}
          alt={`Collected photo ${index + 1}`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="block w-full h-auto transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      )}
    </button>
  );
}

interface GalleryDumpProps {
  items: GalleryMediaItem[];
  onOpenItem: (index: number) => void;
}

export function GalleryDump({ items, onOpenItem }: GalleryDumpProps) {
  return (
    <div className="relative flex flex-col gap-2">
      <span
        className="absolute -left-[21px] top-5 w-2.5 h-2.5 rounded-full bg-dark-tertiary border border-dark-surface"
        aria-hidden="true"
      />

      <article className="rounded-lg bg-dark-surface-container border border-dark-outline-variant p-4 sm:p-5 flex flex-col gap-4">
        <header>
          <h2 className="font-headline text-[22px] sm:text-[26px] leading-snug font-semibold text-dark-on-surface text-balance">
            Everything I&apos;ve collected of you in those 2 years lies here
          </h2>
        </header>

        <div className="columns-2 sm:columns-3 gap-2.5 sm:gap-3">
          {items.map((item, index) => (
            <GalleryTile
              key={item.id}
              item={item}
              index={index}
              onSelect={onOpenItem}
            />
          ))}
        </div>
      </article>
    </div>
  );
}
