'use client';

import * as React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/states';
import {
  deleteNavigationItem,
  deletePageSeo,
  deletePartner,
  deleteTeamMember,
  deleteTestimonial,
  upsertNavigationItem,
  upsertPageSeo,
  upsertPartner,
  upsertTeamMember,
  upsertTestimonial,
} from '@/lib/cms/actions';
import { slugify } from '@/lib/utils';
import type {
  NavigationItem,
  NavigationLocation,
  PageSeo,
  Partner,
  TeamMember,
  Testimonial,
} from '@/types/cms';

export function TeamManager({ initialTeam }: { initialTeam: TeamMember[] }) {
  const [items, setItems] = React.useState(initialTeam);
  const [name, setName] = React.useState('');
  const [role, setRole] = React.useState('');
  const [bio, setBio] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !role) return;
    setSaving(true);
    try {
      const res = await upsertTeamMember({
        name,
        role,
        bio,
        status: 'published',
        is_leadership: true,
        display_order: items.length + 1,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to add team member.');
        return;
      }
      toast.success('Team member added.');
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Team & Leadership</h1>
        <p className="text-sm text-foreground-secondary">
          Add verified leadership and engineering team members displayed on the About page.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-[var(--radius-card)] border border-border bg-card p-6 grid gap-4 md:grid-cols-3"
      >
        <div className="space-y-1.5">
          <Label>Full Name *</Label>
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Role / Title *</Label>
          <Input required value={role} onChange={(e) => setRole(e.target.value)} />
        </div>
        <div className="space-y-1.5 md:col-span-3">
          <Label>Short Bio</Label>
          <Textarea rows={2} value={bio} onChange={(e) => setBio(e.target.value)} />
        </div>
        <div>
          <Button type="submit" loading={saving}>
            <Plus className="h-4 w-4" /> Add Team Member
          </Button>
        </div>
      </form>

      {items.length === 0 ? (
        <EmptyState
          title="No team members published"
          description="Add verified leadership or practice leads above."
        />
      ) : (
        <div className="rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
          {items.map((m) => (
            <div key={m.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">{m.name}</p>
                <p className="text-xs text-muted-foreground">{m.role}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={async () => {
                  if (!window.confirm(`Remove ${m.name}?`)) return;
                  const res = await deleteTeamMember(m.id);
                  if (res.success) {
                    setItems((prev) => prev.filter((x) => x.id !== m.id));
                    toast.success('Removed.');
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function PartnersManager({ initialPartners }: { initialPartners: Partner[] }) {
  const [items, setItems] = React.useState(initialPartners);
  const [name, setName] = React.useState('');
  const [category, setCategory] = React.useState('');
  const [website, setWebsite] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) return;
    setSaving(true);
    try {
      const res = await upsertPartner({
        name,
        slug: slugify(name),
        category,
        website_url: website || null,
        status: 'published',
        display_order: items.length + 1,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to add partner.');
        return;
      }
      toast.success('Partner added.');
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Partners</h1>
        <p className="text-sm text-foreground-secondary">
          Manage verified technology alliances and ecosystem partners.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-[var(--radius-card)] border border-border bg-card p-6 grid gap-4 md:grid-cols-3"
      >
        <div className="space-y-1.5">
          <Label>Partner Name *</Label>
          <Input required value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Category</Label>
          <Input
            placeholder="Cloud, Security, Enterprise..."
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Website URL</Label>
          <Input value={website} onChange={(e) => setWebsite(e.target.value)} />
        </div>
        <div>
          <Button type="submit" loading={saving}>
            <Plus className="h-4 w-4" /> Add Partner
          </Button>
        </div>
      </form>

      {items.length === 0 ? (
        <EmptyState
          title="No partners added yet"
          description="Only add verified technology partnerships."
        />
      ) : (
        <div className="rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
          {items.map((p) => (
            <div key={p.id} className="flex items-center justify-between p-4">
              <div>
                <p className="text-sm font-semibold text-foreground">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.category || 'Technology Partner'}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive"
                onClick={async () => {
                  if (!window.confirm(`Remove ${p.name}?`)) return;
                  const res = await deletePartner(p.id);
                  if (res.success) {
                    setItems((prev) => prev.filter((x) => x.id !== p.id));
                    toast.success('Removed.');
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function TestimonialsManager({
  initialTestimonials,
}: {
  initialTestimonials: Testimonial[];
}) {
  const [items, setItems] = React.useState(initialTestimonials);
  const [quote, setQuote] = React.useState('');
  const [authorName, setAuthorName] = React.useState('');
  const [authorRole, setAuthorRole] = React.useState('');
  const [organisation, setOrganisation] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!quote || !authorName || !authorRole || !organisation) return;
    setSaving(true);
    try {
      const res = await upsertTestimonial({
        quote,
        author_name: authorName,
        author_role: authorRole,
        organisation,
        status: 'published',
        display_order: items.length + 1,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to add testimonial.');
        return;
      }
      toast.success('Testimonial added.');
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Testimonials</h1>
        <p className="text-sm text-foreground-secondary">
          Publish authorised client endorsements and feedback.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-[var(--radius-card)] border border-border bg-card p-6 grid gap-4 md:grid-cols-3"
      >
        <div className="space-y-1.5 md:col-span-3">
          <Label>Quote *</Label>
          <Textarea required rows={2} value={quote} onChange={(e) => setQuote(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Author Name *</Label>
          <Input required value={authorName} onChange={(e) => setAuthorName(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Role *</Label>
          <Input required value={authorRole} onChange={(e) => setAuthorRole(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Organisation *</Label>
          <Input required value={organisation} onChange={(e) => setOrganisation(e.target.value)} />
        </div>
        <div>
          <Button type="submit" loading={saving}>
            <Plus className="h-4 w-4" /> Add Testimonial
          </Button>
        </div>
      </form>

      {items.length === 0 ? (
        <EmptyState
          title="No testimonials published yet"
          description="Only publish authorised client testimonials."
        />
      ) : (
        <div className="rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
          {items.map((t) => (
            <div key={t.id} className="flex items-start justify-between gap-4 p-5">
              <div className="space-y-1">
                <p className="text-sm text-foreground">&ldquo;{t.quote}&rdquo;</p>
                <p className="text-xs text-muted-foreground">
                  — {t.author_name}, {t.author_role}, {t.organisation}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive shrink-0"
                onClick={async () => {
                  if (!window.confirm('Delete this testimonial?')) return;
                  const res = await deleteTestimonial(t.id);
                  if (res.success) {
                    setItems((prev) => prev.filter((x) => x.id !== t.id));
                    toast.success('Deleted.');
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function NavigationManager({ initialItems }: { initialItems: NavigationItem[] }) {
  const [items, setItems] = React.useState(initialItems);
  const [label, setLabel] = React.useState('');
  const [href, setHref] = React.useState('/');
  const [location, setLocation] = React.useState<NavigationLocation>('header');
  const [saving, setSaving] = React.useState(false);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!label || !href) return;
    setSaving(true);
    try {
      const res = await upsertNavigationItem({
        label,
        href,
        location,
        is_enabled: true,
        is_external: href.startsWith('http'),
        display_order: items.length + 1,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to add link.');
        return;
      }
      toast.success('Navigation item saved.');
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Navigation Management
        </h1>
        <p className="text-sm text-foreground-secondary">
          Manage header and footer navigation links across the corporate website.
        </p>
      </div>

      <form
        onSubmit={handleAdd}
        className="rounded-[var(--radius-card)] border border-border bg-card p-6 grid gap-4 md:grid-cols-4 items-end"
      >
        <div className="space-y-1.5">
          <Label>Label *</Label>
          <Input required value={label} onChange={(e) => setLabel(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>URL / Path *</Label>
          <Input required value={href} onChange={(e) => setHref(e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label>Location</Label>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value as NavigationLocation)}
            className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
          >
            <option value="header">Header</option>
            <option value="footer_company">Footer — Company</option>
            <option value="footer_services">Footer — Services</option>
            <option value="footer_legal">Footer — Legal</option>
          </select>
        </div>
        <Button type="submit" loading={saving}>
          <Plus className="h-4 w-4" /> Add Link
        </Button>
      </form>

      <div className="rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <Badge variant="neutral">{item.location}</Badge>
              <span className="text-sm font-medium text-foreground">{item.label}</span>
              <span className="text-xs font-mono text-muted-foreground">{item.href}</span>
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="text-destructive"
              onClick={async () => {
                if (!window.confirm(`Delete "${item.label}"?`)) return;
                const res = await deleteNavigationItem(item.id);
                if (res.success) {
                  setItems((prev) => prev.filter((x) => x.id !== item.id));
                  toast.success('Deleted.');
                }
              }}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SeoManager({ initialRecords }: { initialRecords: PageSeo[] }) {
  const [records, setRecords] = React.useState(initialRecords);
  const [routePath, setRoutePath] = React.useState('/');
  const [title, setTitle] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [saving, setSaving] = React.useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!routePath || !title || !description) return;
    setSaving(true);
    try {
      const res = await upsertPageSeo({
        route_path: routePath,
        title,
        description,
        no_index: false,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to save SEO record.');
        return;
      }
      toast.success('SEO metadata saved.');
      window.location.reload();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">SEO Management</h1>
        <p className="text-sm text-foreground-secondary">
          Override titles, meta descriptions, and indexing directives per route.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-[var(--radius-card)] border border-border bg-card p-6 grid gap-4 md:grid-cols-2"
      >
        <div className="space-y-1.5">
          <Label>Route Path *</Label>
          <Input
            required
            placeholder="/about, /services, /work"
            value={routePath}
            onChange={(e) => setRoutePath(e.target.value)}
          />
        </div>
        <div className="space-y-1.5">
          <Label>Meta Title *</Label>
          <Input required value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="space-y-1.5 md:col-span-2">
          <Label>Meta Description *</Label>
          <Textarea
            required
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div>
          <Button type="submit" loading={saving}>
            <Plus className="h-4 w-4" /> Save Route SEO
          </Button>
        </div>
      </form>

      {records.length === 0 ? (
        <EmptyState
          title="No custom route overrides yet"
          description="Default dynamic metadata is active across all routes. Add route-specific overrides above."
        />
      ) : (
        <div className="rounded-[var(--radius-card)] border border-border bg-card divide-y divide-border">
          {records.map((rec) => (
            <div key={rec.id} className="flex items-start justify-between gap-4 p-4">
              <div className="space-y-1">
                <span className="font-mono text-xs font-semibold text-brand-blue">
                  {rec.route_path}
                </span>
                <p className="text-sm font-medium text-foreground">{rec.title}</p>
                <p className="text-xs text-foreground-secondary">{rec.description}</p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="text-destructive shrink-0"
                onClick={async () => {
                  const res = await deletePageSeo(rec.id);
                  if (res.success) {
                    setRecords((prev) => prev.filter((x) => x.id !== rec.id));
                    toast.success('Removed.');
                  }
                }}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
