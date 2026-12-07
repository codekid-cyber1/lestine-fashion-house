'use client';

import { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { Watch } from 'lucide-react';

interface LuxuryImageProps {
  src: string | StaticImageData;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
}

export default function LuxuryImage({
  src,
  alt,
  className = 'object-cover',
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw',
}: LuxuryImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#1A1814] via-[#141414] to-[#0A0A0A] p-6 text-center"
      >
        <Watch className="h-7 w-7 text-[#C9A227]/70" strokeWidth={1.25} />
        <span className="max-w-[20ch] font-serif text-sm tracking-wide text-[#9A958E]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
