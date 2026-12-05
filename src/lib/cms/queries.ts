import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import {
  FALLBACK_ARTICLES,
  FALLBACK_AUTHORS,
  FALLBACK_CATEGORIES,
  FALLBACK_HERO,
  FALLBACK_HOMEPAGE_SECTIONS,
  FALLBACK_INDUSTRIES,
  FALLBACK_NAVIGATION,
  FALLBACK_PARTNERS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_TEAM,
  FALLBACK_TESTIMONIALS,
  FALLBACK_WEBSITE_SETTINGS,
} from '@/lib/fallback-data';
import type {
  Article,
  ArticleCategory,
  Author,
  Enquiry,
  HeroContent,
  HomepageSection,
  Industry,
  MediaAsset,
  NavigationItem,
  PageSeo,
  Partner,
  Project,
  Service,
  TeamMember,
  Testimonial,
  WebsiteSettings,
} from '@/types/cms';

async function getDb() {
  if (!isSupabaseConfigured()) return null;
  return createServerSupabaseClient();
}

export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_WEBSITE_SETTINGS;

  const { data } = await supabase
    .from('website_settings')
    .select('*')
    .limit(1)
    .maybeSingle();

  return (data as WebsiteSettings) || FALLBACK_WEBSITE_SETTINGS;
}

export async function getPublishedHero(): Promise<HeroContent | null> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_HERO;

  const { data } = await supabase
    .from('hero_content')
    .select('*')
    .eq('status', 'published')
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!data) return FALLBACK_HERO;
  return data as HeroContent;
}

export async function getLatestHeroForAdmin(): Promise<HeroContent> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_HERO;

  const { data } = await supabase
    .from('hero_content')
    .select('*')
    .order('updated_at', { ascending: false })
    .limit(1)
    .maybeSingle();

  return (data as HeroContent) || FALLBACK_HERO;
}

export async function getHomepageSections(includeAll = false): Promise<HomepageSection[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_HOMEPAGE_SECTIONS;

  let query = supabase
    .from('homepage_sections')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeAll) {
    query = query.eq('status', 'published').eq('is_enabled', true);
  }

  const { data } = await query;
  if (!data || data.length === 0) return FALLBACK_HOMEPAGE_SECTIONS;
  return data as HomepageSection[];
}

export async function getNavigationItems(location?: string): Promise<NavigationItem[]> {
  const supabase = await getDb();
  if (!supabase) {
    return location
      ? FALLBACK_NAVIGATION.filter((n) => n.location === location)
      : FALLBACK_NAVIGATION;
  }

  let query = supabase
    .from('navigation_items')
    .select('*')
    .eq('is_enabled', true)
    .order('display_order', { ascending: true });

  if (location) {
    query = query.eq('location', location);
  }

  const { data } = await query;
  if (!data || data.length === 0) {
    return location
      ? FALLBACK_NAVIGATION.filter((n) => n.location === location)
      : FALLBACK_NAVIGATION;
  }
  return data as NavigationItem[];
}

export async function getPublishedServices(includeAll = false): Promise<Service[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_SERVICES;

  let query = supabase
    .from('services')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeAll) {
    query = query.eq('status', 'published');
  }

  const { data } = await query;
  if (!data || data.length === 0) return includeAll ? [] : FALLBACK_SERVICES;
  return data as Service[];
}

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  const supabase = await getDb();
  if (!supabase) {
    return FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from('services')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (data) return data as Service;
  return FALLBACK_SERVICES.find((s) => s.slug === slug) ?? null;
}

export async function getPublishedIndustries(includeAll = false): Promise<Industry[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_INDUSTRIES;

  let query = supabase
    .from('industries')
    .select('*')
    .order('display_order', { ascending: true });

  if (!includeAll) {
    query = query.eq('status', 'published');
  }

  const { data } = await query;
  if (!data || data.length === 0) return includeAll ? [] : FALLBACK_INDUSTRIES;
  return data as Industry[];
}

export async function getIndustryBySlug(slug: string): Promise<Industry | null> {
  const supabase = await getDb();
  if (!supabase) {
    return FALLBACK_INDUSTRIES.find((i) => i.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from('industries')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (data) return data as Industry;
  return FALLBACK_INDUSTRIES.find((i) => i.slug === slug) ?? null;
}

export async function getPublishedProjects(includeAll = false): Promise<Project[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_PROJECTS;

  let query = supabase
    .from('projects')
    .select('*, industry:industries(*), images:project_images(*)')
    .order('display_order', { ascending: true });

  if (!includeAll) {
    query = query.eq('status', 'published');
  }

  const { data } = await query;
  if (!data || data.length === 0) return includeAll ? [] : FALLBACK_PROJECTS;
  return data as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const supabase = await getDb();
  if (!supabase) {
    return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from('projects')
    .select('*, industry:industries(*), images:project_images(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (data) return data as Project;
  return FALLBACK_PROJECTS.find((p) => p.slug === slug) ?? null;
}

export async function getPublishedArticles(includeAll = false): Promise<Article[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_ARTICLES;

  let query = supabase
    .from('articles')
    .select('*, category:article_categories(*), author:authors(*)')
    .order('published_at', { ascending: false });

  if (!includeAll) {
    query = query.eq('status', 'published');
  }

  const { data } = await query;
  if (!data || data.length === 0) return includeAll ? [] : FALLBACK_ARTICLES;
  return data as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const supabase = await getDb();
  if (!supabase) {
    return FALLBACK_ARTICLES.find((a) => a.slug === slug) ?? null;
  }

  const { data } = await supabase
    .from('articles')
    .select('*, category:article_categories(*), author:authors(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();

  if (data) return data as Article;
  return FALLBACK_ARTICLES.find((a) => a.slug === slug) ?? null;
}

export async function getArticleCategories(): Promise<ArticleCategory[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_CATEGORIES;

  const { data } = await supabase
    .from('article_categories')
    .select('*')
    .order('display_order', { ascending: true });

  if (!data || data.length === 0) return FALLBACK_CATEGORIES;
  return data as ArticleCategory[];
}

export async function getAuthors(): Promise<Author[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_AUTHORS;

  const { data } = await supabase.from('authors').select('*').order('name');
  if (!data || data.length === 0) return FALLBACK_AUTHORS;
  return data as Author[];
}

export async function getTeamMembers(includeAll = false): Promise<TeamMember[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_TEAM;

  let query = supabase.from('team_members').select('*').order('display_order', { ascending: true });
  if (!includeAll) query = query.eq('status', 'published');
  const { data } = await query;
  return (data as TeamMember[]) ?? [];
}

export async function getPartners(includeAll = false): Promise<Partner[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_PARTNERS;

  let query = supabase.from('partners').select('*').order('display_order', { ascending: true });
  if (!includeAll) query = query.eq('status', 'published');
  const { data } = await query;
  return (data as Partner[]) ?? [];
}

export async function getTestimonials(includeAll = false): Promise<Testimonial[]> {
  const supabase = await getDb();
  if (!supabase) return FALLBACK_TESTIMONIALS;

  let query = supabase.from('testimonials').select('*').order('display_order', { ascending: true });
  if (!includeAll) query = query.eq('status', 'published');
  const { data } = await query;
  return (data as Testimonial[]) ?? [];
}

export async function getEnquiries(): Promise<Enquiry[]> {
  const supabase = await getDb();
  if (!supabase) return [];
  const { data } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });
  return (data as Enquiry[]) ?? [];
}

export async function getMediaAssets(): Promise<MediaAsset[]> {
  const supabase = await getDb();
  if (!supabase) return [];
  const { data } = await supabase
    .from('media_assets')
    .select('*')
    .order('created_at', { ascending: false });
  return (data as MediaAsset[]) ?? [];
}

export async function getPageSeoList(): Promise<PageSeo[]> {
  const supabase = await getDb();
  if (!supabase) return [];
  const { data } = await supabase.from('page_seo').select('*').order('route_path');
  return (data as PageSeo[]) ?? [];
}

export async function getPageSeoByRoute(routePath: string): Promise<PageSeo | null> {
  const supabase = await getDb();
  if (!supabase) return null;
  const { data } = await supabase
    .from('page_seo')
    .select('*')
    .eq('route_path', routePath)
    .maybeSingle();
  return (data as PageSeo) ?? null;
}
