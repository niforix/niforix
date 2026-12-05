-- Niforix Corporate Website & CMS
-- Migration 002: Row Level Security (RLS) Policies

-- Helper function: checks whether the current authenticated user has an admin/editor role
CREATE OR REPLACE FUNCTION public.is_cms_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role IN ('super_admin', 'admin', 'editor')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = auth.uid()
      AND role = 'super_admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER STABLE;

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.page_seo ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.navigation_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.industries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;

-- PROFILES
CREATE POLICY "Users can view own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id OR public.is_cms_admin());
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id OR public.is_super_admin());

-- USER ROLES
CREATE POLICY "Users can view own roles" ON public.user_roles
  FOR SELECT USING (auth.uid() = user_id OR public.is_cms_admin());
CREATE POLICY "Super admins manage roles" ON public.user_roles
  FOR ALL USING (public.is_super_admin()) WITH CHECK (public.is_super_admin());

-- WEBSITE SETTINGS & PAGE SEO (Public read, Admin write)
CREATE POLICY "Public read website_settings" ON public.website_settings
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage website_settings" ON public.website_settings
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read page_seo" ON public.page_seo
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage page_seo" ON public.page_seo
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- HERO CONTENT (Public read published & enabled, Admin full access)
CREATE POLICY "Public read published hero" ON public.hero_content
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage hero" ON public.hero_content
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- HOMEPAGE SECTIONS
CREATE POLICY "Public read published homepage sections" ON public.homepage_sections
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage homepage sections" ON public.homepage_sections
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- NAVIGATION ITEMS
CREATE POLICY "Public read enabled navigation" ON public.navigation_items
  FOR SELECT USING (is_enabled = TRUE OR public.is_cms_admin());
CREATE POLICY "Admin manage navigation" ON public.navigation_items
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- SERVICES
CREATE POLICY "Public read published services" ON public.services
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage services" ON public.services
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- INDUSTRIES
CREATE POLICY "Public read published industries" ON public.industries
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage industries" ON public.industries
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- PROJECTS, PROJECT_SERVICES, PROJECT_IMAGES
CREATE POLICY "Public read published projects" ON public.projects
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage projects" ON public.projects
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read project_services" ON public.project_services
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage project_services" ON public.project_services
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read project_images" ON public.project_images
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage project_images" ON public.project_images
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- ARTICLES, CATEGORIES, AUTHORS
CREATE POLICY "Public read article_categories" ON public.article_categories
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage article_categories" ON public.article_categories
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read authors" ON public.authors
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage authors" ON public.authors
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read published articles" ON public.articles
  FOR SELECT USING (
    (status = 'published' AND (published_at IS NULL OR published_at <= NOW()))
    OR public.is_cms_admin()
  );
CREATE POLICY "Admin manage articles" ON public.articles
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- TEAM, PARTNERS, TESTIMONIALS
CREATE POLICY "Public read published team" ON public.team_members
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage team" ON public.team_members
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read published partners" ON public.partners
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage partners" ON public.partners
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

CREATE POLICY "Public read published testimonials" ON public.testimonials
  FOR SELECT USING (status = 'published' OR public.is_cms_admin());
CREATE POLICY "Admin manage testimonials" ON public.testimonials
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());

-- ENQUIRIES (Public can insert via API/anon, only Admins can read/update/delete)
CREATE POLICY "Public submit enquiries" ON public.enquiries
  FOR INSERT WITH CHECK (TRUE);
CREATE POLICY "Admin manage enquiries" ON public.enquiries
  FOR SELECT USING (public.is_cms_admin());
CREATE POLICY "Admin update enquiries" ON public.enquiries
  FOR UPDATE USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());
CREATE POLICY "Admin delete enquiries" ON public.enquiries
  FOR DELETE USING (public.is_cms_admin());

-- MEDIA ASSETS
CREATE POLICY "Public read media_assets" ON public.media_assets
  FOR SELECT USING (TRUE);
CREATE POLICY "Admin manage media_assets" ON public.media_assets
  FOR ALL USING (public.is_cms_admin()) WITH CHECK (public.is_cms_admin());
