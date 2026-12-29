import { useEffect, useState } from 'react';
import { Maximize2, Sparkles } from 'lucide-react';
import {
  GALLERY_MEDIA,
  HERO_PHOTO,
  STORY_LOGS,
} from './data/giftData';
import { StickyHeader } from './components/StickyHeader';
import { MemoryImage } from './components/MemoryImage';
import { StoryAccordion } from './components/StoryAccordion';
import { GalleryDump } from './components/GalleryDump';
import { FinalPactCard } from './components/FinalPactCard';
import { PhotoLightboxModal } from './components/PhotoLightboxModal';

const STORAGE_KEY = 'jay-new-year-2027-gift-state';

interface PersistedState {
  readLogIds: string[];
  likedMediaIds: number[];
  toastCount: number;
}

function loadPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { readLogIds: [], likedMediaIds: [], toastCount: 0 };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      readLogIds: Array.isArray(parsed.readLogIds) ? parsed.readLogIds : [],
      likedMediaIds: Array.isArray(parsed.likedMediaIds) ? parsed.likedMediaIds : [],
      toastCount: typeof parsed.toastCount === 'number' ? parsed.toastCount : 0,
    };
  } catch {
    return { readLogIds: [], likedMediaIds: [], toastCount: 0 };
  }
}

export default function App() {
  const [persisted, setPersisted] = useState<PersistedState>(() => loadPersistedState());
  const [openLogIds, setOpenLogIds] = useState<Set<string>>(() => new Set());
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number | null>(null);
  const [isHeroPreviewOpen, setIsHeroPreviewOpen] = useState(false);

  const readLogSet = new Set(persisted.readLogIds);
  const likedMediaSet = new Set(persisted.likedMediaIds);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [persisted]);

  const handleToggleLog = (logId: string) => {
    setOpenLogIds((prev) => {
      const next = new Set(prev);
      if (next.has(logId)) {
        next.delete(logId);
      } else {
        next.add(logId);
        setPersisted((current) =>
          current.readLogIds.includes(logId)
            ? current
            : { ...current, readLogIds: [...current.readLogIds, logId] },
        );
      }
      return next;
    });
  };

  const handleToggleLike = (mediaId: number) => {
    setPersisted((current) => {
      const exists = current.likedMediaIds.includes(mediaId);
      return {
        ...current,
        likedMediaIds: exists
          ? current.likedMediaIds.filter((id) => id !== mediaId)
          : [...current.likedMediaIds, mediaId],
      };
    });
  };

  const handleUnlockOrToast = () => {
    setPersisted((current) => ({ ...current, toastCount: current.toastCount + 1 }));
  };

  const handleResetProgress = () => {
    setOpenLogIds(new Set());
    setPersisted({ readLogIds: [], likedMediaIds: [], toastCount: 0 });
  };

  const hasProgress =
    persisted.readLogIds.length > 0 ||
    persisted.likedMediaIds.length > 0 ||
    persisted.toastCount > 0;

  const activeGalleryItem =
    activeGalleryIndex !== null ? GALLERY_MEDIA[activeGalleryIndex] ?? null : null;

  return (
    <div className="min-h-screen bg-dark-surface text-dark-on-surface flex flex-col">
      <StickyHeader readCount={readLogSet.size} totalLogs={STORY_LOGS.length} />

      <main className="flex-1 w-full max-w-md lg:max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-8 sm:gap-10">
        {/* Hero Briefing Section */}
        <section
          aria-labelledby="hero-title"
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-stretch"
        >
          <div className="lg:col-span-6 flex flex-col justify-center gap-4">
            <div className="flex items-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-surface-container-high text-dark-secondary border border-dark-outline-variant font-mono text-xs tracking-wider uppercase">
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Year 2027 // 2 Years Strong</span>
              </span>
            </div>

            <div className="flex flex-col gap-3">
              <h1
                id="hero-title"
                className="font-display text-[32px] leading-[36px] sm:text-[42px] sm:leading-[46px] lg:text-[48px] lg:leading-[52px] tracking-[-0.02em] font-bold text-dark-on-surface text-balance"
              >
                Happy New Year, Jay Bhaiya.
              </h1>
              <p className="font-body text-base leading-[26px] text-dark-on-surface-variant text-pretty max-w-prose">
                Twenty-three looks good on you. Two years ago we randomly crossed paths in a
                comment section—and somehow you became the elder brother and best friend I never
                had. Tap every note and photo to unlock our 2027 briefing.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <button
              type="button"
              onClick={() => setIsHeroPreviewOpen(true)}
              className="group w-full text-left rounded-lg bg-dark-surface-container border border-dark-outline-variant overflow-hidden cursor-pointer transition-colors duration-150 hover:border-dark-secondary flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="relative w-full h-72 lg:h-full lg:min-h-[260px] bg-dark-surface-container-lowest overflow-hidden">
                <MemoryImage
                  src={HERO_PHOTO.src}
                  alt={HERO_PHOTO.alt}
                  title={HERO_PHOTO.title}
                  objectPosition="object-top"
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3 shrink-0 bg-dark-surface-container">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-mono text-xs tracking-wider text-dark-secondary uppercase truncate">
                    Archive Photo // Tap to inspect
                  </span>
                  <span className="font-title text-[18px] leading-6 font-semibold text-dark-on-surface truncate">
                    {HERO_PHOTO.title}
                  </span>
                </div>
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-dark-surface-container-high text-dark-primary border border-dark-outline-variant shrink-0 transition-colors duration-150 group-hover:border-dark-secondary">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Vertical Interactive Story Timeline */}
        <section
          aria-label="Interactive story timeline"
          className="relative flex flex-col gap-6 pl-4 border-l border-dark-outline-variant ml-1.5"
        >
          {STORY_LOGS.slice(0, 2).map((log) => (
            <StoryAccordion
              key={log.id}
              log={log}
              isOpen={openLogIds.has(log.id)}
              isRead={readLogSet.has(log.id)}
              onToggle={handleToggleLog}
            />
          ))}

          <GalleryDump
            items={GALLERY_MEDIA}
            onOpenItem={(index) => setActiveGalleryIndex(index)}
          />

          {STORY_LOGS.slice(2).map((log) => (
            <StoryAccordion
              key={log.id}
              log={log}
              isOpen={openLogIds.has(log.id)}
              isRead={readLogSet.has(log.id)}
              onToggle={handleToggleLog}
            />
          ))}
        </section>

        {/* Final 2027 Unlock Card */}
        <FinalPactCard
          toastCount={persisted.toastCount}
          isUnlocked={persisted.toastCount > 0}
          onUnlockOrToast={handleUnlockOrToast}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-dark-outline-variant">
        <div className="max-w-md lg:max-w-4xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs tracking-wider text-dark-on-surface-variant uppercase">
            MADE FOR JAY // 2027
          </span>
          <div className="flex items-center gap-4">
            <span className="font-label text-xs font-medium text-dark-secondary">
              2 Years • Online Brothers
            </span>
            {hasProgress && (
              <button
                type="button"
                onClick={handleResetProgress}
                className="font-label text-xs text-dark-on-surface-variant hover:text-dark-on-surface underline underline-offset-4 transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              >
                Reset
              </button>
            )}
          </div>
        </div>
      </footer>

      <PhotoLightboxModal
        galleryItem={activeGalleryItem}
        galleryIndex={activeGalleryIndex}
        totalGalleryItems={GALLERY_MEDIA.length}
        heroPhoto={isHeroPreviewOpen ? HERO_PHOTO : null}
        isLiked={activeGalleryItem !== null && likedMediaSet.has(activeGalleryItem.id)}
        onClose={() => {
          setActiveGalleryIndex(null);
          setIsHeroPreviewOpen(false);
        }}
        onPrev={() =>
          setActiveGalleryIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + GALLERY_MEDIA.length) % GALLERY_MEDIA.length,
          )
        }
        onNext={() =>
          setActiveGalleryIndex((prev) =>
            prev === null ? 0 : (prev + 1) % GALLERY_MEDIA.length,
          )
        }
        onToggleLike={handleToggleLike}
      />
    </div>
  );
}
