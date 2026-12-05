import type { Metadata } from 'next';
import { BlogDirectory } from '@/components/blog/blog-directory';
import { getArticleCategories, getPublishedArticles } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Niforix Blog',
  description:
    'Get behind the scenes on our process, exciting news, and the people building technology that powers growing organisations.',
};

const NEWS_CATEGORY_SLUGS = new Set(['news-events', 'partnerships', 'events', 'news']);

export default async function BlogPage() {
  const [allArticles, allCategories] = await Promise.all([
    getPublishedArticles(),
    getArticleCategories(),
  ]);

  // Keep technical blog articles separate from News & Partnerships
  const blogArticles = allArticles.filter(
    (article) =>
      !article.category?.slug || !NEWS_CATEGORY_SLUGS.has(article.category.slug.toLowerCase())
  );
  const blogCategories = allCategories.filter(
    (cat) => !NEWS_CATEGORY_SLUGS.has(cat.slug.toLowerCase())
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
            Niforix{' '}
            <span className="text-brand-blue">Blog</span>
          </h1>
          <p className="max-w-2xl text-base font-normal leading-[1.7] text-foreground-secondary sm:text-[17px]">
            Get behind the scenes on our process, exciting updates, and the people building technology that helps organisations grow.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-corporate">
          <BlogDirectory articles={blogArticles} categories={blogCategories} />
        </div>
      </section>
    </div>
  );
}
