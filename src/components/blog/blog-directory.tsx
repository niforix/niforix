'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, FileText, Search } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/states';
import { cn, formatDate } from '@/lib/utils';
import type { Article, ArticleCategory } from '@/types/cms';

interface BlogDirectoryProps {
  articles: Article[];
  categories: ArticleCategory[];
}

export function BlogDirectory({ articles, categories }: BlogDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all');
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const matchCategory =
        selectedCategory === 'all' ||
        article.category_id === selectedCategory ||
        article.category?.slug === selectedCategory;

      const matchQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);

      return matchCategory && matchQuery;
    });
  }, [articles, selectedCategory, query]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-[var(--radius-control)] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
              selectedCategory === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background-secondary border border-border text-foreground-secondary hover:text-foreground'
            )}
          >
            All Topics
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-[var(--radius-control)] px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer',
                selectedCategory === cat.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background-secondary border border-border text-foreground-secondary hover:text-foreground'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search blog..."
            aria-label="Search blog"
            className="pl-10 h-10"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No articles match your search"
          description="Try clearing the search query or selecting another topic."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((article) => (
            <Link
              key={article.id}
              href={`/blog/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-xs)] transition-all duration-200 hover:border-brand-blue/40 hover:shadow-[var(--shadow-sm)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alternate">
                {article.cover_image_url ? (
                  <Image
                    src={article.cover_image_url}
                    alt={article.cover_image_alt || article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-surface-tint text-brand-blue/50">
                    <FileText className="h-8 w-8" aria-hidden="true" />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                    {article.category ? (
                      <Badge variant="neutral">{article.category.name}</Badge>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.reading_time_minutes} min
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-brand-blue transition-colors">
                    {article.title}
                  </h2>
                  <p className="line-clamp-3 text-sm leading-relaxed text-foreground-secondary">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 border-t border-border pt-4 text-xs">
                  <span className="truncate text-muted-foreground">
                    {formatDate(article.published_at)}
                    {article.author?.name ? ` · ${article.author.name}` : ''}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-brand-blue">
                    Read article
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
