# ADMIN DASHBOARD & CMS SPECIFICATION

**Status:** Authoritative CMS & Content Operations Guide  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`DATABASE.md`](DATABASE.md) · [`UI_UX_GUIDELINES.md`](UI_UX_GUIDELINES.md)

---

## 1. CMS Design Philosophy

The `/admin` portal is a **structured, domain-aware corporate CMS**, not a collection of disconnected forms and **not** an unconstrained drag-and-drop page builder.

### Editable Content vs. Fixed Presentation Logic

To preserve Niforix's visual quality over years of content updates:

- **Administrators control:** Headlines, copy, structured lists, case study narratives, article blocks, CTA labels/URLs, media assets, section ordering/visibility, supported layout variants, publication statuses (`draft` / `published` / `archived`), enquiry triage states, and SEO metadata.
- **Engineering controls (fixed in code):** Typography scales, colour tokens, spacing rhythm, corner radii, responsive grid breakpoints, animation physics, and accessibility semantics.

Administrators must **never** be asked to enter Tailwind classes, arbitrary hex colours, raw pixel margins, or raw HTML scripts.

---

## 2. Authentication, Roles & Deletion Safeguards

- **Entry & Sign-In:** Unauthenticated requests to `/admin/*` are intercepted by `src/proxy.ts` and redirected to `/admin/login?next=...`. `AdminLoginPage` (`src/app/admin/login/page.tsx`) checks `getAdminSession()` to redirect already-verified admins to `/admin`, and `AdminLoginForm` (`src/components/admin/login-form.tsx`) submits credentials to the `signInAdmin()` server action (`src/lib/cms/actions.ts`), which authenticates via Supabase Auth and verifies an active role in `public.user_roles` before redirecting (reporting the user's UUID if no role is assigned yet).
- **Server-Side Role Enforcement:** `AdminDashboardLayout` (`src/app/admin/(dashboard)/layout.tsx`) executes `await requireAdmin()` (`src/lib/auth/admin.ts`), requiring both an authenticated Supabase user and an active role in `public.user_roles` (`super_admin`, `admin`, or `editor`). Every mutation in `src/lib/cms/actions.ts` re-verifies `requireAdmin()`.
- **Session Sign-Out:** The sidebar Sign Out action invokes `signOutAdmin()` (`supabase.auth.signOut()`) and redirects cleanly to `/admin/login`.
- **Destructive Action Safeguards:** Deleting any service, industry, project, article, team member, partner, testimonial, navigation link, enquiry, or Cloudinary asset requires explicit administrator confirmation prior to invoking the server delete action.

---

## 3. CMS-Controlled Homepage Hero (`/admin/hero`)

The homepage hero is **100% database-driven** (`public.hero_content` → `getPublishedHero()` → `HeroSection`). Production hero copy must never be hardcoded into `src/app/(public)/page.tsx`.

### Supported Hero Controls (`src/components/admin/hero-manager.tsx`)

| Control | Field | Behaviour |
| :--- | :--- | :--- |
| Section Visibility | `is_enabled` | Hides or displays the hero band on `/` without deleting stored copy |
| Floating Scroll Curtain | `floating_scroll` | Keeps the centered hero headline and CTA buttons floating in view (`sticky top-0`) while the next homepage section glides over on scroll |
| Multi-Slide Carousel | `slides` (`HeroSlide[]` `JSONB`) | Add, reorder, and delete multiple hero slides; Slide 1 automatically syncs to top-level `hero_content` fields |
| Eyebrow Badge | `eyebrow` | Optional uppercase label paired with the Brand Yellow accent dot |
| Two-Line Editorial Headline | `headline`, `headline_accent` | Primary bold line plus optional expressive italic second line (e.g. *Enabling Possibilities.* / *Stay Ahead.*) |
| Supporting Copy | `supporting_text` | Centered concise supporting value proposition |
| Primary & Secondary CTAs | `primary_cta_*`, `secondary_cta_*` | Per-slide toggleable primary and secondary action buttons |
| Picture or Illustration | `image_url_light`, `image_url`, `image_alt`, `media_type`, `image_position` | Supports paired light-mode (`image_url_light`) and dark-mode (`image_url`) full-cover photographs (`image`) or vector/isometric graphics (`illustration`, including `.svg`) via signed Cloudinary upload (`niforix/hero`) or built-in light+dark library presets |
| Layout & Stage Controls | `layout_variant`, `background_treatment`, `overlay_opacity`, `autoplay_seconds` | Default `floating-immersive` + `immersive` adaptive light/dark stage (renders light hero in light mode and dark `#06070C` hero stage in dark mode) with bottom-left pause/prev/next controls and bottom-right slide progress bars; also supports `split`, `centered`, and `editorial-wide` |
| Live Preview | **Live Preview Tab** | Renders the interactive `HeroSection` (`previewMode={true}`) to test slide transitions and copy before publishing |
| Workflow Actions | `status` | **Save Draft** (`draft`) or **Publish Hero** (`published` + `revalidatePath('/')`) |

---

## 4. Admin Dashboard Modules Inventory

All 15 routes under `src/app/admin/(dashboard)/` are implemented and wired to `AdminShell` (`src/components/admin/admin-shell.tsx`):

| Route | Component | Implemented Capabilities | Planned Refinements |
| :--- | :--- | :--- | :--- |
| `/admin` | `AdminOverviewPage` | Entity counts (Services, Industries, Projects, Blog, New Enquiries), active hero summary, and live integration health badges (Supabase, Cloudinary, Resend) | Recent activity audit feed |
| `/admin/hero` | `HeroManager` | Full hero editing, Cloudinary upload, layout/background selectors, Save Draft / Publish, and Live Preview tab | Multi-version hero history |
| `/admin/homepage` | `HomepageManager` | Enable/disable toggle, up/down section reordering, eyebrow/title/description/CTA editing, and Company Intro image upload | Explicit multi-select pickers for `config.featured_service_ids`, `featured_project_ids`, and `featured_article_ids` |
| `/admin/services` | `ServicesManager` | Create, edit, reorder (`display_order`), feature toggle, draft/publish/archive, Cloudinary hero upload, capabilities & problems lists, delete confirmation | Structured step-by-step editor for `delivery_approach` stages & SEO fields in dialog |
| `/admin/industries` | `IndustriesManager` | Create, edit, draft/publish/archive, sector challenges & solutions lists, delete confirmation | Cover image upload & SEO fields in dialog |
| `/admin/projects` | `ProjectsManager` | Create, edit, client authorisation toggle (`client_authorized`), industry assignment, challenge/solution/deliverables/technologies, cover upload, draft/publish/archive, delete | Multi-select UI for `project_services` join table and gallery manager for `project_images` |
| `/admin/blog` | `BlogManager` + `BlockEditor` | Full blog post CRUD, custom CMS-independent block editor (Headings H2–H4, Paragraphs, Bulleted/Numbered Lists, Quotes, Cloudinary Images, Code Blocks, Link Cards, Embeds), automatic reading-time calculation, category selection, **Author Name** input with existing-author autocomplete & automatic `public.authors` resolution/creation, cover image upload (`niforix/blog`) + live preview + alt text, SEO metadata, draft/publish/scheduled/archive (`/admin/insights` redirects here) | Datetime input + automated cron/query promotion for `scheduled` status; inline CRUD modals for `article_categories` and full author profiles |
| `/admin/team` | `TeamManager` | Add and remove verified leadership/team members (`name`, `role`, `bio`) reflected on `/about` | Edit modal, photo upload (`CloudinaryUploadButton`), department, LinkedIn URL & ordering controls |
| `/admin/partners` | `PartnersManager` | Add and remove verified technology partners (`name`, `category`, `website_url`) | Logo upload (light/dark), edit modal, and public partner showcase activation once verified records exist |
| `/admin/testimonials` | `TestimonialsManager` | Add and remove authorised client quotes (`quote`, `author_name`, `author_role`, `organisation`) | Edit modal and public testimonial section activation once verified quotes exist |
| `/admin/enquiries` | `EnquiriesManager` | Review contact submissions, update triage status (`new`, `in_review`, `contacted`, `qualified`, `closed`, `spam`), save `internal_notes`, delete confirmation | CSV export & status filter tabs |
| `/admin/navigation` | `NavigationManager` | Add and delete navigation links across `header`, `footer_company`, `footer_services`, and `footer_legal` | Reorder/edit controls and wiring `SiteFooter` to consume `footer_*` database rows |
| `/admin/settings` | `SettingsManager` | Edit site name, tagline, email, phone, office address, business hours, footer text, About intro/mission/vision, social links, and default SEO | Logo light/dark uploaders and structured editors for `about_values` / `about_approach` |
| `/admin/seo` | `SeoManager` | Create/upsert and delete per-route SEO overrides (`route_path`, `title`, `description`) in `public.page_seo` | Canonical/`no_index`/OG image inputs + wiring public static pages to merge `getPageSeoByRoute()` |
| `/admin/media` | `MediaManager` | Signed Cloudinary uploads (`niforix/library`), visual asset grid, one-click URL copy, and synchronised Cloudinary + Supabase deletion | Alt-text editing & folder filter |

---

## 5. Blog Custom Block Editor Specification

Per project architecture rules, **Tiptap is not used**. Article bodies are stored in `articles.content_blocks` (`JSONB`) as a strictly typed `ArticleBlock[]` array (`src/types/cms.ts`), authored in `src/components/admin/block-editor.tsx` and rendered semantically in `src/components/blog/block-renderer.tsx`:

1. `heading` (`level: 2 | 3 | 4`, `text`)
2. `paragraph` (`text`)
3. `list` (`style: 'unordered' | 'ordered'`, `items: string[]`)
4. `quote` (`text`, optional `attribution`)
5. `image` (`url`, `alt`, optional `caption` — supports direct Cloudinary upload)
6. `code` (`language`, `code`, optional `filename`)
7. `link_card` (`title`, `url`, optional `description`)
8. `embed` (`url`, `title`, optional `provider`)

Reading time (`reading_time_minutes`) is computed deterministically via `estimateReadingTime()` (`src/lib/utils.ts`) whenever an article is saved.
