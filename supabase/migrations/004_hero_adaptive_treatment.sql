-- Niforix Corporate Website & CMS
-- Migration 004: Theme-adaptive hero treatment ('immersive')
-- 'immersive' renders a light hero in light mode and the dark hero stage in dark mode.
-- 'immersive-dark' is kept as a legacy alias and is rendered the same way.
-- Per-slide light/dark artwork is stored inside hero_content.slides (JSONB) as image_url_light / image_url.

ALTER TABLE public.hero_content
  ADD COLUMN IF NOT EXISTS image_url_light TEXT;

ALTER TABLE public.hero_content
  DROP CONSTRAINT IF EXISTS hero_content_background_treatment_check;

ALTER TABLE public.hero_content
  ADD CONSTRAINT hero_content_background_treatment_check
  CHECK (background_treatment IN ('immersive', 'immersive-dark', 'light-editorial', 'subtle-grid', 'split-visual', 'dark-contrast'));

ALTER TABLE public.hero_content
  ALTER COLUMN background_treatment SET DEFAULT 'immersive';
