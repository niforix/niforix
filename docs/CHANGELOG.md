# ARCHITECTURAL & IMPLEMENTATION CHANGELOG

**Status:** Living Project Decision Log  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`PROJECT.md`](PROJECT.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md)

Record meaningful architectural, design system, schema, dependency, and CMS workflow changes here in reverse chronological order. Do not log trivial typo or formatting edits.

---

## [2026-12-05] — Align ESLint Peer Dependency (`^9.39.5`) for Clean Vercel Builds

- **Change:** Pinned `eslint` devDependency to `^9.39.5` in `package.json` (`package-lock.json` updated) and updated `docs/TECH_STACK.md`.
- **Reason:** Eliminate `ERESOLVE` peer dependency warnings during Vercel `npm install` caused by `eslint@10` conflicting with `eslint-plugin-import`, `eslint-plugin-jsx-a11y`, and `eslint-plugin-react` inside `eslint-config-next@16.5.0`.
- **Affected Areas:** `package.json`, `package-lock.json`, `docs/{TECH_STACK,CHANGELOG}.md`.

---

## [2026-12-04] — Server-Side Admin Sign-In, Redirect Loop Fix & Database Mutation Hardening

- **Change:**
  - Replaced browser-side Supabase sign-in in `AdminLoginForm` (`src/components/admin/login-form.tsx`) with the `signInAdmin()` Server Action (`src/lib/cms/actions.ts`), which authenticates via `createServerSupabaseClient()`, checks `public.user_roles` immediately, signs out non-admin accounts with an actionable message showing the user UUID, and avoids client-side CORS/extension `Failed to fetch` errors.
  - Fixed an infinite redirect loop between `src/proxy.ts` and `requireAdmin()` for signed-in users without a `user_roles` row by removing the blind `/admin/login` redirect in `proxy.ts` and handling verified-admin redirects inside `src/app/admin/login/page.tsx` via `getAdminSession()`.
  - Added an `isUuid()` guard across CMS save/upsert server actions (`hero_content`, `homepage_sections`, `services`, `industries`, `projects`, `articles`, `team_members`, `partners`, `testimonials`, `navigation_items`, `website_settings`, `page_seo`) and expanded `revalidatePath()` coverage to `/about/team` and `/media/news`.
  - Documented required PostgreSQL schema/table `GRANT` statements for fresh Supabase projects in `README.md` and `docs/DATABASE.md`.
- **Reason:** Ensure reliable first-admin login, clear role-provisioning feedback, and safe CMS persistence from both empty fallback states and populated Supabase tables.
- **Affected Areas:** `src/proxy.ts`, `src/app/admin/login/page.tsx`, `src/components/admin/login-form.tsx`, `src/lib/cms/actions.ts`, `README.md`, `docs/{ARCHITECTURE,CMS_ADMIN,DATABASE,CHANGELOG}.md`.

---

## [2026-12-04] — Plain-English Pitch Copy Refinement & Homepage Final CTA Simplification

- **Change:**
  - Refined public copy across `about/page.tsx`, `services/page.tsx`, `services/[slug]/page.tsx`, `industries/[slug]/page.tsx`, `work/page.tsx`, `work/[slug]/page.tsx`, `contact/page.tsx`, `media/page.tsx`, `media/news/page.tsx`, and `src/lib/fallback-data.ts` so technical explanations read like a clear, approachable pitch for everyday internet users.
  - Removed the two secondary bullet items (*"Experienced Technical & Advisory Team"* and *"Clear Planning & Dependable Support"*) beneath the `FinalCtaSection` description in `src/components/home/homepage-sections.tsx`.
- **Reason:** Make Niforix's capabilities and value proposition immediately understandable to non-technical decision-makers while keeping the homepage CTA strip clean and focused.
- **Affected Areas:** `src/app/(public)/{about,services,industries,work,contact,media}/**`, `src/components/home/homepage-sections.tsx`, `src/lib/fallback-data.ts`.

---

## [2026-12-04] — Full-Width Viewport & Draggable Floating Overlay Scrollbar

- **Change:**
  - Hid the browser's reserved right-hand scrollbar gutter in `src/app/globals.css` (`scrollbar-width: none` and `::-webkit-scrollbar { display: none }`) so pages occupy 100% of the viewport width.
  - Built `FloatingScrollbar` (`src/components/ui/floating-scrollbar.tsx`), mounted globally in `src/app/layout.tsx`, rendering a compact floating pill thumb on the right edge that tracks scroll position via `requestAnimationFrame` and supports click-and-drag scrolling synced with `Lenis` (`niforix:scroll-drag` custom event in `src/components/providers/smooth-scroll-provider.tsx`).
- **Reason:** Eliminate the static side scrollbar gutter for a full-bleed viewport presentation while preserving responsive drag-to-scroll control.
- **Affected Areas:** `src/app/globals.css`, `src/app/layout.tsx`, `src/components/ui/floating-scrollbar.tsx`, `src/components/providers/smooth-scroll-provider.tsx`, `docs/{UI_UX_GUIDELINES,ANIMATIONS,DEVELOPMENT_RULES,ARCHITECTURE,CHANGELOG}.md`.

---

## [2026-12-04] — Insights → Blog Rename, Single-Row Author/Date/Share Bar & Blog Cover Images

- **Change:**
  - Renamed routes, folders, and components from **Insights** to **Blog** (`/insights` → `/blog`, `/insights/[slug]` → `/blog/[slug]`, `/admin/insights` → `/admin/blog`, `InsightsDirectory` → `BlogDirectory`, `InsightsManager` → `BlogManager`, Cloudinary folder `niforix/insights` → `niforix/blog`) and added permanent redirects in `next.config.ts` so legacy `/insights` and `/admin/insights` URLs resolve cleanly.
  - Built `ArticleMetaShareBar` (`src/components/blog/article-meta-share-bar.tsx`) placing writer name, long-form publication date, reading time, and `SHARE` circular buttons (X, Facebook, LinkedIn, WhatsApp, Copy Link) on a single `border-y` row in `/blog/[slug]`, while removing the header category badge and bottom *"Back to all insights"* link.
  - Replaced the fixed author `<select>` in `BlogManager` (`src/components/admin/blog-manager.tsx`) with an **Author Name** input + `<datalist>` autocomplete, updating `upsertArticle()` in `src/lib/cms/actions.ts` to match or auto-create `public.authors` records on save.
  - Added `aspect-[16/10]` cover image thumbnails across `BlogDirectory`, Related Blog Posts on `/blog/[slug]`, and homepage blog preview cards (`src/components/home/homepage-sections.tsx`), plus live cover preview and alt-text editing in `BlogManager`; simplified `/blog` hero copy to *"Niforix Blog"*.
- **Reason:** Unify all editorial terminology under **Blog**, streamline the article header metadata and sharing UX, connect per-post writer attribution directly to the dashboard, and ensure every blog card displays its attached visual.
- **Affected Areas:** `next.config.ts`, `src/app/(public)/blog/**`, `src/app/admin/(dashboard)/blog/page.tsx`, `src/components/blog/**`, `src/components/admin/{blog-manager,block-editor,admin-shell}.tsx`, `src/components/home/homepage-sections.tsx`, `src/components/layout/{site-header,site-footer}.tsx`, `src/lib/cms/actions.ts`, `src/app/sitemap.ts`, `docs/*`.

---

## [2026-12-03] — About Dropdown (Why Us, Our Team, Careers), Light-First Adaptive Hero & Unified Hero Dark Mode

- **Change:**
  - Added a compact `About` dropdown (and mobile accordion) in `SiteHeader` (`src/components/layout/site-header.tsx`) linking to **Why Us** (`/about/why-us`), **Our Team** (`/about/team`), and **Careers** (`/about/careers`), created the three dedicated public pages, and registered them in `src/app/sitemap.ts`.
  - Rebuilt the homepage `HeroSection` (`src/components/home/hero-section.tsx`) to render in **light mode by default** (`#F5F6FB` stage, light isometric illustrations `hero-slide-1-light.svg`..`hero-slide-3-light.svg`, light contrast scrim, Brand Blue/ink typography and controls) and switch seamlessly to the existing `#06070C` dark hero stage with dark illustrations when `.dark` mode is active. Updated transparent hero header styling in `SiteHeader` to be theme-aware.
  - Applied the hero dark palette (`#06070C` background, `#0B0D16` cards/secondary, `#12162A` popovers, `#1F2338` borders, `#04050A` footer) across all `.dark` semantic tokens in `src/app/globals.css`.
  - Added `supabase/migrations/004_hero_adaptive_treatment.sql`, `image_url_light` support across types, validations, fallback/seed data, and dual Light/Dark artwork uploads & previews in `HeroManager` (`src/components/admin/hero-manager.tsx`).
- **Reason:** Provide clear navigation for About subpages, align the default homepage hero with Niforix's light-led corporate identity while preserving the dark hero experience in dark mode, and unify the dark theme palette sitewide.
- **Affected Areas:** `src/app/globals.css`, `src/components/layout/site-header.tsx`, `src/app/(public)/layout.tsx`, `src/app/(public)/about/{why-us,team,careers}/page.tsx`, `src/components/home/hero-section.tsx`, `src/components/admin/hero-manager.tsx`, `public/images/hero-slide-*-light.svg`, `src/types/cms.ts`, `src/lib/validations.ts`, `src/lib/fallback-data.ts`, `supabase/migrations/004_hero_adaptive_treatment.sql`, `supabase/seed.sql`, `src/app/sitemap.ts`, `docs/{UI_UX_GUIDELINES,PROJECT,DATABASE,CMS_ADMIN,CHANGELOG}.md`.

---

## [2026-12-03] — Clear, Accessible Business Language Audit Across Public Copy

- **Change:** Simplified public-facing copy across `src/lib/fallback-data.ts`, `src/components/home/homepage-sections.tsx`, and inner pages (`/services`, `/industries`, `/contact`), replacing overly technical jargon (such as `observability`, `configuration drift`, `LLM`, `pgvector`, `OpenTelemetry`, `Terraform`, `Kubernetes`, `BSS/OSS`, `day-two operations`) with clear, plain explanations of what Niforix builds and supports for clients.
- **Reason:** Ensure visitors from any business or institutional background immediately understand Niforix's services, industries, and value proposition without irrelevant technical buzzwords.
- **Affected Areas:** `src/lib/fallback-data.ts`, `src/components/home/homepage-sections.tsx`, `src/app/(public)/services/page.tsx`, `src/app/(public)/industries/page.tsx`, `src/app/(public)/contact/page.tsx`.

---

## [2026-12-03] — Navbar Media Dropdown (News & Blog) + Dedicated /media & /media/news Routes

- **Change:** Replaced `Insights` in the navbar with `Media` (`src/components/layout/site-header.tsx`, `src/lib/fallback-data.ts`) featuring an accessible dropdown (and mobile accordion) linking to **News** (`/media/news` for events attended, partnerships, and company announcements) and **Blog** (`/insights` for technical writings). Created `/media` (`src/app/(public)/media/page.tsx`) and `/media/news` (`src/app/(public)/media/news/page.tsx`), separated news vs. technical blog categories in `fallback-data.ts` and `supabase/seed.sql`, and updated `SiteFooter`, `sitemap.ts`, and `docs/PROJECT.md`.
- **Reason:** Separate technical blog writings from company news, events, and partnership announcements under a clean Media menu.
- **Affected Areas:** `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/app/(public)/media/**`, `src/app/(public)/insights/page.tsx`, `src/app/sitemap.ts`, `src/lib/fallback-data.ts`, `supabase/seed.sql`, `docs/PROJECT.md`.

---

## [2026-12-03] — Direct Navbar Services Link & Refined Services Overview Page

- **Change:** Removed the Services dropdown/mega-menu from `SiteHeader` (`src/components/layout/site-header.tsx`) so clicking `Services` navigates directly to `/services`; softened the dark navy hero grid opacity on `/services` (`src/app/(public)/services/page.tsx`) for clear text legibility; removed the `"Practice 01..06"` pills from service cards; and enforced explicit `display_order` sorting across all 6 services.
- **Reason:** Simplify header navigation to direct page links and eliminate visual noise on the `/services` banner and practice cards.
- **Affected Areas:** `src/components/layout/site-header.tsx`, `src/app/(public)/layout.tsx`, `src/app/(public)/services/page.tsx`.

---

## [2026-12-03] — Official Niforix Logo Integrated Sitewide

- **Change:** Saved the official Niforix corporate wordmark to `public/images/niforix-logo.png` (`1024×229`), updated `BrandLogo` (`src/components/ui/brand-logo.tsx`) to render it via `next/image` (supporting CMS `website_settings.logo_light_url` / `logo_dark_url` overrides), and updated `SiteHeader`, `SiteFooter`, `fallback-data.ts`, and `supabase/seed.sql`.
- **Reason:** Replace the temporary geometric placeholder mark with the official company logo across all public and administrative pages (light-surface asset applied across all placements until a dedicated dark-surface inverse asset is supplied).
- **Affected Areas:** `public/images/niforix-logo.png`, `src/components/ui/brand-logo.tsx`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/lib/fallback-data.ts`, `supabase/seed.sql`.

---

## [2026-12-03] — Renamed & Repositioned Third Service Card to Internet Governance & Data Privacy

- **Change:** Renamed `Cybersecurity & Digital Trust` to `Internet Governance & Data Privacy` (`slug: 'internet-governance-data-privacy'`), updated its practice description/capabilities, and moved it to the 3rd service position (`display_order: 3`), shifting IT Consulting (`4`), Managed Technology Services (`5`), and IT Infrastructure & Cloud Solutions (`6`).
- **Reason:** Reflect the updated practice name and card hierarchy requested by leadership.
- **Affected Areas:** `src/lib/fallback-data.ts`, `supabase/seed.sql`, `src/components/home/services-tab-showcase.tsx`.

---

## [2026-12-03] — Removed Pre-Heading Eyebrow Kickers & Yellow-Dot Labels Sitewide

- **Change:** Removed small uppercase eyebrow/kicker labels and yellow indicator dots above headings across `SectionHeading` (`src/components/ui/section-heading.tsx`), `HeroSection`, `WhyChooseUsSection`, `about`, `services`, `industries`, `work`, `insights`, `contact`, legal pages, `not-found.tsx`, `fallback-data.ts`, and `supabase/seed.sql`.
- **Reason:** Eliminate decorative small kicker text above main headings across the entire site so sections open cleanly and directly with their primary headings.
- **Affected Areas:** `src/components/ui/section-heading.tsx`, `src/components/home/*`, `src/app/(public)/**`, `src/app/not-found.tsx`, `src/lib/fallback-data.ts`, `supabase/seed.sql`.

---

## [2026-12-03] — Simplified Services Grid & Updated Service Ordering

- **Change:** Removed `ServicesTabShowcase` from the homepage `ServicesOverviewSection` (`src/components/home/homepage-sections.tsx`) so the section displays the 6 structured practice cards directly, and reordered `FALLBACK_SERVICES` (`src/lib/fallback-data.ts`) and `supabase/seed.sql` to: (1) Artificial Intelligence & Emerging Technologies, (2) Software Engineering & Development, (3) IT Consulting & Digital Transformation, (4) Managed Technology Services, (5) IT Infrastructure & Cloud Solutions, (6) Cybersecurity & Digital Trust.
- **Reason:** Eliminate redundant showcase card clutter above the 6-card grid and reflect the prioritised service hierarchy.
- **Affected Areas:** `src/components/home/homepage-sections.tsx`, `src/lib/fallback-data.ts`, `supabase/seed.sql`.

---

## [2026-12-03] — Centered Background-Free Post-Hero Executive Statement

- **Change:** Refined the post-hero `CompanyIntroSection` (`src/components/home/homepage-sections.tsx`) into a clean, restrained centered statement (`20px–25px`, `max-w-3xl`, no top eyebrow and no secondary smaller text below) in plain corporate language covering software, cloud infrastructure, and artificial intelligence, paired with a Brand Blue italic closing phrase.
- **Reason:** Keep the post-hero intro concise, direct, properly scaled, and free of top/bottom visual clutter.
- **Affected Areas:** `src/components/home/homepage-sections.tsx`, `src/lib/fallback-data.ts`, `supabase/seed.sql`.

---

## [2026-12-03] — Minimal 4-Column Corporate Footer & Cookies Policy Route

- **Change:** Restructured `SiteFooter` (`src/components/layout/site-footer.tsx`) into the clean 4-column `#0E1116` layout (*Brand & Bio*, *Our Company*, *Community*, *Our Social Media* with `40px` circular white icon badges), removed bottom-bar clutter (no admin link or language switcher), positioned `Terms of Service`, `Privacy Policy`, and `Cookies Policy` cleanly along the bottom legal row, and added `/cookies-policy` (`src/app/(public)/cookies-policy/page.tsx` + `sitemap.ts`).
- **Reason:** Match the approved reference footer hierarchy and uncluttered bottom legal bar.
- **Affected Areas:** `src/components/layout/site-footer.tsx`, `src/app/(public)/cookies-policy/page.tsx`, `src/app/sitemap.ts`, `docs/PROJECT.md`.

---

## [2026-12-03] — Tenece-Inspired Geometric Typography, Layered Black Ink, Colour Pairing & Button System

- **Change:** Adopted multi-weight `Poppins` (`300`, `400`, `500`, `600`, `700`), introduced layered black ink tokens (`--ink-strong: #000000`, `--foreground: #0e1116`, `--ink-lead: #1d1e21`, `--foreground-secondary: #4f4f50`) and soft indigo tint surfaces (`--surface-tint: #eaeff9`), refined corporate button radii (`9px`) and hover transitions, built the interactive `ServicesTabShowcase`, upgraded `SiteFooter` to a `#0E1116` deep off-black corporate footer with `500`/`300` weight contrast, and aligned homepage + inner pages.
- **Reason:** Incorporate Tenece's authoritative typographic weight differentiation, crisp pure-black vs. muted-charcoal hierarchy, rationed brand accent borders/tints, and tactile primary/secondary button craft while preserving Niforix's Brand Blue (`#1A1F71`), Brand Yellow (`#F7B600`), Qucoon-inspired floating hero, and full dark-mode support.
- **Affected Areas:** `src/app/layout.tsx`, `src/app/globals.css`, `src/components/ui/button.tsx`, `src/components/ui/section-heading.tsx`, `src/components/layout/site-header.tsx`, `src/components/layout/site-footer.tsx`, `src/components/home/services-tab-showcase.tsx`, `src/components/home/homepage-sections.tsx`, `src/app/(public)/about/page.tsx`, `src/app/(public)/services/page.tsx`, `src/app/(public)/industries/page.tsx`, `src/app/(public)/contact/page.tsx`, `docs/UI_UX_GUIDELINES.md`.

---

## [2026-12-03] — Qucoon-Inspired Floating Full-Viewport Multi-Slide Hero & CMS Illustration Support

- **Change:** Upgraded `HeroSection`, `SiteHeader`, `HeroManager` (`/admin/hero`), TypeScript/Zod schemas, fallback/seed data, and added `supabase/migrations/003_hero_slides_and_floating_stage.sql` plus three isometric 3D vector illustrations (`public/images/hero-slide-1..3.svg`).
- **Reason:** Align the homepage hero directly with the approved Qucoon visual and interaction model: centered two-line typography (bold headline + expressive italic accent line) and centered CTA button(s) floating over a full-viewport visual stage during scroll, paired with bottom-left playback controls, bottom-right progress indicators, transparent top-of-scroll header overlay, and full CMS management for multiple pictures or illustrations.
- **Affected Areas:** `src/components/home/hero-section.tsx`, `src/components/layout/site-header.tsx`, `src/components/ui/brand-logo.tsx`, `src/components/admin/hero-manager.tsx`, `src/components/admin/cloudinary-upload-button.tsx`, `src/app/(public)/layout.tsx`, `src/app/(public)/page.tsx`, `src/types/cms.ts`, `src/lib/validations.ts`, `src/lib/fallback-data.ts`, `supabase/migrations/003_hero_slides_and_floating_stage.sql`, `supabase/seed.sql`, `public/images/hero-slide-*.svg`, `docs/*`.
- **Implications:** GSAP `ScrollTrigger` handles outer floating stage depth (`floatingStageRef` / `bgParallaxRef`) while Framer Motion `AnimatePresence` handles inner slide transitions—maintaining strict single-owner DOM node separation and `prefers-reduced-motion` compliance.

---

## [2026-12-03] — Project Documentation & Engineering Governance System Established

- **Change:** Created the authoritative `docs/` governance suite (`PROJECT.md`, `UI_UX_GUIDELINES.md`, `TECH_STACK.md`, `ARCHITECTURE.md`, `DATABASE.md`, `CMS_ADMIN.md`, `ANIMATIONS.md`, `SEO_PERFORMANCE.md`, `DEVELOPMENT_RULES.md`, `CHANGELOG.md`) and updated root `AGENTS.md` (preserving Next.js 16 CLI agent blocks) and `README.md`.
- **Reason:** Establish a permanent engineering and design source of truth prior to subsequent feature iterations, preventing architectural drift, unapproved dependencies, token inconsistencies, and undocumented assumptions.
- **Affected Areas:** `AGENTS.md`, `README.md`, `docs/*`.
- **Implications:** All future human and AI contributions must consult `AGENTS.md` and the corresponding `docs/*.md` specifications before modifying code, and keep documentation synchronised with implementation changes. Documented current implementation gaps (such as `page_seo` public route consumption, `project_services` / `project_images` admin UI pickers, and scheduled article automation) transparently for upcoming sprints.

---

## [2026-12-03] — Initial Platform Architecture, Public Website & Custom CMS Scaffolded

- **Change:** Architected and implemented the foundational Niforix corporate website and custom CMS on Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`, and Tailwind CSS `4.3.3`.
- **Key Architectural & Design Decisions:**
  1. **Brand & Theme System:** Established central CSS variable tokens in `src/app/globals.css` featuring a white-led neutral corporate light theme (default), accessible charcoal dark theme (`#111114` / `#18181D` / `#202027` with contrast-lifted `#777CE0` interactive blue), official Brand Blue (`#1A1F71`) and Brand Yellow (`#F7B600`), and Apple-inspired restrained corner radii (`10px`–`28px`).
  2. **Separated Motion Triad:** Integrated Lenis (`SmoothScrollProvider`) with GSAP's ticker (`ScrollTrigger`) for public scroll choreography (`GsapScrollSection`) alongside Framer Motion for UI transitions and menus, with full `prefers-reduced-motion` support and explicit exclusion of React Three Fiber.
  3. **Relational Supabase Schema & RLS:** Authored `001_initial_schema.sql` (20 relational tables), `002_rls_policies.sql` (public published read vs. `is_cms_admin()` write enforcement), `seed.sql`, and `src/lib/fallback-data.ts` for resilient pre-credential development.
  4. **Next.js 16 `proxy.ts` Adoption:** Adopted Next.js 16's `src/proxy.ts` convention instead of deprecated `middleware.ts` for `/admin` session refresh and unauthenticated route protection, paired with server-side `requireAdmin()` role checks.
  5. **CMS-Controlled Hero & Custom Block Editor:** Built `/admin/hero` with live `HeroSection` preview and `/admin/insights` with a custom CMS-independent `BlockEditor` (no Tiptap), plus signed Cloudinary media management and Zod + honeypot + Resend enquiry handling (`POST /api/enquiries`).
- **Affected Areas:** `src/**`, `supabase/**`, `public/images/**`, `.env.example`, `next.config.ts`.
