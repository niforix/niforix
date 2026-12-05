'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  Image as ImageIcon,
  Plus,
  Save,
  Send,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { HeroSection } from '@/components/home/hero-section';
import { CloudinaryUploadButton } from '@/components/admin/cloudinary-upload-button';
import { saveHeroContent } from '@/lib/cms/actions';
import { cn } from '@/lib/utils';
import type {
  HeroBackgroundTreatment,
  HeroContent,
  HeroImagePosition,
  HeroLayoutVariant,
  HeroMediaType,
  HeroSlide,
  HeroTextAlignment,
} from '@/types/cms';

function buildInitialSlides(hero: HeroContent): HeroSlide[] {
  if (hero.slides && hero.slides.length > 0) {
    return hero.slides;
  }
  return [
    {
      id: 'slide-1',
      eyebrow: hero.eyebrow || null,
      headline: hero.headline,
      headline_accent: hero.headline_accent || null,
      supporting_text: hero.supporting_text,
      primary_cta_label: hero.primary_cta_label,
      primary_cta_href: hero.primary_cta_href,
      primary_cta_enabled: hero.primary_cta_enabled,
      secondary_cta_label: hero.secondary_cta_label,
      secondary_cta_href: hero.secondary_cta_href,
      secondary_cta_enabled: hero.secondary_cta_enabled,
      image_url: hero.image_url || '/images/hero-slide-1.svg',
      image_url_light: hero.image_url_light || '/images/hero-slide-1-light.svg',
      image_alt: hero.image_alt || hero.headline,
      media_type: hero.media_type || 'illustration',
      image_position: hero.image_position || 'center',
    },
  ];
}

const BUILTIN_VISUALS: Array<{
  label: string;
  url: string;
  lightUrl?: string;
  type: HeroMediaType;
}> = [
  {
    label: 'Isometric Node Lattice (Light + Dark Pair)',
    url: '/images/hero-slide-1.svg',
    lightUrl: '/images/hero-slide-1-light.svg',
    type: 'illustration',
  },
  {
    label: 'Layered Cloud Monoliths (Light + Dark Pair)',
    url: '/images/hero-slide-2.svg',
    lightUrl: '/images/hero-slide-2-light.svg',
    type: 'illustration',
  },
  {
    label: 'Precision Security Lattice (Light + Dark Pair)',
    url: '/images/hero-slide-3.svg',
    lightUrl: '/images/hero-slide-3-light.svg',
    type: 'illustration',
  },
  { label: 'Architectural Glass Facade (Photo)', url: '/images/hero-architecture.png', type: 'image' },
  { label: 'Engineering Studio (Photo)', url: '/images/about-engineering.png', type: 'image' },
];

export function HeroManager({ initialHero }: { initialHero: HeroContent }) {
  const [hero, setHero] = React.useState<HeroContent>(() => ({
    ...initialHero,
    layout_variant: initialHero.layout_variant || 'floating-immersive',
    background_treatment: initialHero.background_treatment || 'immersive',
    overlay_opacity: initialHero.overlay_opacity ?? 48,
    floating_scroll: initialHero.floating_scroll ?? true,
    autoplay_seconds: initialHero.autoplay_seconds ?? 6,
    slides: buildInitialSlides(initialHero),
  }));

  const [selectedSlideIdx, setSelectedSlideIdx] = React.useState(0);
  const [saving, setSaving] = React.useState(false);

  const slides = hero.slides && hero.slides.length > 0 ? hero.slides : buildInitialSlides(hero);
  const safeSlideIdx = selectedSlideIdx < slides.length ? selectedSlideIdx : 0;
  const activeSlide = slides[safeSlideIdx];

  const updateSlide = (index: number, patch: Partial<HeroSlide>) => {
    const updatedSlides = slides.map((s, i) => (i === index ? { ...s, ...patch } : s));
    const first = updatedSlides[0];
    setHero((prev) => ({
      ...prev,
      slides: updatedSlides,
      // Keep primary top-level row fields synchronised with Slide 1
      eyebrow: first.eyebrow || null,
      headline: first.headline,
      headline_accent: first.headline_accent || null,
      supporting_text: first.supporting_text,
      primary_cta_label: first.primary_cta_label,
      primary_cta_href: first.primary_cta_href,
      primary_cta_enabled: first.primary_cta_enabled,
      secondary_cta_label: first.secondary_cta_label || 'Talk to Our Team',
      secondary_cta_href: first.secondary_cta_href || '/contact',
      secondary_cta_enabled: Boolean(first.secondary_cta_enabled),
      image_url: first.image_url || null,
      image_url_light: first.image_url_light || null,
      image_alt: first.image_alt || null,
      media_type: first.media_type,
      image_position: first.image_position || prev.image_position,
    }));
  };

  const addSlide = () => {
    const newSlide: HeroSlide = {
      id: `slide-${Date.now()}`,
      eyebrow: null,
      headline: 'New Hero Headline.',
      headline_accent: 'Built to Lead.',
      supporting_text:
        'Add concise supporting copy describing the technology capability or initiative.',
      primary_cta_label: 'Explore Services',
      primary_cta_href: '/services',
      primary_cta_enabled: true,
      secondary_cta_label: 'Talk to Our Team',
      secondary_cta_href: '/contact',
      secondary_cta_enabled: false,
      image_url: '/images/hero-slide-1.svg',
      image_url_light: '/images/hero-slide-1-light.svg',
      image_alt: 'Hero visual illustration',
      media_type: 'illustration',
      image_position: 'center',
    };
    const nextSlides = [...slides, newSlide];
    setHero((prev) => ({ ...prev, slides: nextSlides }));
    setSelectedSlideIdx(nextSlides.length - 1);
  };

  const moveSlide = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= slides.length) return;
    const copy = [...slides];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    const first = copy[0];
    setHero((prev) => ({
      ...prev,
      slides: copy,
      headline: first.headline,
      headline_accent: first.headline_accent || null,
      supporting_text: first.supporting_text,
      image_url: first.image_url || null,
      media_type: first.media_type,
    }));
    setSelectedSlideIdx(target);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) {
      toast.error('At least one hero slide is required.');
      return;
    }
    if (!window.confirm(`Delete slide #${index + 1} ("${slides[index].headline}")?`)) return;
    const nextSlides = slides.filter((_, i) => i !== index);
    const first = nextSlides[0];
    setHero((prev) => ({
      ...prev,
      slides: nextSlides,
      headline: first.headline,
      headline_accent: first.headline_accent || null,
      supporting_text: first.supporting_text,
      image_url: first.image_url || null,
      media_type: first.media_type,
    }));
    setSelectedSlideIdx(Math.max(0, index - 1));
  };

  const handleSave = async (status: 'draft' | 'published') => {
    setSaving(true);
    try {
      const result = await saveHeroContent({
        ...hero,
        slides,
        status,
      });
      if (!result.success) {
        toast.error(result.error || 'Failed to save hero configuration.');
        return;
      }
      setHero((prev) => ({ ...prev, status }));
      toast.success(
        status === 'published'
          ? 'Hero slides & settings published to the live homepage.'
          : 'Hero draft saved.'
      );
    } finally {
      setSaving(false);
    }
  };

  const isSvgPreview = Boolean(activeSlide.image_url?.toLowerCase().endsWith('.svg'));

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              Hero Management
            </h1>
            <Badge variant={hero.status === 'published' ? 'success' : 'warning'}>
              {hero.status}
            </Badge>
            <Badge variant="default">{slides.length} {slides.length === 1 ? 'Slide' : 'Slides'}</Badge>
          </div>
          <p className="text-sm text-foreground-secondary">
            Manage floating homepage hero slides, upload photographs or vector illustrations, configure CTAs, and preview live.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            type="button"
            variant="secondary"
            loading={saving}
            onClick={() => handleSave('draft')}
          >
            <Save className="h-4 w-4" />
            <span>Save Draft</span>
          </Button>
          <Button type="button" loading={saving} onClick={() => handleSave('published')}>
            <Send className="h-4 w-4" />
            <span>Publish Hero</span>
          </Button>
        </div>
      </div>

      <Tabs defaultValue="editor">
        <TabsList>
          <TabsTrigger value="editor">Slides, Pictures & Illustrations</TabsTrigger>
          <TabsTrigger value="stage">Stage & Scroll Behaviour</TabsTrigger>
          <TabsTrigger value="preview" className="gap-1.5">
            <Eye className="h-3.5 w-3.5" />
            <span>Live Preview</span>
          </TabsTrigger>
        </TabsList>

        {/* TAB 1: SLIDES, PICTURES & ILLUSTRATIONS */}
        <TabsContent value="editor" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Sidebar: Slide List */}
            <div className="lg:col-span-4 rounded-[var(--radius-card)] border border-border bg-card p-5 space-y-4 h-fit">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Hero Slides
                </h2>
                <Button type="button" size="sm" variant="secondary" onClick={addSlide}>
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Slide</span>
                </Button>
              </div>

              <div className="space-y-2">
                {slides.map((slide, idx) => {
                  const selected = idx === safeSlideIdx;
                  return (
                    <div
                      key={slide.id}
                      onClick={() => setSelectedSlideIdx(idx)}
                      className={cn(
                        'group flex items-center justify-between gap-2 rounded-[var(--radius-button)] border p-3 transition-colors cursor-pointer',
                        selected
                          ? 'border-brand-blue bg-brand-blue-subtle/50'
                          : 'border-border bg-background hover:bg-secondary'
                      )}
                    >
                      <div className="min-w-0 space-y-0.5">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-semibold text-brand-blue">
                            0{idx + 1}
                          </span>
                          <Badge variant="neutral" className="text-[10px] px-1.5 py-0">
                            {slide.media_type}
                          </Badge>
                        </div>
                        <p className="truncate text-sm font-medium text-foreground">
                          {slide.headline}
                        </p>
                      </div>

                      <div
                        className="flex items-center gap-0.5 shrink-0"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          disabled={idx === 0}
                          onClick={() => moveSlide(idx, -1)}
                          aria-label="Move slide up"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7"
                          disabled={idx === slides.length - 1}
                          onClick={() => moveSlide(idx, 1)}
                          aria-label="Move slide down"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="h-7 w-7 text-destructive hover:text-destructive"
                          onClick={() => removeSlide(idx)}
                          aria-label="Delete slide"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Panel: Active Slide Editor */}
            <div className="lg:col-span-8 rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h2 className="text-base font-semibold text-foreground">
                    Editing Slide 0{safeSlideIdx + 1}
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Configure background picture or illustration, two-line headline, supporting copy, and floating CTAs.
                  </p>
                </div>
              </div>

              {/* Visual Upload: Picture or Illustration (Light & Dark) */}
              <div className="rounded-[var(--radius-button)] border border-border bg-background-secondary p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="h-4 w-4 text-brand-blue" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Background Artwork (Light &amp; Dark Modes)
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <CloudinaryUploadButton
                      folder="niforix/hero"
                      label="Upload Light Artwork"
                      onUploaded={(asset) =>
                        updateSlide(safeSlideIdx, {
                          image_url_light: asset.secure_url,
                          media_type: asset.secure_url.endsWith('.svg')
                            ? 'illustration'
                            : activeSlide.media_type,
                        })
                      }
                    />
                    <CloudinaryUploadButton
                      folder="niforix/hero"
                      label="Upload Dark Artwork"
                      onUploaded={(asset) =>
                        updateSlide(safeSlideIdx, {
                          image_url: asset.secure_url,
                          media_type: asset.secure_url.endsWith('.svg')
                            ? 'illustration'
                            : activeSlide.media_type,
                        })
                      }
                    />
                  </div>
                </div>

                {(activeSlide.image_url_light || activeSlide.image_url) && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        Light Mode Preview
                      </span>
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-control)] border border-border bg-[#F5F6FB]">
                        {(activeSlide.image_url_light || activeSlide.image_url) && (
                          <Image
                            src={activeSlide.image_url_light || activeSlide.image_url || ''}
                            alt={activeSlide.image_alt || activeSlide.headline}
                            fill
                            unoptimized={Boolean(
                              (activeSlide.image_url_light || activeSlide.image_url)
                                ?.toLowerCase()
                                .endsWith('.svg')
                            )}
                            sizes="(max-width: 1024px) 100vw, 300px"
                            className={
                              activeSlide.media_type === 'illustration'
                                ? 'object-contain'
                                : 'object-cover'
                            }
                          />
                        )}
                      </div>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[11px] font-medium text-muted-foreground">
                        Dark Mode Preview
                      </span>
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[var(--radius-control)] border border-border bg-[#06070C]">
                        {(activeSlide.image_url || activeSlide.image_url_light) && (
                          <Image
                            src={activeSlide.image_url || activeSlide.image_url_light || ''}
                            alt={activeSlide.image_alt || activeSlide.headline}
                            fill
                            unoptimized={isSvgPreview}
                            sizes="(max-width: 1024px) 100vw, 300px"
                            className={
                              activeSlide.media_type === 'illustration'
                                ? 'object-contain'
                                : 'object-cover'
                            }
                          />
                        )}
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Light-Mode Artwork URL</Label>
                    <Input
                      value={activeSlide.image_url_light || ''}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, { image_url_light: e.target.value })
                      }
                      placeholder="/images/hero-slide-1-light.svg"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Dark-Mode Artwork URL</Label>
                    <Input
                      value={activeSlide.image_url || ''}
                      onChange={(e) => updateSlide(safeSlideIdx, { image_url: e.target.value })}
                      placeholder="/images/hero-slide-1.svg"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Visual Type</Label>
                    <select
                      value={activeSlide.media_type}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, {
                          media_type: e.target.value as HeroMediaType,
                        })
                      }
                      className="flex h-10 w-full rounded-[var(--radius-control)] border border-input bg-background px-3 text-xs"
                    >
                      <option value="illustration">Illustration / Vector</option>
                      <option value="image">Photograph (Full Cover)</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Built-In Library Presets</Label>
                    <select
                      value=""
                      onChange={(e) => {
                        const preset = BUILTIN_VISUALS.find((v) => v.url === e.target.value);
                        if (preset) {
                          updateSlide(safeSlideIdx, {
                            image_url: preset.url,
                            image_url_light: preset.lightUrl || preset.url,
                            media_type: preset.type,
                          });
                        }
                      }}
                      className="flex h-10 w-full rounded-[var(--radius-control)] border border-input bg-background px-3 text-xs"
                    >
                      <option value="">Choose a built-in pair or photo...</option>
                      {BUILTIN_VISUALS.map((vis) => (
                        <option key={vis.url} value={vis.url}>
                          {vis.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Alt Text (Accessibility)</Label>
                    <Input
                      className="h-10 text-xs"
                      value={activeSlide.image_alt || ''}
                      onChange={(e) => updateSlide(safeSlideIdx, { image_alt: e.target.value })}
                      placeholder="Describe the hero picture or illustration"
                    />
                  </div>
                </div>
              </div>

              {/* Typography Fields */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Headline (Primary Line) *</Label>
                  <Input
                    value={activeSlide.headline}
                    onChange={(e) => updateSlide(safeSlideIdx, { headline: e.target.value })}
                    placeholder="e.g., Move to Resilient Cloud."
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="inline-flex items-center gap-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-brand-blue" />
                    <span>Italic Accent Line (Second Line)</span>
                  </Label>
                  <Input
                    value={activeSlide.headline_accent || ''}
                    onChange={(e) =>
                      updateSlide(safeSlideIdx, { headline_accent: e.target.value })
                    }
                    placeholder="e.g., Stay Ahead."
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-1.5">
                  <Label>Eyebrow Badge (Optional)</Label>
                  <Input
                    value={activeSlide.eyebrow || ''}
                    onChange={(e) => updateSlide(safeSlideIdx, { eyebrow: e.target.value })}
                    placeholder="Leave blank for ultra-clean hero"
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Supporting Text *</Label>
                  <Textarea
                    rows={2}
                    value={activeSlide.supporting_text}
                    onChange={(e) =>
                      updateSlide(safeSlideIdx, { supporting_text: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* Slide CTAs */}
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[var(--radius-button)] border border-border bg-background-secondary p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Primary CTA Button
                    </span>
                    <Switch
                      checked={activeSlide.primary_cta_enabled}
                      onCheckedChange={(checked) =>
                        updateSlide(safeSlideIdx, { primary_cta_enabled: checked })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Input
                      placeholder="Button Label"
                      value={activeSlide.primary_cta_label}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, { primary_cta_label: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Destination URL (e.g. /services)"
                      value={activeSlide.primary_cta_href}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, { primary_cta_href: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="rounded-[var(--radius-button)] border border-border bg-background-secondary p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-foreground">
                      Secondary CTA Button
                    </span>
                    <Switch
                      checked={Boolean(activeSlide.secondary_cta_enabled)}
                      onCheckedChange={(checked) =>
                        updateSlide(safeSlideIdx, { secondary_cta_enabled: checked })
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Input
                      placeholder="Secondary Label"
                      value={activeSlide.secondary_cta_label || ''}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, { secondary_cta_label: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Destination URL (e.g. /contact)"
                      value={activeSlide.secondary_cta_href || ''}
                      onChange={(e) =>
                        updateSlide(safeSlideIdx, { secondary_cta_href: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 2: STAGE & FLOATING SCROLL SETTINGS */}
        <TabsContent value="stage">
          <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-6 max-w-3xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  Hero Stage & Scroll Mechanics
                </h2>
                <p className="text-xs text-muted-foreground">
                  Control how the hero section floats during scroll and how slides transition.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Label htmlFor="hero-enabled" className="text-xs">
                  Hero Section Enabled
                </Label>
                <Switch
                  id="hero-enabled"
                  checked={hero.is_enabled}
                  onCheckedChange={(checked) => setHero({ ...hero, is_enabled: checked })}
                />
              </div>
            </div>

            <div className="flex items-center justify-between rounded-[var(--radius-button)] border border-border bg-background-secondary p-4">
              <div className="space-y-0.5 pr-4">
                <p className="text-sm font-medium text-foreground">
                  Floating Scroll Stage (Sticky Curtain)
                </p>
                <p className="text-xs text-muted-foreground">
                  Keeps the centered hero headline and CTA buttons floating smoothly in view while the next homepage section glides up on scroll.
                </p>
              </div>
              <Switch
                checked={hero.floating_scroll !== false}
                onCheckedChange={(checked) => setHero({ ...hero, floating_scroll: checked })}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Layout Variant</Label>
                <select
                  value={hero.layout_variant}
                  onChange={(e) =>
                    setHero({ ...hero, layout_variant: e.target.value as HeroLayoutVariant })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="floating-immersive">
                    Floating Full-Viewport Immersive (Default)
                  </option>
                  <option value="split">Editorial Split (2-Column)</option>
                  <option value="centered">Centered Standard</option>
                  <option value="editorial-wide">Editorial Wide</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Background Treatment</Label>
                <select
                  value={hero.background_treatment}
                  onChange={(e) =>
                    setHero({
                      ...hero,
                      background_treatment: e.target.value as HeroBackgroundTreatment,
                    })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="immersive">Adaptive Light / Dark Stage (Default)</option>
                  <option value="immersive-dark">Immersive Stage (Legacy Alias)</option>
                  <option value="light-editorial">Light Editorial</option>
                  <option value="subtle-grid">Subtle Architectural Grid</option>
                  <option value="split-visual">Neutral Secondary Surface</option>
                  <option value="dark-contrast">Dark Navy Band</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Overlay Contrast Scrim ({hero.overlay_opacity ?? 48}%)</Label>
                <Input
                  type="number"
                  min={0}
                  max={90}
                  value={hero.overlay_opacity ?? 48}
                  onChange={(e) =>
                    setHero({
                      ...hero,
                      overlay_opacity: Math.min(90, Math.max(0, Number(e.target.value))),
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Autoplay Interval (Seconds)</Label>
                <Input
                  type="number"
                  min={3}
                  max={30}
                  value={hero.autoplay_seconds ?? 6}
                  onChange={(e) =>
                    setHero({
                      ...hero,
                      autoplay_seconds: Math.min(30, Math.max(3, Number(e.target.value))),
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>Default Image Position</Label>
                <select
                  value={hero.image_position}
                  onChange={(e) =>
                    setHero({ ...hero, image_position: e.target.value as HeroImagePosition })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="center">Center</option>
                  <option value="top">Top</option>
                  <option value="bottom">Bottom</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label>Fallback Text Alignment</Label>
                <select
                  value={hero.text_alignment}
                  onChange={(e) =>
                    setHero({ ...hero, text_alignment: e.target.value as HeroTextAlignment })
                  }
                  className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3 text-sm"
                >
                  <option value="center">Center</option>
                  <option value="left">Left</option>
                </select>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* TAB 3: LIVE INTERACTIVE PREVIEW */}
        <TabsContent value="preview">
          <div className="overflow-hidden rounded-[var(--radius-feature)] border border-border bg-background shadow-[var(--shadow-sm)]">
            <div className="flex items-center justify-between border-b border-border bg-background-secondary px-4 py-2.5 text-xs text-muted-foreground">
              <span>Live Interactive Hero Preview (test slide controls & copy before publishing)</span>
              <span>{hero.is_enabled ? 'Visible on Homepage' : 'Hidden on Homepage'}</span>
            </div>
            <HeroSection hero={{ ...hero, slides }} previewMode />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
