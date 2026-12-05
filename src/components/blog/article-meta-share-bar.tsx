'use client';

import { useState } from 'react';
import { BookOpen, Calendar, Check, Copy, MessageCircle, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ArticleMetaShareBarProps {
  authorName?: string | null;
  publishedAt?: string | null;
  readingTimeMinutes: number;
  title: string;
  articleUrl: string;
  className?: string;
}

function formatLongDate(dateString?: string | null): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function ArticleMetaShareBar({
  authorName,
  publishedAt,
  readingTimeMinutes,
  title,
  articleUrl,
  className,
}: ArticleMetaShareBarProps) {
  const [copied, setCopied] = useState(false);

  const formattedDate = formatLongDate(publishedAt);
  const encodedUrl = encodeURIComponent(articleUrl);
  const encodedTitle = encodeURIComponent(title);

  const shareLinks = [
    {
      key: 'x',
      label: 'Share on X',
      href: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
    {
      key: 'facebook',
      label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.36v3.2h2.79V21h3.35Z" />
        </svg>
      ),
    },
    {
      key: 'linkedin',
      label: 'Share on LinkedIn',
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      icon: (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.06a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.47-1.85-5.08-4.32-5.08-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36c.04.95 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.69.13-.93.27-.69.89-1.4 1.93-1.4 1.36 0 1.9 1.04 1.9 2.56V20h3.38v-6.98h.36Z" />
        </svg>
      ),
    },
    {
      key: 'whatsapp',
      label: 'Share on WhatsApp',
      href: `https://wa.me/?text=${encodeURIComponent(`${title} ${articleUrl}`)}`,
      icon: <MessageCircle className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  async function handleCopyLink() {
    const urlToCopy =
      typeof window !== 'undefined' && window.location.href ? window.location.href : articleUrl;

    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers or restricted clipboard contexts
      const textarea = document.createElement('textarea');
      textarea.value = urlToCopy;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  }

  const buttonClasses =
    'inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-brand-blue/40 hover:bg-secondary hover:text-brand-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring';

  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-y border-border py-4',
        className
      )}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
        {authorName && (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-foreground">
            <User className="h-4 w-4 shrink-0 text-foreground-secondary" aria-hidden="true" />
            <span>{authorName}</span>
          </span>
        )}
        {formattedDate && (
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Calendar className="h-4 w-4 shrink-0 text-foreground-secondary" aria-hidden="true" />
            <time dateTime={publishedAt ?? undefined}>{formattedDate}</time>
          </span>
        )}
        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
          <BookOpen className="h-4 w-4 shrink-0 text-foreground-secondary" aria-hidden="true" />
          <span>{readingTimeMinutes} min read</span>
        </span>
      </div>

      <div className="flex items-center gap-2">
        <span className="mr-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
          Share
        </span>
        {shareLinks.map((item) => (
          <a
            key={item.key}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            title={item.label}
            className={buttonClasses}
          >
            {item.icon}
          </a>
        ))}
        <button
          type="button"
          onClick={handleCopyLink}
          aria-label={copied ? 'Link copied' : 'Copy article link'}
          title={copied ? 'Copied!' : 'Copy link'}
          className={cn(
            buttonClasses,
            copied && 'border-brand-blue/40 bg-brand-blue-subtle text-brand-blue'
          )}
        >
          {copied ? (
            <Check className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Copy className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </div>
  );
}
