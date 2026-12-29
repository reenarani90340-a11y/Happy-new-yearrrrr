import { useEffect, useState } from 'react';
import { PartyPopper, Zap } from 'lucide-react';

interface SparkParticle {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  color: string;
  size: string;
}

const SPARK_COLORS = ['#FFB4A1', '#E6C185', '#5EDBC1', '#F2CC8F', '#E07A5F'];

function createSparkBurst(batchId: number): SparkParticle[] {
  return Array.from({ length: 14 }, (_, idx) => {
    const angle = (Math.PI * 2 * idx) / 14 + (idx % 2 === 0 ? 0.12 : -0.12);
    const distance = 60 + ((idx * 19) % 70);
    return {
      id: batchId * 100 + idx,
      tx: `${Math.round(Math.cos(angle) * distance)}px`,
      ty: `${Math.round(Math.sin(angle) * distance - 36)}px`,
      rot: `${(idx % 2 === 0 ? 1 : -1) * (140 + ((idx * 27) % 160))}deg`,
      color: SPARK_COLORS[idx % SPARK_COLORS.length],
      size: idx % 3 === 0 ? 'w-2 h-2 rounded-full' : 'w-2.5 h-1.5 rounded-[1px]',
    };
  });
}

interface FinalPactCardProps {
  toastCount: number;
  isUnlocked: boolean;
  onUnlockOrToast: () => void;
}

export function FinalPactCard({
  toastCount,
  isUnlocked,
  onUnlockOrToast,
}: FinalPactCardProps) {
  const [sparks, setSparks] = useState<SparkParticle[]>([]);
  const [burstCounter, setBurstCounter] = useState(0);

  useEffect(() => {
    if (sparks.length === 0) return;
    const timer = window.setTimeout(() => {
      setSparks([]);
    }, 1150);
    return () => window.clearTimeout(timer);
  }, [sparks]);

  const handleClick = () => {
    const nextBatch = burstCounter + 1;
    setBurstCounter(nextBatch);
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion) {
      setSparks(createSparkBurst(nextBatch));
    }
    onUnlockOrToast();
  };

  return (
    <article className="relative overflow-hidden rounded-lg bg-dark-surface-container-high border border-dark-secondary p-4 sm:p-6 flex flex-col gap-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs tracking-wider text-dark-secondary uppercase">
            Final Protocol // 2027
          </span>
          <h2 className="font-headline text-[26px] sm:text-[32px] leading-tight font-semibold text-dark-on-surface text-balance">
            Ready for 2027, Jay?
          </h2>
        </div>
        <PartyPopper className="h-6 w-6 text-dark-secondary shrink-0 mt-1" aria-hidden="true" />
      </header>

      <p className="font-body text-sm sm:text-base leading-[22px] sm:leading-6 text-dark-on-surface text-pretty max-w-prose">
        {isUnlocked
          ? '2027 Squad Pact locked in. Happy New Year, Jay!'
          : 'Tap below to lock in our 2027 squad pact and reveal one last secret note.'}
      </p>

      {isUnlocked && (
        <div className="rounded bg-dark-surface-container border border-dark-tertiary p-3.5 sm:p-4 flex flex-col gap-1.5 animate-note-reveal">
          <span className="font-mono text-xs tracking-wider text-dark-tertiary uppercase">
            Secret Note Unlocked
          </span>
          <p className="font-body text-sm sm:text-base leading-[22px] sm:leading-6 text-dark-on-surface text-pretty max-w-prose">
            {"Two years down, a lifetime to go. Whenever we finally meet up in person, first khana pina is on you, obviously. Happy New Year, Bhaaya <3."}
          </p>
        </div>
      )}

      <footer className="flex items-center justify-between gap-3 pt-1">
        <span className="font-mono text-xs tracking-wider text-dark-on-surface-variant tabular-nums">
          TOASTS: {toastCount}
        </span>

        <div className="relative">
          {sparks.length > 0 && (
            <div
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
              aria-hidden="true"
            >
              {sparks.map((spark) => (
                <span
                  key={spark.id}
                  className={`absolute animate-confetti ${spark.size}`}
                  style={
                    {
                      backgroundColor: spark.color,
                      '--tx': spark.tx,
                      '--ty': spark.ty,
                      '--rot': spark.rot,
                    } as React.CSSProperties
                  }
                />
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handleClick}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-lg bg-dark-primary text-dark-on-primary border border-dark-primary font-label text-sm font-semibold transition-all duration-150 ease-out hover:bg-dark-primary-container hover:border-dark-primary-container hover:text-dark-on-primary-container active:scale-[0.98] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Zap className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{isUnlocked ? 'Send another cheer' : 'Unlock 2027 pact'}</span>
          </button>
        </div>
      </footer>
    </article>
  );
}
