import { useEffect, useState } from 'react';
import { Camera } from 'lucide-react';

interface MemoryImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  objectPosition?: 'object-top' | 'object-center';
}

export function MemoryImage({
  src,
  alt,
  title,
  className = '',
  objectPosition = 'object-center',
}: MemoryImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest text-dark-on-surface-variant p-4 text-center ${className}`}
      >
        <Camera className="h-6 w-6 text-dark-secondary opacity-80" aria-hidden="true" />
        <span className="font-mono text-xs uppercase tracking-wide text-dark-secondary">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} ${objectPosition}`}
    />
  );
}
