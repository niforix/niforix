import { BlogManager } from '@/components/admin/blog-manager';
import {
  getArticleCategories,
  getAuthors,
  getPublishedArticles,
} from '@/lib/cms/queries';

export default async function AdminBlogPage() {
  const [articles, categories, authors] = await Promise.all([
    getPublishedArticles(true),
    getArticleCategories(),
    getAuthors(),
  ]);
  return (
    <BlogManager
      initialArticles={articles}
      categories={categories}
      authors={authors}
    />
  );
}
