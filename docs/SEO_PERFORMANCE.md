# TECHNICAL SEO, ACCESSIBILITY & PERFORMANCE STANDARDS

**Status:** Authoritative SEO & Web Vitals Standard  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`UI_UX_GUIDELINES.md`](UI_UX_GUIDELINES.md) · [`CMS_ADMIN.md`](CMS_ADMIN.md)

---

## 1. Technical SEO Architecture

### 1.1 Next.js Metadata API

- **Root Defaults (`src/app/layout.tsx`):** Dynamically resolves `website_settings` via `generateMetadata()`, setting `metadataBase` from `getSiteUrl()` (`NEXT_PUBLIC_SITE_URL`), title template (`%s | Niforix`), default description, canonical base URL, Open Graph (`website`), and Twitter (`summary_large_image`) cards.
- **Dynamic Detail Routes:**
  - `/services/[slug]` (`generateMetadata` resolves `service.seo_title || service.title` and `service.seo_description || service.hero_description`)
  - `/industries/[slug]` (`generateMetadata` resolves `industry.seo_title` and `industry.seo_description`)
  - `/work/[slug]` (`generateMetadata` resolves `project.seo_title` and `project.seo_description`)
  - `/blog/[slug]` (`generateMetadata` resolves `article.seo_title` and `article.seo_description`)
- **Admin Isolation:** `/admin/login` and `/admin/(dashboard)/layout.tsx` explicitly set `robots: { index: false, follow: false }`.

> **Current Implementation Gap (Planned):** `public.page_seo` and `getPageSeoByRoute(routePath)` are implemented in the database and `/admin/seo`, while static top-level pages (`/about`, `/services`, `/industries`, `/work`, `/blog`, `/contact`) currently export static `metadata` constants. When wiring route-level SEO overrides, convert those pages to `generateMetadata()` merging `getPageSeoByRoute()` with explicit `alternates.canonical` and `openGraph.images`.

### 1.2 XML Sitemap & `robots.txt`

- **`src/app/sitemap.ts`:** Dynamically generates `/sitemap.xml` combining all static public routes (`/`, `/about`, `/about/why-us`, `/about/team`, `/about/careers`, `/services`, `/industries`, `/work`, `/media`, `/media/news`, `/blog`, `/contact`, `/privacy-policy`, `/terms-of-service`, `/cookies-policy`) with published slugs from `services`, `industries`, `projects`, and `articles`, using entity `updated_at` timestamps.
- **`src/app/robots.ts`:** Generates `/robots.txt` allowing `/` for all user agents, disallowing `/admin/` and `/api/`, and advertising `${baseUrl}/sitemap.xml`.

### 1.3 Structured Data (JSON-LD) & Breadcrumbs

- **Organization Schema:** Injected as `application/ld+json` in `src/app/layout.tsx` populated from `website_settings` (`name`, `url`, `description`, `email`, `sameAs` social profiles).
- **Breadcrumb Navigation:** Semantic `<nav aria-label="Breadcrumb">` trails are rendered on `/services/[slug]`, `/industries/[slug]`, `/work/[slug]`, and `/blog/[slug]`. *(Planned enhancement: emit matching `BreadcrumbList` and `Article` JSON-LD schemas on detail templates).*

---

## 2. Semantic HTML & Accessibility Standards

1. **Heading Hierarchy:** Every page must render **exactly one `<h1>`** describing the primary page subject, followed by logical `<h2>` → `<h3>` nesting without skipped levels.
2. **Landmarks & Skip Navigation:** `SiteHeader` renders an accessible `"Skip to main content"` link targeting `<main id="main-content">` in `src/app/(public)/layout.tsx`. Pages use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, and `<footer>` appropriately.
3. **Interactive Semantics:** Navigation links use `next/link` (`<a>`), while state toggles (theme switcher, mega-menu trigger, filter pills, dialogs) use `<button type="button">` with `aria-expanded` / `aria-label`. Never attach `onClick` handlers to non-interactive `<div>` or `<span>` elements.
4. **Images & Icons:** Content images must supply meaningful `alt` attributes sourced from CMS `*_alt` columns (or descriptive fallbacks). Purely decorative Lucide icons must carry `aria-hidden="true"`.
5. **Contrast & Focus:** All text/surface pairs in Light and Dark modes must meet WCAG 2.1 AA contrast ratios (`4.5:1` normal text, `3:1` large text and UI boundaries), and keyboard `:focus-visible` outlines (`2px solid var(--ring)`) must never be removed without an accessible replacement ring.

---

## 3. Core Web Vitals & Performance Architecture

### Target Benchmarks

- **Largest Contentful Paint (LCP):** `< 2.2s`
- **Interaction to Next Paint (INP):** `< 150ms`
- **Cumulative Layout Shift (CLS):** `< 0.05` (target `0.00`)
- **Lighthouse Scores (Desktop & Mobile):** Performance `≥ 90`, Accessibility `≥ 95`, Best Practices `≥ 95`, SEO `≥ 95`

### Mandatory Performance Practices

1. **Server Components First:** Keep data fetching, markdown/block rendering (`ArticleBlockRenderer`), and static page sections on the server to minimise client JavaScript hydration payloads.
2. **Image Optimisation (`next/image`):**
   - Always use `next/image` rather than raw `<img>` tags for photographs and CMS media.
   - Set `priority` **only** on above-the-fold LCP visuals (Homepage `HeroSection` when not in `previewMode`, and detail page hero covers). Below-the-fold project, studio, and gallery images lazy-load automatically.
   - Always supply accurate `sizes` (e.g. `(max-width: 1024px) 100vw, 50vw`) and place `fill` images inside explicit aspect-ratio containers (`aspect-[16/11]`, `aspect-[4/3]`, `aspect-[16/10]`, `aspect-[21/9]`).
   - Remote hosts (`res.cloudinary.com`, `images.unsplash.com`) are allowlisted in `next.config.ts`; Cloudinary URLs should use `f_auto,q_auto` (`getOptimizedCloudinaryUrl()` in `src/lib/cloudinary.ts`).
3. **Font Optimisation (`next/font/google`):** `Poppins` (weights `300`, `400`, `500`, `600`, `700`) and `Geist_Mono` are self-hosted at build time in `src/app/layout.tsx` with `display: 'swap'` and CSS variable bindings (`--font-poppins`, `--font-geist-mono`), eliminating external Google Fonts network round-trips and font-swap layout shifts.
4. **Parallel Data Fetching:** Route components must fetch independent CMS resources concurrently with `Promise.all([...])`—never sequential `await` waterfalls.
5. **Caching & Revalidation:**
   - Public content pages declare `export const revalidate = 60` (ISR).
   - Admin server actions in `src/lib/cms/actions.ts` call `revalidatePath()` immediately upon content updates so fresh content propagates without waiting for TTL expiry or full rebuilds.
