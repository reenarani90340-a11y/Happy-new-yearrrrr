import { CheckCircle2, ChevronDown } from 'lucide-react';
import type { StoryLog } from '../data/giftData';

interface StoryAccordionProps {
  log: StoryLog;
  isOpen: boolean;
  isRead: boolean;
  onToggle: (id: string) => void;
}

export function StoryAccordion({ log, isOpen, isRead, onToggle }: StoryAccordionProps) {
  const dotBg = log.dotColor === 'primary' ? 'bg-dark-primary' : 'bg-dark-secondary';

  return (
    <div className="relative flex flex-col gap-2">
      <span
        className={`absolute -left-[21px] top-5 w-2.5 h-2.5 rounded-full border border-dark-surface transition-transform duration-200 ${dotBg} ${
          isOpen ? 'scale-125' : ''
        }`}
        aria-hidden="true"
      />

      <div
        className={`rounded-lg border transition-colors duration-150 ${
          isOpen
            ? 'bg-dark-surface-container-high border-dark-secondary'
            : 'bg-dark-surface-container border-dark-outline-variant hover:border-dark-outline'
        }`}
      >
        <button
          type="button"
          onClick={() => onToggle(log.id)}
          aria-expanded={isOpen}
          aria-controls={`${log.id}-panel`}
          id={`${log.id}-trigger`}
          className="w-full flex items-center justify-between gap-4 p-4 text-left cursor-pointer rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <div className="flex flex-col gap-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs tracking-wider text-dark-secondary uppercase">
                {log.label}
              </span>
              <span
                className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-dark-surface-container-highest transition-colors duration-150 ${
                  isRead ? 'text-dark-tertiary' : 'text-dark-on-surface-variant'
                }`}
              >
                {isRead ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Unlocked</span>
                  </>
                ) : (
                  <span>Tap to read</span>
                )}
              </span>
            </div>
            <span className="font-title text-[18px] leading-6 font-semibold text-dark-on-surface">
              {log.title}
            </span>
          </div>

          <ChevronDown
            className={`h-5 w-5 text-dark-primary shrink-0 transition-transform duration-200 ease-out ${
              isOpen ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div
            id={`${log.id}-panel`}
            role="region"
            aria-labelledby={`${log.id}-trigger`}
            className="px-4 pb-4 pt-3 border-t border-dark-outline-variant flex flex-col gap-3 animate-note-reveal"
          >
            <p className="font-body text-base leading-[26px] text-dark-on-surface text-pretty max-w-prose">
              {log.primaryText}
            </p>
            <p className="font-body text-sm leading-[22px] tracking-[0.1px] text-dark-on-surface-variant text-pretty max-w-prose">
              {log.secondaryText}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
