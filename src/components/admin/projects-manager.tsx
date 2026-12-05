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
import { deleteProject, upsertProject } from '@/lib/cms/actions';
import { slugify } from '@/lib/utils';
import type { Industry, Project, PublishStatus } from '@/types/cms';

export function ProjectsManager({
  initialProjects,
  industries,
}: {
  initialProjects: Project[];
  industries: Industry[];
}) {
  const [projects, setProjects] = React.useState<Project[]>(initialProjects);
  const [editing, setEditing] = React.useState<Partial<Project> | null>(null);
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title) return;
    setSaving(true);
    try {
      const slug = editing.slug || slugify(editing.title);
      const res = await upsertProject({
        ...editing,
        title: editing.title,
        slug,
        short_description: editing.short_description || '',
        description: editing.description || '',
        challenge: editing.challenge || '',
        solution: editing.solution || '',
        deliverables: editing.deliverables || [],
        technologies: editing.technologies || [],
        client_authorized: Boolean(editing.client_authorized),
        is_featured: Boolean(editing.is_featured),
        display_order: editing.display_order ?? projects.length + 1,
        status: (editing.status as PublishStatus) || 'draft',
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to save project.');
        return;
      }
      toast.success('Project saved.');
      setEditing(null);
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (!window.confirm(`Delete project "${title}"?`)) return;
    const res = await deleteProject(id);
    if (!res.success) {
      toast.error(res.error || 'Failed to delete project.');
      return;
    }
    setProjects((prev) => prev.filter((p) => p.id !== id));
    toast.success('Project deleted.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Projects & Case Studies
          </h1>
          <p className="text-sm text-foreground-secondary">
            Publish verified client engagements, deliverables, technologies, and case study details.
          </p>
        </div>
        <Button
          onClick={() =>
            setEditing({
              title: '',
              slug: '',
              client_name: '',
              client_authorized: false,
              short_description: '',
              description: '',
              challenge: '',
              solution: '',
              deliverables: [],
              technologies: [],
              is_featured: false,
              display_order: projects.length + 1,
              status: 'draft',
            })
          }
        >
          <Plus className="h-4 w-4" />
          <span>New Project</span>
        </Button>
      </div>

      <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
        {projects.map((project) => (
          <div
            key={project.id}
            className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-semibold text-foreground">{project.title}</h2>
                <Badge variant={project.status === 'published' ? 'success' : 'warning'}>
                  {project.status}
                </Badge>
                {project.is_featured && <Badge variant="accent">Featured</Badge>}
              </div>
              <p className="text-xs font-mono text-muted-foreground">/work/{project.slug}</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing(project)}>
                <Pencil className="h-3.5 w-3.5" />
                <span>Edit</span>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={() => handleDelete(project.id, project.title)}
                aria-label={`Delete ${project.title}`}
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
            <DialogTitle>{editing?.id ? 'Edit Project' : 'Create Project'}</DialogTitle>
          </DialogHeader>
          {editing && (
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Project Title *</Label>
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
                  <Label>Slug *</Label>
                  <Input
                    required
                    value={editing.slug || ''}
                    onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Client Name (Optional)</Label>
                  <Input
                    value={editing.client_name || ''}
                    onChange={(e) => setEditing({ ...editing, client_name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Industry</Label>
                  <select
                    value={editing.industry_id || ''}
                    onChange={(e) =>
                      setEditing({ ...editing, industry_id: e.target.value || null })
                    }
                    className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Select Industry</option>
                    {industries.map((ind) => (
                      <option key={ind.id} value={ind.id}>
                        {ind.name}
                      </option>
                    ))}
                  </select>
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

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <Switch
                    checked={Boolean(editing.client_authorized)}
                    onCheckedChange={(v) => setEditing({ ...editing, client_authorized: v })}
                  />
                  <Label className="text-xs">Client name authorised for publication</Label>
                </div>
                <div className="flex items-center gap-2">
                  <Switch
                    checked={Boolean(editing.is_featured)}
                    onCheckedChange={(v) => setEditing({ ...editing, is_featured: v })}
                  />
                  <Label className="text-xs">Featured Project</Label>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Cover Image</Label>
                <div className="flex gap-2">
                  <Input
                    value={editing.cover_image_url || ''}
                    onChange={(e) => setEditing({ ...editing, cover_image_url: e.target.value })}
                  />
                  <CloudinaryUploadButton
                    folder="niforix/projects"
                    label="Upload"
                    onUploaded={(a) => setEditing({ ...editing, cover_image_url: a.secure_url })}
                  />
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
                <Label>Project Description *</Label>
                <Textarea
                  rows={3}
                  required
                  value={editing.description || ''}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Challenge *</Label>
                  <Textarea
                    rows={3}
                    required
                    value={editing.challenge || ''}
                    onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Solution *</Label>
                  <Textarea
                    rows={3}
                    required
                    value={editing.solution || ''}
                    onChange={(e) => setEditing({ ...editing, solution: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Deliverables (one per line)</Label>
                  <Textarea
                    rows={3}
                    value={(editing.deliverables || []).join('\n')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        deliverables: e.target.value.split('\n').filter(Boolean),
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Technologies (comma separated)</Label>
                  <Input
                    value={(editing.technologies || []).join(', ')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        technologies: e.target.value
                          .split(',')
                          .map((t) => t.trim())
                          .filter(Boolean),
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
                  Save Project
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
