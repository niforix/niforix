'use client';

import * as React from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { CloudinaryUploadButton } from '@/components/admin/cloudinary-upload-button';
import { deleteService, upsertService } from '@/lib/cms/actions';
import { slugify } from '@/lib/utils';
import type { PublishStatus, Service } from '@/types/cms';

const EMPTY_SERVICE: Partial<Service> = {
  title: '',
  slug: '',
  short_description: '',
  hero_description: '',
  icon_name: 'Code2',
  overview: '',
  problems_addressed: [],
  capabilities: [],
  delivery_approach: [
    { step: '01', title: 'Discovery', description: 'Requirements and architecture review.' },
  ],
  cta_label: 'Discuss This Service',
  cta_href: '/contact',
  is_featured: true,
  display_order: 1,
  status: 'draft',
};

export function ServicesManager({ initialServices }: { initialServices: Service[] }) {
  const [services, setServices] = React.useState<Service[]>(initialServices);
  const [editing, setEditing] = React.useState<Partial<Service> | null>(null);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    try {
      const slug = editing.slug || slugify(editing.title);
      const res = await upsertService({
        ...editing,
        title: editing.title,
        slug,
        short_description: editing.short_description || '',
        hero_description: editing.hero_description || editing.short_description || '',
        overview: editing.overview || '',
        icon_name: editing.icon_name || 'Layers',
        cta_label: editing.cta_label || 'Discuss This Service',
        cta_href: editing.cta_href || `/contact?service=${slug}`,
        status: (editing.status as PublishStatus) || 'draft',
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to save service.');
        return;
      }
      toast.success('Service saved.');
      setEditing(null);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete service "${title}"? This action cannot be undone.`)) return;
    const res = await deleteService(id);
    if (!res.success) {
      toast.error(res.error || 'Failed to delete service.');
      return;
    }
    setServices((prev) => prev.filter((s) => s.id !== id));
    toast.success('Service deleted.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Services</h1>
          <p className="text-sm text-foreground-secondary">
            Manage service practice pages, capabilities, display order, and publication status.
          </p>
        </div>
        <Button onClick={() => setEditing({ ...EMPTY_SERVICE, display_order: services.length + 1 })}>
          <Plus className="h-4 w-4" />
          <span>New Service</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card">
        <div className="divide-y divide-border">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">
                    #{service.display_order}
                  </span>
                  <h2 className="text-base font-semibold text-foreground">{service.title}</h2>
                  <Badge variant={service.status === 'published' ? 'success' : 'warning'}>
                    {service.status}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground font-mono">/services/{service.slug}</p>
                <p className="text-sm text-foreground-secondary line-clamp-1">
                  {service.short_description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <Button variant="outline" size="sm" onClick={() => setEditing(service)}>
                  <Pencil className="h-3.5 w-3.5" />
                  <span>Edit</span>
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-destructive hover:text-destructive"
                  onClick={() => handleDelete(service.id, service.title)}
                  aria-label={`Delete ${service.title}`}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editing?.id ? 'Edit Service' : 'Create Service'}</DialogTitle>
          </DialogHeader>
          {editing && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Service Title *</Label>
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
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Icon Name</Label>
                  <Input
                    value={editing.icon_name || 'Layers'}
                    onChange={(e) => setEditing({ ...editing, icon_name: e.target.value })}
                    placeholder="Code2, Server, Cpu..."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Display Order</Label>
                  <Input
                    type="number"
                    value={editing.display_order ?? 1}
                    onChange={(e) =>
                      setEditing({ ...editing, display_order: Number(e.target.value) })
                    }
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
                <Label>Hero Description *</Label>
                <Textarea
                  rows={2}
                  required
                  value={editing.hero_description || ''}
                  onChange={(e) => setEditing({ ...editing, hero_description: e.target.value })}
                />
              </div>

              <div className="space-y-1.5">
                <Label>Hero Image</Label>
                <div className="flex gap-2">
                  <Input
                    value={editing.hero_image_url || ''}
                    onChange={(e) => setEditing({ ...editing, hero_image_url: e.target.value })}
                    placeholder="Image URL"
                  />
                  <CloudinaryUploadButton
                    folder="niforix/services"
                    label="Upload"
                    onUploaded={(a) => setEditing({ ...editing, hero_image_url: a.secure_url })}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Overview *</Label>
                <Textarea
                  rows={3}
                  required
                  value={editing.overview || ''}
                  onChange={(e) => setEditing({ ...editing, overview: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Problems Addressed (one per line)</Label>
                  <Textarea
                    rows={4}
                    value={(editing.problems_addressed || []).join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        problems_addressed: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Capabilities (one per line)</Label>
                  <Textarea
                    rows={4}
                    value={(editing.capabilities || []).join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        capabilities: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Switch
                  checked={Boolean(editing.is_featured)}
                  onCheckedChange={(checked) => setEditing({ ...editing, is_featured: checked })}
                />
                <Label>Featured on Homepage</Label>
              </div>

              <DialogFooter>
                <Button type="button" variant="secondary" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit" loading={saving}>
                  Save Service
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
