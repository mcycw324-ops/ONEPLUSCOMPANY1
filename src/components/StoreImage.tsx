import { useState } from 'react';
import { Mic } from 'lucide-react';

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackLabel?: string;
}

export function StoreImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  objectPosition = 'center center',
  fallbackLabel,
}: StoreImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className="w-full h-full bg-gradient-to-br from-[#0B1120] via-[#131D36] to-[#07090E] flex flex-col items-center justify-center p-6 text-center text-neutral-300 select-none"
        role="img"
        aria-label={alt}
      >
        <Mic className="w-8 h-8 mb-3 text-[#C8A461] stroke-[1.5]" />
        <span className="text-xs font-medium tracking-widest uppercase text-neutral-300">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
