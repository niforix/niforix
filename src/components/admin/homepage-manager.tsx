'use client';

import * as React from 'react';
import { ArrowDown, ArrowUp, Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { reorderHomepageSections, saveHomepageSection } from '@/lib/cms/actions';
import type { HomepageSection } from '@/types/cms';

export function HomepageManager({ initialSections }: { initialSections: HomepageSection[] }) {
  const [sections, setSections] = React.useState<HomepageSection[]>(initialSections);
  const [savingId, setSavingId] = React.useState<string | null>(null);

  const move = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= sections.length) return;
    const next = [...sections];
    [next[index], next[target]] = [next[target], next[index]];
    const updated = next.map((sec, idx) => ({ ...sec, display_order: idx + 1 }));
    setSections(updated);

    const res = await reorderHomepageSections(updated.map((s) => s.id));
    if (res.success) {
      toast.success('Homepage section order updated.');
    } else {
      toast.error(res.error || 'Failed to reorder sections.');
    }
  };

  const updateLocal = (id: string, patch: Partial<HomepageSection>) => {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  };

  const handleSave = async (section: HomepageSection) => {
    setSavingId(section.id);
    try {
      const res = await saveHomepageSection({
        id: section.id,
        eyebrow: section.eyebrow,
        title: section.title,
        subtitle: section.subtitle,
        description: section.description,
        cta_label: section.cta_label,
        cta_href: section.cta_href,
        image_url: section.image_url,
        image_alt: section.image_alt,
        is_enabled: section.is_enabled,
        status: section.status,
      });
      if (!res.success) {
        toast.error(res.error || 'Failed to save section.');
        return;
      }
      toast.success(`Saved "${section.section_key}" section.`);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Homepage Sections
        </h1>
        <p className="text-sm text-foreground-secondary">
          Enable, disable, reorder, and edit headings, accent phrases, descriptions, and CTAs for each homepage band.
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section, idx) => (
          <div
            key={section.id}
            className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-xs text-muted-foreground">
                  #{idx + 1}
                </span>
                <Badge variant="default">{section.section_key}</Badge>
                <span className="truncate text-sm font-semibold text-foreground">
                  {section.title}
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="flex items-center gap-2 mr-2">
                  <Label htmlFor={`sec-en-${section.id}`} className="text-xs">
                    Enabled
                  </Label>
                  <Switch
                    id={`sec-en-${section.id}`}
                    checked={section.is_enabled}
                    onCheckedChange={(checked) => updateLocal(section.id, { is_enabled: checked })}
                  />
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  disabled={idx === 0}
                  onClick={() => move(idx, -1)}
                  aria-label="Move section up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  className="h-8 w-8"
                  disabled={idx === sections.length - 1}
                  onClick={() => move(idx, 1)}
                  aria-label="Move section down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  size="sm"
                  loading={savingId === section.id}
                  onClick={() => handleSave(section)}
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Save</span>
                </Button>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5">
                <Label className="text-xs">Eyebrow</Label>
                <Input
                  value={section.eyebrow || ''}
                  onChange={(e) => updateLocal(section.id, { eyebrow: e.target.value })}
                />
              </div>
              {section.section_key === 'company_intro' ? (
                <div className="space-y-1.5">
                  <Label className="text-xs">Italic Accent Closing Phrase</Label>
                  <Input
                    value={section.subtitle || ''}
                    onChange={(e) => updateLocal(section.id, { subtitle: e.target.value })}
                    placeholder="enduring digital capability."
                  />
                </div>
              ) : (
                <div className="space-y-1.5">
                  <Label className="text-xs">Section Title</Label>
                  <Input
                    value={section.title}
                    onChange={(e) => updateLocal(section.id, { title: e.target.value })}
                  />
                </div>
              )}

              {section.section_key === 'company_intro' && (
                <div className="space-y-1.5 md:col-span-2">
                  <Label className="text-xs">Primary Statement</Label>
                  <Textarea
                    rows={3}
                    value={section.title}
                    onChange={(e) => updateLocal(section.id, { title: e.target.value })}
                  />
                </div>
              )}

              <div className="space-y-1.5 md:col-span-2">
                <Label className="text-xs">Supporting Description</Label>
                <Textarea
                  rows={2}
                  value={section.description || ''}
                  onChange={(e) => updateLocal(section.id, { description: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">CTA Label (Optional)</Label>
                <Input
                  value={section.cta_label || ''}
                  onChange={(e) => updateLocal(section.id, { cta_label: e.target.value })}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs">CTA Destination URL</Label>
                <Input
                  value={section.cta_href || ''}
                  onChange={(e) => updateLocal(section.id, { cta_href: e.target.value })}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
