import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { ArticleBlock } from '@/types/cms';

export function ArticleBlockRenderer({ blocks }: { blocks: ArticleBlock[] }) {
  if (!blocks || blocks.length === 0) {
    return null;
  }

  return (
    <div className="space-y-6 text-foreground">
      {blocks.map((block) => {
        switch (block.type) {
          case 'heading': {
            if (block.level === 2) {
              return (
                <h2
                  key={block.id}
                  className="pt-4 text-2xl font-semibold tracking-[-0.02em] text-foreground"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3
                  key={block.id}
                  className="pt-2 text-xl font-semibold tracking-[-0.015em] text-foreground"
                >
                  {block.text}
                </h3>
              );
            }
            return (
              <h4 key={block.id} className="pt-1 text-lg font-semibold text-foreground">
                {block.text}
              </h4>
            );
          }

          case 'paragraph':
            return (
              <p
                key={block.id}
                className="text-[16.5px] leading-[1.78] text-foreground-secondary"
              >
                {block.text}
              </p>
            );

          case 'list': {
            const ListTag = block.style === 'ordered' ? 'ol' : 'ul';
            return (
              <ListTag
                key={block.id}
                className={
                  block.style === 'ordered'
                    ? 'list-decimal space-y-2.5 pl-6 text-[16px] leading-relaxed text-foreground-secondary'
                    : 'list-disc space-y-2.5 pl-6 text-[16px] leading-relaxed text-foreground-secondary'
                }
              >
                {block.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ListTag>
            );
          }

          case 'quote':
            return (
              <blockquote
                key={block.id}
                className="my-8 rounded-[var(--radius-card)] border-l-4 border-brand-blue bg-background-secondary px-6 py-5"
              >
                <p className="text-lg font-medium leading-relaxed text-foreground">
                  &ldquo;{block.text}&rdquo;
                </p>
                {block.attribution && (
                  <footer className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    — {block.attribution}
                  </footer>
                )}
              </blockquote>
            );

          case 'image':
            return (
              <figure key={block.id} className="my-8 space-y-2.5">
                <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-card)] border border-border bg-background-secondary">
                  <Image
                    src={block.url}
                    alt={block.alt || ''}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover"
                  />
                </div>
                {block.caption && (
                  <figcaption className="text-xs text-muted-foreground">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          case 'code':
            return (
              <div
                key={block.id}
                className="my-6 overflow-hidden rounded-[var(--radius-card)] border border-border bg-[#14151c] text-[#f1f2f5]"
              >
                {(block.filename || block.language) && (
                  <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs font-mono text-white/60">
                    <span>{block.filename || block.language}</span>
                    <span className="uppercase">{block.language}</span>
                  </div>
                )}
                <pre className="overflow-x-auto p-4 text-xs sm:text-sm font-mono leading-relaxed">
                  <code>{block.code}</code>
                </pre>
              </div>
            );

          case 'link_card':
            return (
              <a
                key={block.id}
                href={block.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 rounded-[var(--radius-card)] border border-border bg-card p-5 transition-colors hover:border-brand-blue/40 hover:bg-background-secondary"
              >
                <div className="space-y-1">
                  <div className="text-sm font-semibold text-foreground group-hover:text-brand-blue">
                    {block.title}
                  </div>
                  {block.description && (
                    <p className="text-xs text-foreground-secondary">{block.description}</p>
                  )}
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-brand-blue" />
              </a>
            );

          case 'embed':
            return (
              <div
                key={block.id}
                className="my-6 overflow-hidden rounded-[var(--radius-card)] border border-border bg-background-secondary"
              >
                <div className="aspect-video w-full">
                  <iframe
                    src={block.url}
                    title={block.title}
                    className="h-full w-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
