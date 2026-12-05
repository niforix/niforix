'use client';

import * as React from 'react';
import { Save } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { saveWebsiteSettings } from '@/lib/cms/actions';
import type { WebsiteSettings } from '@/types/cms';

export function SettingsManager({ initialSettings }: { initialSettings: WebsiteSettings }) {
  const [settings, setSettings] = React.useState<WebsiteSettings>(initialSettings);
  const [saving, setSaving] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await saveWebsiteSettings(settings);
      if (!res.success) {
        toast.error(res.error || 'Failed to save settings.');
        return;
      }
      toast.success('Global website settings saved.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Global Website Settings
          </h1>
          <p className="text-sm text-foreground-secondary">
            Manage brand identity metadata, contact details, social links, and About page copy.
          </p>
        </div>
        <Button type="submit" loading={saving}>
          <Save className="h-4 w-4" />
          <span>Save Settings</span>
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-foreground border-b border-border pb-3">
            Brand & Contact
          </h2>
          <div className="space-y-1.5">
            <Label>Site Name</Label>
            <Input
              value={settings.site_name}
              onChange={(e) => setSettings({ ...settings, site_name: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Tagline</Label>
            <Input
              value={settings.tagline}
              onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Contact Email</Label>
              <Input
                type="email"
                value={settings.contact_email}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Contact Phone</Label>
              <Input
                value={settings.contact_phone || ''}
                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Office Address</Label>
            <Input
              value={settings.office_address || ''}
              onChange={(e) => setSettings({ ...settings, office_address: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Business Hours</Label>
            <Input
              value={settings.business_hours || ''}
              onChange={(e) => setSettings({ ...settings, business_hours: e.target.value })}
            />
          </div>
          <div className="space-y-1.5">
            <Label>Footer Summary Text</Label>
            <Textarea
              rows={2}
              value={settings.footer_text}
              onChange={(e) => setSettings({ ...settings, footer_text: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground border-b border-border pb-3">
              About Page Content
            </h2>
            <div className="space-y-1.5">
              <Label>Company Introduction</Label>
              <Textarea
                rows={3}
                value={settings.about_intro || ''}
                onChange={(e) => setSettings({ ...settings, about_intro: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Mission Statement</Label>
              <Textarea
                rows={2}
                value={settings.about_mission || ''}
                onChange={(e) => setSettings({ ...settings, about_mission: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Vision Statement</Label>
              <Textarea
                rows={2}
                value={settings.about_vision || ''}
                onChange={(e) => setSettings({ ...settings, about_vision: e.target.value })}
              />
            </div>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
            <h2 className="text-base font-semibold text-foreground border-b border-border pb-3">
              Social Links & Default SEO
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label className="text-xs">LinkedIn</Label>
                <Input
                  value={settings.social_links?.linkedin || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social_links: { ...settings.social_links, linkedin: e.target.value },
                    })
                  }
                  placeholder="https://linkedin.com/company/niforix"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Facebook</Label>
                <Input
                  value={settings.social_links?.facebook || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social_links: { ...settings.social_links, facebook: e.target.value },
                    })
                  }
                  placeholder="https://facebook.com/niforix"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Instagram</Label>
                <Input
                  value={settings.social_links?.instagram || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social_links: { ...settings.social_links, instagram: e.target.value },
                    })
                  }
                  placeholder="https://instagram.com/niforix"
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">X / Twitter</Label>
                <Input
                  value={settings.social_links?.twitter || ''}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      social_links: { ...settings.social_links, twitter: e.target.value },
                    })
                  }
                  placeholder="https://x.com/niforix"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Default SEO Title</Label>
              <Input
                value={settings.default_seo_title}
                onChange={(e) => setSettings({ ...settings, default_seo_title: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs">Default SEO Description</Label>
              <Textarea
                rows={2}
                value={settings.default_seo_description}
                onChange={(e) =>
                  setSettings({ ...settings, default_seo_description: e.target.value })
                }
              />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
}
