'use client';

import * as React from 'react';
import { ArrowLeft, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { BlockEditor } from '@/components/admin/block-editor';
import { CloudinaryUploadButton } from '@/components/admin/cloudinary-upload-button';
import { deleteArticle, upsertArticle } from '@/lib/cms/actions';
import { estimateReadingTime, formatDate, slugify } from '@/lib/utils';
import type { Article, ArticleBlock, ArticleCategory, ArticleStatus, Author } from '@/types/cms';

export function BlogManager({
  initialArticles,
  categories,
  authors,
}: {
  initialArticles: Article[];
  categories: ArticleCategory[];
  authors: Author[];
}) {
  const [articles, setArticles] = React.useState<Article[]>(initialArticles);
  const [editing, setEditing] = React.useState<Partial<Article> | null>(null);
  const [authorName, setAuthorName] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const startEditing = (article: Partial<Article>) => {
    const matchedAuthor =
      article.author?.name ||
      authors.find((a) => a.id === article.author_id)?.name ||
      '';
    setAuthorName(matchedAuthor);
    setEditing(article);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    try {
      const blocks = (editing.content_blocks || []) as ArticleBlock[];
      const slug = editing.slug || slugify(editing.title);
      const readingTime = estimateReadingTime(blocks);

      const res = await upsertArticle({
        id: editing.id,
        title: editing.title,
        slug,
        excerpt: editing.excerpt || '',
        content_blocks: blocks,
        cover_image_url: editing.cover_image_url || null,
        cover_image_alt: editing.cover_image_alt || null,
        category_id: editing.category_id || null,
        author_id: editing.author_id || null,
        author_name: authorName.trim() || null,
        reading_time_minutes: readingTime,
        is_featured: Boolean(editing.is_featured),
        seo_title: editing.seo_title || null,
        seo_description: editing.seo_description || null,
        status: (editing.status as ArticleStatus) || 'draft',
        published_at: editing.published_at || null,
      });

      if (!res.success) {
        toast.error(res.error || 'Failed to save article.');
        return;
      }

      toast.success('Article saved.');
      setEditing(null);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete article "${title}"?`)) return;
    const res = await deleteArticle(id);
    if (!res.success) {
      toast.error(res.error || 'Failed to delete article.');
      return;
    }
    setArticles((prev) => prev.filter((a) => a.id !== id));
    toast.success('Article deleted.');
  };

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button type="button" variant="outline" size="sm" onClick={() => setEditing(null)}>
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back</span>
            </Button>
            <h1 className="text-xl font-semibold text-foreground">
              {editing.id ? 'Edit Blog Post' : 'New Blog Post'}
            </h1>
          </div>
          <Button type="submit" loading={saving}>
            <Save className="h-4 w-4" />
            <span>Save Article</span>
          </Button>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <div className="space-y-1.5">
                <Label>Article Title *</Label>
                <Input
                  required
                  value={editing.title || ''}
                  onChange={(e) =>
                    setEditing({
                      ...editing,
                      title: e.target.value,
                      slug: editing.id ? editing.slug : slugify(e.target.value),
                    })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>URL Slug *</Label>
                <Input
                  required
                  value={editing.slug || ''}
                  onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Excerpt *</Label>
                <Textarea
                  rows={2}
                  required
                  value={editing.excerpt || ''}
                  onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Article Content (Block Editor)
                </h2>
                <p className="text-xs text-muted-foreground">
                  Structured CMS-independent rich content blocks. Reading time is estimated automatically.
                </p>
              </div>
              <BlockEditor
                blocks={(editing.content_blocks || []) as ArticleBlock[]}
                onChange={(blocks) => setEditing({ ...editing, content_blocks: blocks })}
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Publishing
              </h2>

              <div className="space-y-1.5">
                <Label>Status</Label>
                <select
                  value={editing.status || 'draft'}
                  onChange={(e) =>
                    setEditing({ ...editing, status: e.target.value as ArticleStatus })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                  <option value="scheduled">Scheduled</option>
                  <option value="archived">Archived</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <Label>Category</Label>
                <select
                  value={editing.category_id || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, category_id: e.target.value || null })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="">Uncategorised</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="article-author-name">Author Name</Label>
                <Input
                  id="article-author-name"
                  list="blog-authors-list"
                  placeholder="Enter writer's name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                />
                <datalist id="blog-authors-list">
                  {authors.map((a) => (
                    <option key={a.id} value={a.name} />
                  ))}
                </datalist>
                <p className="text-[11px] text-muted-foreground">
                  Type a new writer&apos;s name or choose an existing author. Displayed on the blog article bar.
                </p>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <Switch
                  checked={Boolean(editing.is_featured)}
                  onCheckedChange={(v) => setEditing({ ...editing, is_featured: v })}
                />
                <Label className="text-xs">Featured Blog Post</Label>
              </div>

              <div className="space-y-2 pt-2">
                <Label>Cover Image</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="https://... or upload image"
                    value={editing.cover_image_url || ''}
                    onChange={(e) => setEditing({ ...editing, cover_image_url: e.target.value })}
                  />
                  <CloudinaryUploadButton
                    folder="niforix/blog"
                    label="Upload"
                    onUploaded={(a) => setEditing({ ...editing, cover_image_url: a.secure_url })}
                  />
                </div>
                {editing.cover_image_url && (
                  <div className="overflow-hidden rounded-[var(--radius-button)] border border-border bg-background-secondary">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={editing.cover_image_url}
                      alt={editing.cover_image_alt || editing.title || 'Cover preview'}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                )}
                <Input
                  placeholder="Cover image alt text (optional)"
                  value={editing.cover_image_alt || ''}
                  onChange={(e) => setEditing({ ...editing, cover_image_alt: e.target.value })}
                />
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                SEO Metadata
              </h2>
              <div className="space-y-1.5">
                <Label className="text-xs">SEO Title</Label>
                <Input
                  value={editing.seo_title || ''}
                  onChange={(e) => setEditing({ ...editing, seo_title: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">SEO Description</Label>
                <Textarea
                  rows={3}
                  value={editing.seo_description || ''}
                  onChange={(e) => setEditing({ ...editing, seo_description: e.target.value })}
                />
              </div>
            </div>
          </div>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Blog
          </h1>
          <p className="text-sm text-foreground-secondary">
            Author and publish blog posts using the structured block editor.
          </p>
        </div>
        <Button
          onClick={() =>
            startEditing({
              title: '',
              slug: '',
              excerpt: '',
              content_blocks: [],
              status: 'draft',
              is_featured: false,
            })
          }
        >
          <Plus className="h-4 w-4" />
          <span>New Blog Post</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
        {articles.map((article) => (
          <div
            key={article.id}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-foreground">{article.title}</h2>
                <Badge variant={article.status === 'published' ? 'success' : 'warning'}>
                  {article.status}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">
                /blog/{article.slug} · {article.reading_time_minutes} min read
                {article.author?.name ? ` · By ${article.author.name}` : ''}
                {article.published_at ? ` · ${formatDate(article.published_at)}` : ''}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => startEditing(article)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => handleDelete(article.id, article.title)}
                aria-label={`Delete ${article.title}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
