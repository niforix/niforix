import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BrandLogoProps {
  siteName?: string;
  logoUrl?: string | null;
  inverted?: boolean;
  className?: string;
}

/**
 * Official Niforix corporate wordmark logo.
 * Defaults to `/images/niforix-logo.png` (designed for light surfaces)
 * and honours CMS `website_settings` overrides when configured.
 */
export function BrandLogo({
  siteName = 'Niforix',
  logoUrl,
  inverted = false,
  className,
}: BrandLogoProps) {
  void inverted;
  const src = logoUrl || '/images/niforix-logo.png';
  const isRemote = src.startsWith('http');

  return (
    <span className={cn('inline-flex items-center select-none', className)}>
      <Image
        src={src}
        alt={siteName}
        width={1024}
        height={229}
        priority
        unoptimized={isRemote}
        className="h-7 w-auto sm:h-[30px] object-contain"
      />
    </span>
  );
}
