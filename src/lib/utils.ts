import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function formatDate(dateString?: string | null): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function estimateReadingTime(blocks: Array<{ type: string; text?: string; items?: string[]; code?: string }>): number {
  let words = 0;
  for (const block of blocks) {
    if (block.text) words += block.text.split(/\s+/).filter(Boolean).length;
    if (block.items) {
      for (const item of block.items) {
        words += item.split(/\s+/).filter(Boolean).length;
      }
    }
    if (block.code) words += Math.ceil(block.code.split(/\s+/).filter(Boolean).length / 2);
  }
  return Math.max(1, Math.ceil(words / 220));
}

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '');
}
