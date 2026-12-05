import * as React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  description?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  align?: 'left' | 'center';
  /** 'black' uses bold #000000 ink; 'brand' uses semibold Brand Blue (#1A1F71) */
  tone?: 'black' | 'brand';
  className?: string;
}

export function SectionHeading({
  title,
  description,
  ctaLabel,
  ctaHref,
  align = 'left',
  tone = 'black',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        align === 'center'
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-3', align === 'left' && 'max-w-2xl')}>
        <h2
          className={cn(
            'text-[30px] sm:text-[34px] leading-[1.2] tracking-[-0.015em]',
            tone === 'brand'
              ? 'font-semibold text-brand-blue'
              : 'font-bold text-ink-strong'
          )}
        >
          {title}
        </h2>
        {description && (
          <p className="text-[16px] font-normal leading-[1.7] text-foreground-secondary">
            {description}
          </p>
        )}
      </div>

      {ctaLabel && ctaHref && (
        <div className="shrink-0">
          <Link
            href={ctaHref}
            className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink-strong transition-colors hover:text-brand-blue"
          >
            <ChevronRight
              className="h-4 w-4 text-brand-blue transition-transform duration-200 group-hover:translate-x-0.5"
              strokeWidth={2.6}
            />
            <span>{ctaLabel}</span>
          </Link>
        </div>
      )}
    </div>
  );
}
