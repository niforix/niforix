import { z } from 'zod';

export const enquirySchema = z.object({
  full_name: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z.string().trim().max(40).optional().or(z.literal('')),
  organisation: z.string().trim().max(160).optional().or(z.literal('')),
  service_interest: z.string().trim().min(2, 'Please select a service of interest').max(120),
  subject: z.string().trim().min(3, 'Please enter a brief subject').max(200),
  project_description: z
    .string()
    .trim()
    .min(20, 'Please share at least 20 characters describing your goals or requirements')
    .max(5000),
  website_honeypot: z.string().max(0).optional(), // Spam trap: must remain empty
  source_page: z.string().max(200).optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const heroSlideSchema = z.object({
  id: z.string().min(1),
  eyebrow: z.string().trim().max(100).optional().nullable(),
  headline: z.string().trim().min(2, 'Slide headline is required').max(180),
  headline_accent: z.string().trim().max(180).optional().nullable(),
  supporting_text: z.string().trim().min(6, 'Slide supporting text is required').max(600),
  primary_cta_label: z.string().trim().min(1).max(60),
  primary_cta_href: z.string().trim().min(1).max(240),
  primary_cta_enabled: z.boolean(),
  secondary_cta_label: z.string().trim().max(60).optional().nullable(),
  secondary_cta_href: z.string().trim().max(240).optional().nullable(),
  secondary_cta_enabled: z.boolean().optional(),
  image_url: z.string().trim().max(500).optional().nullable(),
  image_url_light: z.string().trim().max(500).optional().nullable(),
  image_alt: z.string().trim().max(240).optional().nullable(),
  media_type: z.enum(['image', 'illustration']),
  image_position: z.enum(['center', 'top', 'bottom', 'left', 'right']).optional(),
});

export const heroContentSchema = z.object({
  id: z.string().optional(),
  eyebrow: z.string().trim().max(100).optional().nullable(),
  headline: z.string().trim().min(2, 'Headline is required').max(180),
  headline_accent: z.string().trim().max(180).optional().nullable(),
  supporting_text: z.string().trim().min(6, 'Supporting text is required').max(600),
  primary_cta_label: z.string().trim().min(1).max(60),
  primary_cta_href: z.string().trim().min(1).max(240),
  primary_cta_enabled: z.boolean(),
  secondary_cta_label: z.string().trim().min(1).max(60),
  secondary_cta_href: z.string().trim().min(1).max(240),
  secondary_cta_enabled: z.boolean(),
  image_url: z.string().trim().max(500).optional().nullable(),
  image_url_light: z.string().trim().max(500).optional().nullable(),
  image_alt: z.string().trim().max(240).optional().nullable(),
  media_type: z.enum(['image', 'illustration']).optional(),
  image_position: z.enum(['center', 'top', 'bottom', 'left', 'right']),
  background_treatment: z.enum([
    'immersive',
    'immersive-dark',
    'light-editorial',
    'subtle-grid',
    'split-visual',
    'dark-contrast',
  ]),
  text_alignment: z.enum(['left', 'center']),
  layout_variant: z.enum(['floating-immersive', 'split', 'centered', 'editorial-wide']),
  overlay_opacity: z.number().int().min(0).max(90).optional(),
  floating_scroll: z.boolean().optional(),
  autoplay_seconds: z.number().int().min(3).max(30).optional(),
  slides: z.array(heroSlideSchema).optional(),
  is_enabled: z.boolean(),
  status: z.enum(['draft', 'published', 'archived']),
});

export const serviceSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(160),
  slug: z.string().trim().min(2).max(160),
  short_description: z.string().trim().min(10).max(400),
  hero_description: z.string().trim().min(10).max(600),
  hero_image_url: z.string().trim().optional().nullable(),
  hero_image_alt: z.string().trim().optional().nullable(),
  icon_name: z.string().trim().min(1).max(60),
  overview: z.string().trim().min(20),
  problems_addressed: z.array(z.string().trim().min(1)),
  capabilities: z.array(z.string().trim().min(1)),
  delivery_approach: z.array(
    z.object({
      step: z.string().trim().min(1),
      title: z.string().trim().min(1),
      description: z.string().trim().min(1),
    })
  ),
  cta_label: z.string().trim().min(1).max(80),
  cta_href: z.string().trim().min(1).max(240),
  is_featured: z.boolean(),
  display_order: z.number().int().min(0),
  seo_title: z.string().trim().optional().nullable(),
  seo_description: z.string().trim().optional().nullable(),
  status: z.enum(['draft', 'published', 'archived']),
});

export const industrySchema = z.object({
  id: z.string().uuid().optional(),
  name: z.string().trim().min(2).max(120),
  slug: z.string().trim().min(2).max(140),
  short_description: z.string().trim().min(10).max(400),
  description: z.string().trim().min(20),
  cover_image_url: z.string().trim().optional().nullable(),
  cover_image_alt: z.string().trim().optional().nullable(),
  icon_name: z.string().trim().min(1).max(60),
  challenges: z.array(z.string().trim().min(1)),
  solutions: z.array(z.string().trim().min(1)),
  is_featured: z.boolean(),
  display_order: z.number().int().min(0),
  seo_title: z.string().trim().optional().nullable(),
  seo_description: z.string().trim().optional().nullable(),
  status: z.enum(['draft', 'published', 'archived']),
});

export const projectSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(2).max(200),
  slug: z.string().trim().min(2).max(200),
  client_name: z.string().trim().optional().nullable(),
  client_authorized: z.boolean(),
  short_description: z.string().trim().min(10).max(400),
  description: z.string().trim().min(20),
  challenge: z.string().trim().min(10),
  solution: z.string().trim().min(10),
  deliverables: z.array(z.string().trim().min(1)),
  technologies: z.array(z.string().trim().min(1)),
  cover_image_url: z.string().trim().optional().nullable(),
  cover_image_alt: z.string().trim().optional().nullable(),
  industry_id: z.string().uuid().optional().nullable(),
  project_url: z.string().trim().optional().nullable(),
  is_featured: z.boolean(),
  display_order: z.number().int().min(0),
  seo_title: z.string().trim().optional().nullable(),
  seo_description: z.string().trim().optional().nullable(),
  status: z.enum(['draft', 'published', 'archived']),
});
