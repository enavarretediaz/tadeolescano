import { useState } from 'react';
import { Image as ImageIcon, Play } from 'lucide-react';

interface MediaSlotProps {
  src: string;
  poster?: string;
  label: string;
  alt?: string;
  kind: 'video' | 'image';
  aspectClass: string;
  roundedClass?: string;
}

export function MediaSlot({
  src,
  poster,
  label,
  alt,
  kind,
  aspectClass,
  roundedClass = 'rounded-2xl',
}: MediaSlotProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`group/media relative overflow-hidden ${roundedClass} shadow-sm border border-[#0B0B0A]/10 dark:border-white/10 bg-[#0B0B0A]/5 dark:bg-white/5 ${aspectClass}`}
    >
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center blueprint-grid">
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#0B0B0A]/15 dark:border-white/15 bg-white/95 dark:bg-[#111110]/95 text-[#FF6B3D]">
            {kind === 'video' ? (
              <Play className="h-4 w-4 fill-current translate-x-[1px]" />
            ) : (
              <ImageIcon className="h-4 w-4" />
            )}
          </div>
          <p className="mt-3 text-xs font-semibold text-[#0B0B0A]/85 dark:text-white/85">
            {label}
          </p>
        </div>
      ) : kind === 'video' ? (
        <video
          src={src}
          poster={poster}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setHasError(true)}
          aria-label={label}
          className="w-full h-full object-cover"
        />
      ) : (
        <img
          src={src}
          alt={alt ?? label}
          onError={() => setHasError(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover/media:scale-[1.02]"
        />
      )}
    </div>
  );
}
