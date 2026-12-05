# SUPABASE DATABASE ARCHITECTURE & RLS SPECIFICATION

**Status:** Authoritative Schema & Security Reference  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`CMS_ADMIN.md`](CMS_ADMIN.md) · [`DEVELOPMENT_RULES.md`](DEVELOPMENT_RULES.md)

---

## 1. Schema Design Principles

1. **Proper Relational Modelling:** Every content domain has a dedicated, typed PostgreSQL table with `UUID` primary keys (`gen_random_uuid()`), explicit foreign keys, check constraints, and `TIMESTAMPTZ` audit columns (`created_at`, `updated_at`). Never collapse domain entities into a single unstructured JSON table.
2. **Targeted `JSONB` Usage:** `JSONB` is used strictly for bounded, document-like sub-structures attached to a single parent entity—such as `articles.content_blocks`, `services.delivery_approach`, `website_settings.social_links`, and `homepage_sections.config`.
3. **Slug Uniqueness:** Every routable public entity (`services`, `industries`, `projects`, `articles`, `article_categories`, `authors`, `partners`) enforces a `UNIQUE` constraint on `slug`, and `page_seo` enforces `UNIQUE(route_path)`.
4. **Explicit Publication Lifecycle:** Content tables enforce `status` check constraints (`'draft'`, `'published'`, `'archived'`, plus `'scheduled'` on `articles`) so drafts are never leaked to anonymous visitors.
5. **Automated Timestamps & Profiles:** `public.handle_updated_at()` automatically updates `updated_at` across all 19 timestamped tables, and `public.handle_new_user()` automatically creates a `public.profiles` row whenever a user is added to `auth.users`.

---

## 2. Migration & Seed Inventory

All SQL files reside in `supabase/` and are **implemented in repository source** (requiring execution in a live Supabase project once credentials are supplied):

1. [`supabase/migrations/001_initial_schema.sql`](../supabase/migrations/001_initial_schema.sql) — Defines extensions, trigger functions, all 20 relational tables, constraints, and performance indexes.
2. [`supabase/migrations/002_rls_policies.sql`](../supabase/migrations/002_rls_policies.sql) — Defines `is_cms_admin()` / `is_super_admin()` security-definer helpers, enables RLS on all 20 tables, and establishes granular `SELECT` / `INSERT` / `UPDATE` / `DELETE` policies.
3. [`supabase/migrations/003_hero_slides_and_floating_stage.sql`](../supabase/migrations/003_hero_slides_and_floating_stage.sql) — Extends `public.hero_content` with `headline_accent`, `media_type` (`image` | `illustration`), `overlay_opacity`, `floating_scroll`, `autoplay_seconds`, `slides` (`JSONB`), and `floating-immersive` / `immersive-dark` constraints.
4. [`supabase/migrations/004_hero_adaptive_treatment.sql`](../supabase/migrations/004_hero_adaptive_treatment.sql) — Adds `image_url_light` (`TEXT`) and `'immersive'` to `public.hero_content.background_treatment` (setting `'immersive'` as default) for theme-adaptive light/dark hero slides.
5. [`supabase/seed.sql`](../supabase/seed.sql) — Inserts clearly labelled initial development records (`website_settings`, multi-slide floating `hero_content`, 7 `homepage_sections`, 6 `services`, 7 `industries`, 4 `article_categories`, and 1 editorial `author`).

---

## 3. Complete Table Reference

All 18 originally planned tables **plus** 2 supporting relational tables (`project_services` join table and `page_seo` route overrides) are defined in `001_initial_schema.sql`:

| Table | Primary Key | Key Relationships & Unique Constraints | Responsibility & Status |
| :--- | :--- | :--- | :--- |
| `profiles` | `id UUID` | FK → `auth.users(id) ON DELETE CASCADE` | Stores admin/user display name, email, avatar, and job title. Auto-populated via trigger. *(Implemented in SQL & read in `admin.ts`)* |
| `user_roles` | `id UUID` | FK `user_id` → `auth.users(id) ON DELETE CASCADE`, `UNIQUE(user_id, role)` | Role-based access assignments (`super_admin`, `admin`, `editor`, `viewer`). Indexed on `user_id`. *(Implemented & enforced)* |
| `website_settings` | `id UUID` | Singleton configuration row | Global site name, tagline, logos, contact email/phone/address/hours, `social_links` (`JSONB`), default SEO, footer text, and About page mission/vision/values/approach. *(Implemented)* |
| `page_seo` | `id UUID` | `UNIQUE(route_path)` | Per-route SEO title, description, OG image, canonical URL, and `no_index` overrides. *(Table & `/admin/seo` UI implemented; public page `generateMetadata` consumption planned)* |
| `hero_content` | `id UUID` | Indexed on `status` | CMS-controlled homepage hero copy, CTAs, media URL/alt/position, background treatment, text alignment, layout variant, `is_enabled`, and `status`. *(Implemented)* |
| `homepage_sections` | `id UUID` | `UNIQUE(section_key)`, indexed on `display_order` | Controls visibility (`is_enabled`), ordering (`display_order`), headings, descriptions, CTAs, images, and `config` (`JSONB`) for homepage bands. *(Implemented)* |
| `navigation_items` | `id UUID` | Self-FK `parent_id` → `navigation_items(id)`, indexed on `(location, display_order)` | Header and footer navigation items (`header`, `footer_company`, `footer_services`, `footer_legal`). *(Header consumption & `/admin/navigation` implemented; footer DB consumption planned)* |
| `services` | `id UUID` | `UNIQUE(slug)`, indexed on `(status, display_order)` | Core technology practices with overview, `problems_addressed` (`JSONB`), `capabilities` (`JSONB`), `delivery_approach` (`JSONB`), CTAs, SEO fields, and `status`. *(Implemented)* |
| `industries` | `id UUID` | `UNIQUE(slug)`, indexed on `(status, display_order)` | Target sectors with descriptions, `challenges` (`JSONB`), `solutions` (`JSONB`), cover media, SEO fields, and `status`. *(Implemented)* |
| `projects` | `id UUID` | `UNIQUE(slug)`, FK `industry_id` → `industries(id) ON DELETE SET NULL` | Case studies with optional authorised `client_name`, `challenge`, `solution`, `deliverables` (`JSONB`), `technologies` (`JSONB`), cover media, `project_url`, and `status`. *(Implemented)* |
| `project_services` | `(project_id, service_id)` | Composite PK; FKs → `projects(id)` & `services(id)` `ON DELETE CASCADE` | Many-to-many join linking projects to related services. *(Table & RLS implemented; admin UI multi-select wiring planned)* |
| `project_images` | `id UUID` | FK `project_id` → `projects(id) ON DELETE CASCADE`, indexed on `(project_id, display_order)` | Ordered gallery images and captions per project. *(Table, RLS & public detail rendering implemented; admin gallery upload UI planned)* |
| `article_categories` | `id UUID` | `UNIQUE(slug)` | Topic taxonomy for Blog articles. *(Table, seed & public filter implemented; dedicated admin CRUD modal planned)* |
| `authors` | `id UUID` | `UNIQUE(slug)` | Author profiles (`name`, `role`, `bio`, `avatar_url`, `social_links`) for Blog posts. *(Table, seed, public single-row attribution, and automatic create/match on save in `/admin/blog` implemented; dedicated full-profile CRUD modal planned)* |
| `articles` | `id UUID` | `UNIQUE(slug)`, FK `category_id` → `article_categories(id)`, FK `author_id` → `authors(id)` | Blog articles storing structured `content_blocks` (`JSONB`), `reading_time_minutes`, SEO fields, `status` (`draft`, `published`, `scheduled`, `archived`), `published_at`, and `scheduled_at`. *(Implemented)* |
| `team_members` | `id UUID` | — | Leadership and team profiles (`name`, `role`, `department`, `bio`, `photo_url`, `linkedin_url`, `is_leadership`, `status`). *(Implemented)* |
| `partners` | `id UUID` | `UNIQUE(slug)` | Verified technology partners with light/dark logos, category, website URL, and `status`. *(Table & `/admin/partners` implemented; public section planned once verified partners exist)* |
| `testimonials` | `id UUID` | — | Authorised client quotes (`quote`, `author_name`, `author_role`, `organisation`, `status`). *(Table & `/admin/testimonials` implemented; public section planned once authorised quotes exist)* |
| `enquiries` | `id UUID` | Indexed on `(status, created_at DESC)` | Contact/project submissions with triage `status` (`new`, `in_review`, `contacted`, `qualified`, `closed`, `spam`) and `internal_notes`. *(Implemented)* |
| `media_assets` | `id UUID` | `UNIQUE(public_id)`, FK `uploaded_by` → `auth.users(id) ON DELETE SET NULL` | Cloudinary asset registry storing `url`, `secure_url`, dimensions, byte size, format, `alt_text`, and folder. *(Implemented)* |

---

## 4. Row Level Security (RLS) Matrix

RLS is **mandatory on every table** in `public`. Two `SECURITY DEFINER STABLE` helper functions govern administrative privileges:

- `public.is_cms_admin()` — Returns `TRUE` when `auth.uid()` holds `super_admin`, `admin`, or `editor` in `public.user_roles`.
- `public.is_super_admin()` — Returns `TRUE` when `auth.uid()` holds `super_admin` in `public.user_roles`.

| Table Group | Anonymous / Public Access | Authenticated Admin (`is_cms_admin()`) | Super Admin (`is_super_admin()`) |
| :--- | :--- | :--- | :--- |
| `profiles` | None | `SELECT` all; `UPDATE` own profile | `UPDATE` any profile |
| `user_roles` | None | `SELECT` own/all roles | Full `ALL` (grant/revoke roles) |
| `website_settings`, `page_seo`, `article_categories`, `authors`, `media_assets`, `project_services`, `project_images` | `SELECT` | Full `ALL` (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) | Full `ALL` |
| `hero_content`, `homepage_sections`, `services`, `industries`, `projects`, `team_members`, `partners`, `testimonials` | `SELECT` **only** where `status = 'published'` | Full `ALL` (including drafts & archived rows) | Full `ALL` |
| `articles` | `SELECT` **only** where `status = 'published'` and `(published_at IS NULL OR published_at <= NOW())` | Full `ALL` | Full `ALL` |
| `navigation_items` | `SELECT` **only** where `is_enabled = TRUE` | Full `ALL` | Full `ALL` |
| `enquiries` | `INSERT` **only** (cannot read, update, or delete) | `SELECT`, `UPDATE`, `DELETE` | Full `ALL` |

> **Viewer Role Note:** `user_roles.role` permits `'viewer'` at the schema level for future read-only audit accounts, while `is_cms_admin()` and `getAdminSession()` intentionally restrict CMS dashboard access and write privileges to `'super_admin'`, `'admin'`, and `'editor'`.

> **Supabase API Role Grants:** On fresh Supabase projects where migrations are pasted via the SQL Editor, ensure `anon`, `authenticated`, and `service_role` hold schema/table privileges (`GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role; GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon; GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated, service_role; GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated, service_role;`) so PostgreSQL RLS policies govern access cleanly without `permission denied for table ...` errors.

---

## 5. Migration & Seed Conventions

1. **Sequential Numbering:** All future schema changes must be added as new numbered SQL files in `supabase/migrations/` (e.g. `003_add_project_service_policies.sql`). Never rewrite already-applied historical migrations in shared environments.
2. **Idempotent DDL:** Prefer `IF NOT EXISTS`, `DROP TRIGGER IF EXISTS`, and explicit constraint names so migrations are safe and auditable.
3. **RLS Mandatory on New Tables:** Any migration introducing a new table **must** enable `ROW LEVEL SECURITY` and define explicit policies in the same migration or an accompanying RLS migration before deployment.
4. **Type Synchronisation:** Whenever columns or enums change in SQL, update `src/types/cms.ts`, `src/lib/validations.ts`, `src/lib/cms/queries.ts`, and `src/lib/cms/actions.ts` in the same pull request.
5. **Seed Discipline:** `supabase/seed.sql` must remain idempotent (`ON CONFLICT DO NOTHING`) and contain only clearly labelled development placeholders—never fabricated client metrics or unverified personnel data.
