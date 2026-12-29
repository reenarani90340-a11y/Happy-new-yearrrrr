import { Shield } from 'lucide-react';

interface StickyHeaderProps {
  readCount: number;
  totalLogs: number;
}

export function StickyHeader({ readCount, totalLogs }: StickyHeaderProps) {
  const progressRatio = totalLogs > 0 ? Math.min(1, readCount / totalLogs) : 0;
  const allRead = totalLogs > 0 && readCount >= totalLogs;

  return (
    <header className="sticky top-0 z-20 bg-dark-surface-container-lowest/95 backdrop-blur-sm border-b border-dark-outline-variant">
      <div className="max-w-md lg:max-w-4xl mx-auto px-4 sm:px-6 py-2.5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Shield className="h-5 w-5 text-dark-secondary shrink-0" aria-hidden="true" />
            <div className="flex flex-col min-w-0">
              <span className="font-mono text-xs tracking-wider text-dark-secondary uppercase truncate">
                File // Jay-23
              </span>
              <span className="font-label text-xs font-medium text-dark-on-surface-variant truncate">
                New Year 2027 Briefing
              </span>
            </div>
          </div>

          <span
            role="status"
            aria-live="polite"
            className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border font-mono text-xs tracking-wider tabular-nums transition-colors duration-150 ${
              allRead
                ? 'bg-dark-tertiary-container/20 text-dark-tertiary border-dark-tertiary/50'
                : 'bg-dark-secondary-container text-dark-secondary border-dark-outline-variant'
            }`}
          >
            {readCount} / {totalLogs} READ
          </span>
        </div>

        <div
          className="mt-2 w-full h-1 rounded-full bg-dark-surface-container-high overflow-hidden"
          role="progressbar"
          aria-valuenow={readCount}
          aria-valuemin={0}
          aria-valuemax={totalLogs}
          aria-label="Briefing reading progress"
        >
          <div
            className={`h-full origin-left transition-transform duration-300 ease-out ${
              allRead ? 'bg-dark-tertiary' : 'bg-dark-primary'
            }`}
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </div>
    </header>
  );
}
