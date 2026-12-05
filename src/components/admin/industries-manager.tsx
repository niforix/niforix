'use client';

import * as React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { deleteIndustry, upsertIndustry } from '@/lib/cms/actions';
import { slugify } from '@/lib/utils';
import type { Industry, PublishStatus } from '@/types/cms';

export function IndustriesManager({ initialIndustries }: { initialIndustries: Industry[] }) {
  const [items, setItems] = React.useState<Industry[]>(initialIndustries);
  const [editing, setEditing] = React.useState<Partial<Industry> | null>(null);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.name) return;
    setSaving(true);
    try {
      const slug = editing.slug || slugify(editing.name);
      const res = await upsertIndustry({
        ...editing,
        name: editing.name,
        slug,
        short_description: editing.short_description || '',
        description: editing.description || editing.short_description || '',
        icon_name: editing.icon_name || 'Building2',
        status: (editing.status as PublishStatus) || 'draft',
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to save industry.');
        return;
      }
      toast.success('Industry saved.');
      setEditing(null);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete industry "${name}"?`)) return;
    const res = await deleteIndustry(id);
    if (!res.success) {
      toast.error(res.error || 'Failed to delete industry.');
      return;
    }
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.success('Industry deleted.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Industries</h1>
          <p className="text-sm text-foreground-secondary">
            Manage industry sectors, sector-specific challenges, and tailored solutions.
          </p>
        </div>
        <Button
          onClick={() =>
            setEditing({
              name: '',
              slug: '',
              short_description: '',
              description: '',
              icon_name: 'Building2',
              challenges: [],
              solutions: [],
              is_featured: true,
              display_order: items.length + 1,
              status: 'draft',
            })
          }
        >
          <Plus className="h-4 w-4" />
          <span>New Industry</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-foreground">{item.name}</h2>
                <Badge variant={item.status === 'published' ? 'success' : 'warning'}>
                  {item.status}
                </Badge>
              </div>
              <p className="text-xs font-mono text-muted-foreground">/industries/{item.slug}</p>
              <p className="text-sm text-foreground-secondary line-clamp-1">
                {item.short_description}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(item)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => handleDelete(item.id, item.name)}
                aria-label={`Delete ${item.name}`}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? 'Edit Industry' : 'Create Industry'}</DialogTitle>
          </DialogHeader>
          {editing && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Name *</Label>
                  <Input
                    required
                    value={editing.name || ''}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        name: e.target.value,
                        slug: editing.id ? editing.slug : slugify(e.target.value),
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Slug *</Label>
                  <Input
                    required
                    value={editing.slug || ''}
                    onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Icon Name</Label>
                  <Input
                    value={editing.icon_name || 'Building2'}
                    onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <select
                    value={editing.status || 'draft'}
                    onChange={(e) =>
                      setEditing({ ...editing, status: e.target.value as PublishStatus })
                    }
                    className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Short Description *</Label>
                <Textarea
                  rows={2}
                  required
                  value={editing.short_description || ''}
                  onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Full Description *</Label>
                <Textarea
                  rows={3}
                  required
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Sector Challenges (one per line)</Label>
                  <Textarea
                    rows={4}
                    value={(editing.challenges || []).join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        challenges: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Relevant Solutions (one per line)</Label>
                  <Textarea
                    rows={4}
                    value={(editing.solutions || []).join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        solutions: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>

              <DialogFooter>
                <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  Save Industry
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
