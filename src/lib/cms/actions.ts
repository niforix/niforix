'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { requireAdmin } from '@/lib/auth/admin';
import { slugify } from '@/lib/utils';
import { heroContentSchema } from '@/lib/validations';
import type {
  ArticleBlock,
  ArticleStatus,
  EnquiryStatus,
  HeroContent,
  HomepageSection,
  Industry,
  NavigationItem,
  PageSeo,
  Partner,
  Project,
  PublishStatus,
  Service,
  TeamMember,
  Testimonial,
  WebsiteSettings,
} from '@/types/cms';

export interface ActionResult<T = unknown> {
  success: boolean;
  error?: string;
  data?: T;
}

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isUuid(value?: string | null): value is string {
  return Boolean(value && UUID_REGEX.test(value));
}

async function getAdminDb() {
  await requireAdmin();
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }
  return supabase;
}

export async function signInAdmin(input: {
  email: string;
  password: string;
}): Promise<ActionResult> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) {
      return {
        success: false,
        error: 'Supabase is not configured. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local and restart the dev server.',
      };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: input.email.trim(),
      password: input.password,
    });

    if (error || !data.user) {
      return {
        success: false,
        error: error?.message || 'Unable to sign in. Please check your email and password.',
      };
    }

    const { data: rolesData, error: rolesError } = await supabase
      .from('user_roles')
      .select('role')
      .eq('user_id', data.user.id);

    const allowedRoles = ['super_admin', 'admin', 'editor'];
    const hasCmsAccess =
      !rolesError && (rolesData ?? []).some((row) => allowedRoles.includes(row.role));

    if (!hasCmsAccess) {
      await supabase.auth.signOut();
      return {
        success: false,
        error: rolesError
          ? `Signed in, but could not verify admin role (${rolesError.message}). Make sure migrations 001 and 002 have been run in Supabase.`
          : `Your account signed in, but it does not have admin access yet. Assign a role in public.user_roles for user ID: ${data.user.id}`,
      };
    }

    return { success: true };
  } catch (err) {
    return {
      success: false,
      error:
        err instanceof Error
          ? `Connection error: ${err.message}`
          : 'Unable to reach Supabase. Check NEXT_PUBLIC_SUPABASE_URL in .env.local.',
    };
  }
}

export async function signOutAdmin() {
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect('/admin/login');
}

// ============================================================================
// HERO MANAGEMENT
// ============================================================================
export async function saveHeroContent(
  input: Omit<HeroContent, 'id' | 'created_at' | 'updated_at'> & { id?: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const parsed = heroContentSchema.safeParse(input);
    if (!parsed.success) {
      return { success: false, error: parsed.error.issues[0]?.message || 'Invalid hero data' };
    }

    const payload = {
      ...parsed.data,
      published_at: parsed.data.status === 'published' ? new Date().toISOString() : null,
    };

    const { error } = isUuid(input.id)
      ? await supabase.from('hero_content').update(payload).eq('id', input.id)
      : await supabase.from('hero_content').insert(payload);

    if (error) return { success: false, error: error.message };

    revalidatePath('/');
    revalidatePath('/admin/hero');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save hero' };
  }
}

// ============================================================================
// HOMEPAGE SECTIONS
// ============================================================================
export async function saveHomepageSection(
  section: Partial<HomepageSection> & { id: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...rest } = section;
    const { error } = isUuid(id)
      ? await supabase.from('homepage_sections').update(rest).eq('id', id)
      : await supabase.from('homepage_sections').upsert(rest, { onConflict: 'section_key' });
    if (error) return { success: false, error: error.message };

    revalidatePath('/');
    revalidatePath('/admin/homepage');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update section' };
  }
}

export async function reorderHomepageSections(orderedIds: string[]): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    await Promise.all(
      orderedIds.map((id, index) =>
        supabase.from('homepage_sections').update({ display_order: index + 1 }).eq('id', id)
      )
    );
    revalidatePath('/');
    revalidatePath('/admin/homepage');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to reorder sections' };
  }
}

// ============================================================================
// SERVICES
// ============================================================================
export async function upsertService(
  input: Partial<Service> & { title: string; slug: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('services').update(payload).eq('id', id)
      : await supabase.from('services').insert(payload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/services');
    revalidatePath(`/services/${input.slug}`);
    revalidatePath('/admin/services');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save service' };
  }
}

export async function deleteService(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('services').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/services');
    revalidatePath('/admin/services');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete service' };
  }
}

// ============================================================================
// INDUSTRIES
// ============================================================================
export async function upsertIndustry(
  input: Partial<Industry> & { name: string; slug: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('industries').update(payload).eq('id', id)
      : await supabase.from('industries').insert(payload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/industries');
    revalidatePath(`/industries/${input.slug}`);
    revalidatePath('/admin/industries');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save industry' };
  }
}

export async function deleteIndustry(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('industries').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/industries');
    revalidatePath('/admin/industries');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete industry' };
  }
}

// ============================================================================
// PROJECTS
// ============================================================================
export async function upsertProject(
  input: Partial<Project> & { title: string; slug: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, industry, services, images, service_ids, ...payload } = input;
    void industry;
    void services;
    void images;
    void service_ids;

    const { error } = isUuid(id)
      ? await supabase.from('projects').update(payload).eq('id', id)
      : await supabase.from('projects').insert(payload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/work');
    revalidatePath(`/work/${input.slug}`);
    revalidatePath('/admin/projects');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save project' };
  }
}

export async function deleteProject(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/work');
    revalidatePath('/admin/projects');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete project' };
  }
}

// ============================================================================
// ARTICLES / BLOG
// ============================================================================
export async function upsertArticle(input: {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content_blocks: ArticleBlock[];
  cover_image_url?: string | null;
  cover_image_alt?: string | null;
  category_id?: string | null;
  author_id?: string | null;
  author_name?: string | null;
  reading_time_minutes: number;
  is_featured: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
  status: ArticleStatus;
  published_at?: string | null;
}): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, author_name, ...payload } = input;

    let resolvedAuthorId: string | null = payload.author_id ?? null;

    if (author_name !== undefined) {
      const trimmedName = author_name?.trim() || '';
      if (!trimmedName) {
        resolvedAuthorId = null;
      } else {
        const authorSlug = slugify(trimmedName) || `author-${Date.now()}`;
        const { data: existingAuthor, error: lookupError } = await supabase
          .from('authors')
          .select('id')
          .eq('slug', authorSlug)
          .maybeSingle();

        if (lookupError) {
          return { success: false, error: lookupError.message };
        }

        if (existingAuthor) {
          resolvedAuthorId = existingAuthor.id;
        } else {
          const { data: createdAuthor, error: createError } = await supabase
            .from('authors')
            .insert({
              name: trimmedName,
              slug: authorSlug,
              role: 'Author',
            })
            .select('id')
            .single();

          if (createError || !createdAuthor) {
            return {
              success: false,
              error: createError?.message || 'Failed to create author',
            };
          }
          resolvedAuthorId = createdAuthor.id;
        }
      }
    }

    const finalPayload = {
      ...payload,
      author_id: resolvedAuthorId,
      published_at:
        payload.status === 'published' && !payload.published_at
          ? new Date().toISOString()
          : payload.published_at,
    };

    const { error } = isUuid(id)
      ? await supabase.from('articles').update(finalPayload).eq('id', id)
      : await supabase.from('articles').insert(finalPayload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/blog');
    revalidatePath(`/blog/${input.slug}`);
    revalidatePath('/media/news');
    revalidatePath('/admin/blog');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save article' };
  }
}

export async function deleteArticle(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('articles').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/blog');
    revalidatePath('/media/news');
    revalidatePath('/admin/blog');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete article' };
  }
}

// ============================================================================
// TEAM, PARTNERS, TESTIMONIALS
// ============================================================================
export async function upsertTeamMember(
  input: Partial<TeamMember> & { name: string; role: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('team_members').update(payload).eq('id', id)
      : await supabase.from('team_members').insert(payload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/about');
    revalidatePath('/about/team');
    revalidatePath('/admin/team');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save team member' };
  }
}

export async function deleteTeamMember(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('team_members').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/about');
    revalidatePath('/about/team');
    revalidatePath('/admin/team');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete team member' };
  }
}

export async function upsertPartner(
  input: Partial<Partner> & { name: string; slug: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('partners').update(payload).eq('id', id)
      : await supabase.from('partners').insert(payload);
    if (error) return { success: false, error: error.message };
    revalidatePath('/media/news');
    revalidatePath('/admin/partners');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save partner' };
  }
}

export async function deletePartner(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('partners').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/media/news');
    revalidatePath('/admin/partners');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete partner' };
  }
}

export async function upsertTestimonial(
  input: Partial<Testimonial> & { quote: string; author_name: string; author_role: string; organisation: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('testimonials').update(payload).eq('id', id)
      : await supabase.from('testimonials').insert(payload);
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save testimonial' };
  }
}

export async function deleteTestimonial(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/testimonials');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete testimonial' };
  }
}

// ============================================================================
// ENQUIRIES, NAVIGATION, SETTINGS, SEO, MEDIA
// ============================================================================
export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus,
  internal_notes?: string
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase
      .from('enquiries')
      .update({ status, internal_notes })
      .eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/enquiries');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update enquiry' };
  }
}

export async function deleteEnquiry(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('enquiries').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/enquiries');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete enquiry' };
  }
}

export async function upsertNavigationItem(
  input: Partial<NavigationItem> & { label: string; href: string; location: NavigationItem['location'] }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('navigation_items').update(payload).eq('id', id)
      : await supabase.from('navigation_items').insert(payload);
    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/admin/navigation');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save navigation item' };
  }
}

export async function deleteNavigationItem(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('navigation_items').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath('/admin/navigation');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete navigation item' };
  }
}

export async function saveWebsiteSettings(
  input: Partial<WebsiteSettings> & { id?: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, created_at, updated_at, ...payload } = input;
    void created_at;
    void updated_at;

    const { error } = isUuid(id)
      ? await supabase.from('website_settings').update(payload).eq('id', id)
      : await supabase.from('website_settings').insert(payload);

    if (error) return { success: false, error: error.message };
    revalidatePath('/', 'layout');
    revalidatePath('/admin/settings');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save settings' };
  }
}

export async function upsertPageSeo(
  input: Partial<PageSeo> & { route_path: string; title: string; description: string }
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { id, ...payload } = input;
    const { error } = isUuid(id)
      ? await supabase.from('page_seo').update(payload).eq('id', id)
      : await supabase.from('page_seo').upsert(payload, { onConflict: 'route_path' });
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/seo');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to save SEO record' };
  }
}

export async function deletePageSeo(id: string): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from('page_seo').delete().eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/seo');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to delete SEO record' };
  }
}

export async function registerMediaAsset(asset: {
  public_id: string;
  url: string;
  secure_url: string;
  filename: string;
  format?: string;
  resource_type?: string;
  width?: number;
  height?: number;
  bytes?: number;
  alt_text?: string;
  folder?: string;
}): Promise<ActionResult> {
  try {
    const session = await requireAdmin();
    const supabase = await createServerSupabaseClient();
    if (!supabase) return { success: false, error: 'Supabase not configured' };

    const { error } = await supabase.from('media_assets').insert({
      ...asset,
      uploaded_by: session.userId,
    });

    if (error) return { success: false, error: error.message };
    revalidatePath('/admin/media');
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to record media asset' };
  }
}

export async function updateEntityStatus(
  table: 'services' | 'industries' | 'projects' | 'team_members' | 'partners' | 'testimonials',
  id: string,
  status: PublishStatus
): Promise<ActionResult> {
  try {
    const supabase = await getAdminDb();
    const { error } = await supabase.from(table).update({ status }).eq('id', id);
    if (error) return { success: false, error: error.message };
    revalidatePath('/');
    revalidatePath(`/admin/${table === 'team_members' ? 'team' : table}`);
    return { success: true };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Failed to update status' };
  }
}
