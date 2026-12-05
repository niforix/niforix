-- Niforix Corporate Website & CMS
-- Migration 003: Multi-Slide Floating Hero Stage & Media Types (Pictures & Illustrations)

ALTER TABLE public.hero_content
  ADD COLUMN IF NOT EXISTS headline_accent TEXT,
  ADD COLUMN IF NOT EXISTS media_type TEXT NOT NULL DEFAULT 'image'
    CHECK (media_type IN ('image', 'illustration')),
  ADD COLUMN IF NOT EXISTS overlay_opacity INTEGER NOT NULL DEFAULT 55
    CHECK (overlay_opacity >= 0 AND overlay_opacity <= 90),
  ADD COLUMN IF NOT EXISTS floating_scroll BOOLEAN NOT NULL DEFAULT TRUE,
  ADD COLUMN IF NOT EXISTS autoplay_seconds INTEGER NOT NULL DEFAULT 6
    CHECK (autoplay_seconds >= 3 AND autoplay_seconds <= 30),
  ADD COLUMN IF NOT EXISTS slides JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Update background_treatment constraint to include 'immersive-dark' default for full-bleed floating hero
ALTER TABLE public.hero_content
  DROP CONSTRAINT IF EXISTS hero_content_background_treatment_check;

ALTER TABLE public.hero_content
  ADD CONSTRAINT hero_content_background_treatment_check
  CHECK (background_treatment IN ('immersive-dark', 'light-editorial', 'subtle-grid', 'split-visual', 'dark-contrast'));

-- Update layout_variant constraint to include 'floating-immersive'
ALTER TABLE public.hero_content
  DROP CONSTRAINT IF EXISTS hero_content_layout_variant_check;

ALTER TABLE public.hero_content
  ADD CONSTRAINT hero_content_layout_variant_check
  CHECK (layout_variant IN ('floating-immersive', 'split', 'centered', 'editorial-wide'));
