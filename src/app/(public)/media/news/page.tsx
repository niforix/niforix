import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Calendar, Handshake } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { getPartners, getPublishedArticles } from '@/lib/cms/queries';
import { formatDate } from '@/lib/utils';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'News & Events',
  description:
    'Read verified company news, industry events attended, and partnership announcements from Niforix.',
};

const NEWS_CATEGORY_SLUGS = new Set(['news-events', 'partnerships', 'events', 'news']);

export default async function NewsPage() {
  const [articles, partners] = await Promise.all([
    getPublishedArticles(),
    getPartners(),
  ]);

  const newsItems = articles.filter(
    (article) =>
      article.category?.slug && NEWS_CATEGORY_SLUGS.has(article.category.slug.toLowerCase())
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
            News, Events &{' '}
            <span className="text-brand-blue">Partnerships.</span>
          </h1>
          <p className="max-w-2xl text-base font-normal leading-[1.7] text-foreground-secondary sm:text-[17px]">
            Updates on events we attend, new partnerships, and company announcements.
          </p>
        </div>
      </section>

      {/* News & Events Articles */}
      <section className="border-b border-border py-16 lg:py-24">
        <div className="container-corporate space-y-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-bold tracking-tight text-ink-strong">
              Latest News & Attended Events
            </h2>
            <Button asChild variant="outline" size="sm">
              <Link href="/blog">Visit Our Blog</Link>
            </Button>
          </div>

          {newsItems.length === 0 ? (
            <EmptyState
              title="No news or event announcements published yet"
              description="Verified events attended, partnership updates, and press announcements are published via the CMS (/admin/blog under News & Events or Partnerships)."
              action={
                <Button asChild variant="secondary">
                  <Link href="/blog">
                    <span>Read Articles on Our Blog</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              }
            />
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {newsItems.map((item) => (
                <Link
                  key={item.id}
                  href={`/blog/${item.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card shadow-[var(--shadow-xs)] transition-all duration-300 hover:border-brand-blue/40 hover:shadow-[var(--shadow-md)]"
                >
                  {item.cover_image_url && (
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alternate">
                      <Image
                        src={item.cover_image_url}
                        alt={item.cover_image_alt || item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        {item.category && <Badge variant="default">{item.category.name}</Badge>}
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          {formatDate(item.published_at)}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold leading-snug text-ink-strong group-hover:text-brand-blue transition-colors">
                        {item.title}
                      </h3>
                      <p className="line-clamp-3 text-sm leading-relaxed text-foreground-secondary">
                        {item.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 border-t border-border pt-4 text-xs font-semibold text-brand-blue">
                      <span>Read full update</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Strategic Partnerships (renders verified records from /admin/partners) */}
      <section className="py-16 lg:py-24 bg-background-secondary">
        <div className="container-corporate space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-ink-strong">
              Technology Partnerships
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              Verified ecosystem partners and alliances published through the Niforix CMS.
            </p>
          </div>

          {partners.length === 0 ? (
            <div className="rounded-[var(--radius-card)] border border-border bg-card p-8 flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                <Handshake className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-semibold text-ink-strong">
                  Partnerships are managed through the Admin Dashboard.
                </p>
                <p className="text-xs leading-relaxed text-foreground-secondary">
                  Only verified, authorised partner organisations are displayed publicly. Add records under <span className="font-mono">/admin/partners</span> when ready.
                </p>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {partners.map((partner) => (
                <div
                  key={partner.id}
                  className="flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4"
                >
                  <div className="space-y-2">
                    {partner.category && <Badge variant="neutral">{partner.category}</Badge>}
                    <h3 className="text-lg font-semibold text-ink-strong">{partner.name}</h3>
                    {partner.description && (
                      <p className="text-sm leading-relaxed text-foreground-secondary">
                        {partner.description}
                      </p>
                    )}
                  </div>
                  {partner.website_url && (
                    <a
                      href={partner.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-brand-blue hover:underline"
                    >
                      <span>Visit Partner</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
