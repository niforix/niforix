import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ChevronRight } from 'lucide-react';
import { ArticleBlockRenderer } from '@/components/blog/block-renderer';
import { ArticleMetaShareBar } from '@/components/blog/article-meta-share-bar';
import { getArticleBySlug, getPublishedArticles } from '@/lib/cms/queries';
import { formatDate, getSiteUrl } from '@/lib/utils';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: 'Article Not Found' };

  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [article, allArticles] = await Promise.all([
    getArticleBySlug(slug),
    getPublishedArticles(),
  ]);

  if (!article) notFound();

  const related = allArticles.filter((a) => a.slug !== article.slug).slice(0, 3);
  const articleUrl = `${getSiteUrl()}/blog/${article.slug}`;

  return (
    <article className="bg-background">
      <header className="border-b border-border bg-background-secondary py-14 lg:py-20">
        <div className="container-corporate max-w-3xl space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium truncate max-w-[240px]">{article.title}</span>
          </nav>

          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.1]">
            {article.title}
          </h1>

          <p className="text-base leading-relaxed text-foreground-secondary sm:text-lg">
            {article.excerpt}
          </p>

          <ArticleMetaShareBar
            authorName={article.author?.name}
            publishedAt={article.published_at}
            readingTimeMinutes={article.reading_time_minutes}
            title={article.title}
            articleUrl={articleUrl}
          />
        </div>
      </header>

      <div className="container-corporate max-w-3xl py-14 space-y-10">
        {article.cover_image_url && (
          <div className="relative aspect-[16/9] overflow-hidden rounded-[var(--radius-feature)] border border-border bg-background-secondary">
            <Image
              src={article.cover_image_url}
              alt={article.cover_image_alt || article.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>
        )}

        <ArticleBlockRenderer blocks={article.content_blocks} />
      </div>

      {related.length > 0 && (
        <section className="border-t border-border bg-background-secondary py-16">
          <div className="container-corporate space-y-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Related Blog Posts
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-xs)] hover:border-brand-blue/40 hover:shadow-[var(--shadow-sm)] transition-all"
                >
                  {item.cover_image_url && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alternate">
                      <Image
                        src={item.cover_image_url}
                        alt={item.cover_image_alt || item.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3">
                    <p className="text-xs text-muted-foreground">{formatDate(item.published_at)}</p>
                    <h3 className="text-base font-semibold text-foreground group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="line-clamp-2 text-xs text-foreground-secondary">{item.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
