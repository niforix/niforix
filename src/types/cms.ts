export type PublishStatus = 'draft' | 'published' | 'archived';
export type ArticleStatus = 'draft' | 'published' | 'scheduled' | 'archived';
export type UserRole = 'super_admin' | 'admin' | 'editor' | 'viewer';
export type EnquiryStatus = 'new' | 'in_review' | 'contacted' | 'qualified' | 'closed' | 'spam';

export interface SocialLinks {
  linkedin?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
  github?: string;
  youtube?: string;
}

export interface CoreValue {
  title: string;
  description: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface WebsiteSettings {
  id: string;
  site_name: string;
  tagline: string;
  logo_light_url?: string | null;
  logo_dark_url?: string | null;
  favicon_url?: string | null;
  contact_email: string;
  contact_phone?: string | null;
  office_address?: string | null;
  business_hours?: string | null;
  social_links: SocialLinks;
  default_seo_title: string;
  default_seo_description: string;
  default_og_image_url?: string | null;
  footer_text: string;
  about_intro?: string | null;
  about_mission?: string | null;
  about_vision?: string | null;
  about_values: CoreValue[];
  about_approach: ProcessStep[];
  created_at?: string;
  updated_at?: string;
}

export interface PageSeo {
  id: string;
  route_path: string;
  title: string;
  description: string;
  og_image_url?: string | null;
  canonical_url?: string | null;
  no_index: boolean;
  created_at?: string;
  updated_at?: string;
}

export type HeroImagePosition = 'center' | 'top' | 'bottom' | 'left' | 'right';
export type HeroMediaType = 'image' | 'illustration';
export type HeroBackgroundTreatment =
  | 'immersive'
  | 'immersive-dark'
  | 'light-editorial'
  | 'subtle-grid'
  | 'split-visual'
  | 'dark-contrast';
export type HeroTextAlignment = 'left' | 'center';
export type HeroLayoutVariant =
  | 'floating-immersive'
  | 'split'
  | 'centered'
  | 'editorial-wide';

export interface HeroSlide {
  id: string;
  eyebrow?: string | null;
  headline: string;
  headline_accent?: string | null;
  supporting_text: string;
  primary_cta_label: string;
  primary_cta_href: string;
  primary_cta_enabled: boolean;
  secondary_cta_label?: string | null;
  secondary_cta_href?: string | null;
  secondary_cta_enabled?: boolean;
  /** Artwork shown in dark mode (and the default when no light artwork is set) */
  image_url?: string | null;
  /** Optional artwork shown in light mode */
  image_url_light?: string | null;
  image_alt?: string | null;
  media_type: HeroMediaType;
  image_position?: HeroImagePosition;
}

export interface HeroContent {
  id: string;
  eyebrow?: string | null;
  headline: string;
  headline_accent?: string | null;
  supporting_text: string;
  primary_cta_label: string;
  primary_cta_href: string;
  primary_cta_enabled: boolean;
  secondary_cta_label: string;
  secondary_cta_href: string;
  secondary_cta_enabled: boolean;
  image_url?: string | null;
  image_url_light?: string | null;
  image_alt?: string | null;
  media_type?: HeroMediaType;
  image_position: HeroImagePosition;
  background_treatment: HeroBackgroundTreatment;
  text_alignment: HeroTextAlignment;
  layout_variant: HeroLayoutVariant;
  overlay_opacity?: number;
  floating_scroll?: boolean;
  autoplay_seconds?: number;
  slides?: HeroSlide[];
  is_enabled: boolean;
  status: PublishStatus;
  published_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export type HomepageSectionKey =
  | 'company_intro'
  | 'services'
  | 'industries'
  | 'featured_projects'
  | 'why_choose_us'
  | 'insights'
  | 'blog'
  | 'final_cta';

export interface HomepageSectionConfig {
  featured_service_ids?: string[];
  featured_project_ids?: string[];
  featured_article_ids?: string[];
  items?: Array<{ title: string; description: string; icon?: string }>;
}

export interface HomepageSection {
  id: string;
  section_key: HomepageSectionKey | string;
  eyebrow?: string | null;
  title: string;
  subtitle?: string | null;
  description?: string | null;
  cta_label?: string | null;
  cta_href?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  is_enabled: boolean;
  display_order: number;
  config: HomepageSectionConfig;
  status: PublishStatus;
  created_at?: string;
  updated_at?: string;
}

export type NavigationLocation =
  | 'header'
  | 'footer_company'
  | 'footer_services'
  | 'footer_legal';

export interface NavigationItem {
  id: string;
  location: NavigationLocation;
  label: string;
  href: string;
  parent_id?: string | null;
  description?: string | null;
  icon_name?: string | null;
  is_external: boolean;
  is_enabled: boolean;
  display_order: number;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  hero_description: string;
  hero_image_url?: string | null;
  hero_image_alt?: string | null;
  icon_name: string;
  overview: string;
  problems_addressed: string[];
  capabilities: string[];
  delivery_approach: ProcessStep[];
  cta_label: string;
  cta_href: string;
  is_featured: boolean;
  display_order: number;
  seo_title?: string | null;
  seo_description?: string | null;
  og_image_url?: string | null;
  status: PublishStatus;
  published_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface Industry {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  description: string;
  cover_image_url?: string | null;
  cover_image_alt?: string | null;
  icon_name: string;
  challenges: string[];
  solutions: string[];
  is_featured: boolean;
  display_order: number;
  seo_title?: string | null;
  seo_description?: string | null;
  og_image_url?: string | null;
  status: PublishStatus;
  published_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  alt_text: string;
  caption?: string | null;
  display_order: number;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  client_name?: string | null;
  client_authorized: boolean;
  short_description: string;
  description: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  technologies: string[];
  cover_image_url?: string | null;
  cover_image_alt?: string | null;
  industry_id?: string | null;
  industry?: Industry | null;
  service_ids?: string[];
  services?: Service[];
  images?: ProjectImage[];
  project_url?: string | null;
  is_featured: boolean;
  display_order: number;
  seo_title?: string | null;
  seo_description?: string | null;
  og_image_url?: string | null;
  status: PublishStatus;
  published_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

// Custom CMS-independent Block-Based Rich Content (no Tiptap)
export type ArticleBlock =
  | { id: string; type: 'heading'; level: 2 | 3 | 4; text: string }
  | { id: string; type: 'paragraph'; text: string }
  | { id: string; type: 'list'; style: 'unordered' | 'ordered'; items: string[] }
  | { id: string; type: 'quote'; text: string; attribution?: string }
  | { id: string; type: 'image'; url: string; alt: string; caption?: string }
  | { id: string; type: 'code'; language: string; code: string; filename?: string }
  | { id: string; type: 'link_card'; title: string; url: string; description?: string }
  | { id: string; type: 'embed'; url: string; title: string; provider?: string };

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  display_order: number;
}

export interface Author {
  id: string;
  name: string;
  slug: string;
  role: string;
  bio?: string | null;
  avatar_url?: string | null;
  social_links?: SocialLinks;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content_blocks: ArticleBlock[];
  cover_image_url?: string | null;
  cover_image_alt?: string | null;
  category_id?: string | null;
  category?: ArticleCategory | null;
  author_id?: string | null;
  author?: Author | null;
  reading_time_minutes: number;
  is_featured: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  og_image_url?: string | null;
  status: ArticleStatus;
  published_at?: string | null;
  scheduled_at?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  department?: string | null;
  bio?: string | null;
  photo_url?: string | null;
  linkedin_url?: string | null;
  is_leadership: boolean;
  display_order: number;
  status: PublishStatus;
}

export interface Partner {
  id: string;
  name: string;
  slug: string;
  category?: string | null;
  description?: string | null;
  logo_light_url?: string | null;
  logo_dark_url?: string | null;
  website_url?: string | null;
  is_featured: boolean;
  display_order: number;
  status: PublishStatus;
}

export interface Testimonial {
  id: string;
  quote: string;
  author_name: string;
  author_role: string;
  organisation: string;
  avatar_url?: string | null;
  is_featured: boolean;
  display_order: number;
  status: PublishStatus;
}

export interface Enquiry {
  id: string;
  full_name: string;
  email: string;
  phone?: string | null;
  organisation?: string | null;
  service_interest: string;
  subject: string;
  project_description: string;
  status: EnquiryStatus;
  internal_notes?: string | null;
  source_page?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface MediaAsset {
  id: string;
  public_id: string;
  url: string;
  secure_url: string;
  filename: string;
  format?: string | null;
  resource_type: string;
  width?: number | null;
  height?: number | null;
  bytes?: number | null;
  alt_text?: string | null;
  folder: string;
  uploaded_by?: string | null;
  created_at: string;
}
