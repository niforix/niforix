# SYSTEM ARCHITECTURE & CODE ORGANISATION

**Status:** Authoritative Technical Architecture  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`TECH_STACK.md`](TECH_STACK.md) · [`DATABASE.md`](DATABASE.md) · [`CMS_ADMIN.md`](CMS_ADMIN.md) · [`DEVELOPMENT_RULES.md`](DEVELOPMENT_RULES.md)

---

## 1. High-Level Architectural Principles

1. **Server Components by Default:** Every page, layout, and static presentation module renders as a React Server Component unless browser interactivity (`useState`, `useEffect`, event handlers, Framer Motion, GSAP, Lenis, or Radix interactive primitives) requires `'use client'`.
2. **Strict Separation of Concerns:** Presentation components (`src/components/`) never construct raw database clients or embed secret credentials. All data reads flow through `src/lib/cms/queries.ts`, all CMS mutations flow through `src/lib/cms/actions.ts`, and external service integrations reside in `src/lib/cloudinary.ts` and `src/lib/email/resend.ts`.
3. **Public vs. Admin Chrome Isolation:** Next.js App Router route groups cleanly separate the public corporate experience (`src/app/(public)/`) from the protected CMS portal (`src/app/admin/(dashboard)/` and `src/app/admin/login/`) without polluting URL paths.
4. **Resilient Development Fallback Layer:** When external credentials are absent during local scaffolding or CI builds, `src/lib/supabase/config.ts` detects unconfigured services and `src/lib/cms/queries.ts` returns typed fallback structures from `src/lib/fallback-data.ts` while keeping `/admin` strictly locked behind authentication.

---

## 2. Actual Repository Folder Structure

```text
niforix/
├── docs/                                # Authoritative engineering & design documentation
├── public/
│   └── images/                          # Local fallback editorial imagery
├── supabase/
│   ├── migrations/
│   │   ├── 001_initial_schema.sql       # Relational tables, FKs, indexes & triggers
│   │   ├── 002_rls_policies.sql         # PostgreSQL Row Level Security policies
│   │   ├── 003_hero_slides_and_floating_stage.sql # Multi-slide floating hero schema
│   │   └── 004_hero_adaptive_treatment.sql        # Light/dark adaptive hero columns
│   └── seed.sql                         # Development seed records
├── src/
│   ├── proxy.ts                         # Next.js 16 request proxy (replaces deprecated middleware.ts)
│   ├── app/
│   │   ├── globals.css                  # Central CSS variables & Tailwind v4 @theme tokens
│   │   ├── layout.tsx                   # Root HTML shell, fonts, JSON-LD, Theme & SmoothScroll providers
│   │   ├── not-found.tsx                # Custom 404 page
│   │   ├── robots.ts                    # Crawler directives
│   │   ├── sitemap.ts                   # Dynamic XML sitemap
│   │   ├── (public)/                    # Public website route group (SiteHeader + SiteFooter)
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx                 # Homepage (CMS Hero + ordered HomepageSections)
│   │   │   ├── about/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── why-us/page.tsx
│   │   │   │   ├── team/page.tsx
│   │   │   │   └── careers/page.tsx
│   │   │   ├── services/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── industries/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── work/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── media/
│   │   │   │   ├── page.tsx
│   │   │   │   └── news/page.tsx
│   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [slug]/page.tsx
│   │   │   ├── contact/page.tsx
│   │   │   ├── privacy-policy/page.tsx
│   │   │   ├── terms-of-service/page.tsx
│   │   │   └── cookies-policy/page.tsx
│   │   ├── admin/
│   │   │   ├── login/page.tsx           # Unauthenticated admin sign-in entry
│   │   │   └── (dashboard)/             # Server-verified AdminShell layout & 15 CMS modules
│   │   │       ├── layout.tsx           # Calls requireAdmin() before rendering children
│   │   │       ├── page.tsx             # Overview & integration health
│   │   │       ├── hero/page.tsx
│   │   │       ├── homepage/page.tsx
│   │   │       ├── services/page.tsx
│   │   │       ├── industries/page.tsx
│   │   │       ├── projects/page.tsx
│   │   │       ├── blog/page.tsx
│   │   │       ├── team/page.tsx
│   │   │       ├── partners/page.tsx
│   │   │       ├── testimonials/page.tsx
│   │   │       ├── enquiries/page.tsx
│   │   │       ├── navigation/page.tsx
│   │   │       ├── settings/page.tsx
│   │   │       ├── seo/page.tsx
│   │   │       └── media/page.tsx
│   │   └── api/                         # Server Route Handlers
│   │       ├── enquiries/route.ts       # Public POST endpoint (Zod + honeypot + Supabase + Resend)
│   │       └── cloudinary/
│   │           ├── sign/route.ts        # Admin-only POST endpoint for upload signatures
│   │           └── delete/route.ts      # Admin-only POST endpoint for asset deletion
│   ├── components/
│   │   ├── admin/                       # Client CMS managers, BlockEditor & Cloudinary uploader
│   │   ├── contact/                     # Validated public ContactForm
│   │   ├── home/                        # HeroSection & HomepageSections
│   │   ├── blog/                        # BlogDirectory, ArticleBlockRenderer & ArticleMetaShareBar
│   │   ├── layout/                      # SiteHeader & SiteFooter
│   │   ├── motion/                      # FadeIn/Stagger (Framer Motion) & GsapScrollSection (GSAP)
│   │   ├── providers/                   # ThemeProvider & SmoothScrollProvider (Lenis)
│   │   ├── ui/                          # Centralised shadcn/ui, FloatingScrollbar & brand primitives
│   │   └── work/                        # Filterable WorkDirectory
│   ├── lib/
│   │   ├── auth/admin.ts                # getAdminSession(), requireAdmin(), assertAdminApi()
│   │   ├── cms/
│   │   │   ├── queries.ts               # Typed server-side data readers + fallback resolution
│   │   │   └── actions.ts               # Protected 'use server' CMS mutations + revalidatePath()
│   │   ├── email/resend.ts              # Server-only Resend notification sender
│   │   ├── supabase/
│   │   │   ├── client.ts                # Browser Supabase client (@supabase/ssr)
│   │   │   ├── config.ts                # Environment readiness guards
│   │   │   └── server.ts                # Cookie-backed server client & service-role client
│   │   ├── cloudinary.ts                # Server-only Cloudinary signature, delete & URL helpers
│   │   ├── fallback-data.ts             # Safe development fallback datasets
│   │   ├── utils.ts                     # cn(), slugify(), formatDate(), estimateReadingTime()
│   │   └── validations.ts               # Shared Zod schemas
│   └── types/
│       └── cms.ts                       # Canonical TypeScript interfaces for all domain entities
├── .env.example
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── README.md
└── tsconfig.json
```

---

## 3. Data Flow: Public Consumption vs. Admin Modification

### 3.1 Public Read Path

1. A visitor requests a public route (e.g. `/`, `/services/software-engineering`, `/blog`). *(Legacy `/insights`, `/insights/:slug`, and `/admin/insights` URLs permanently redirect to `/blog`, `/blog/:slug`, and `/admin/blog` in `next.config.ts`).*
2. The Server Component invokes typed functions from `src/lib/cms/queries.ts` in parallel via `Promise.all(...)`.
3. `queries.ts` checks `isSupabaseConfigured()`:
   - **Connected:** Queries Supabase PostgreSQL using `createServerSupabaseClient()` filtering strictly to `status = 'published'` (enforced both in query predicates and PostgreSQL RLS).
   - **Unconfigured / Empty Initial Table:** Returns clearly labelled development records from `src/lib/fallback-data.ts` so local UI development and builds succeed cleanly.
4. Public pages export `export const revalidate = 60` for Incremental Static Regeneration (ISR), serving fast cached HTML while refreshing in the background.

### 3.2 Administrative Write & Revalidation Path

1. An administrator navigates to `/admin/*`.
2. **Layer 1 — Edge/Request Proxy (`src/proxy.ts`):** Refreshes Supabase Auth cookies and redirects unauthenticated visitors (or requests when Supabase is unconfigured) to `/admin/login?next=...`. *(Note: Next.js 16 deprecated `middleware.ts` in favour of `proxy.ts` exporting `proxy()`. The proxy intentionally does not redirect away from `/admin/login` without role checks, preventing redirect loops for users lacking a `user_roles` entry; verified admins visiting `/admin/login` are redirected cleanly by `src/app/admin/login/page.tsx` via `getAdminSession()`).*
3. **Layer 2 — Server Sign-In & Layout Gate (`signInAdmin()` + `src/app/admin/(dashboard)/layout.tsx`):** `AdminLoginForm` authenticates via the `signInAdmin()` server action (`src/lib/cms/actions.ts`)—avoiding browser-side fetch/CORS issues and verifying `public.user_roles` immediately—while `AdminDashboardLayout` executes `await requireAdmin()` (`src/lib/auth/admin.ts`) to verify both a valid `supabase.auth.getUser()` session **and** membership in `public.user_roles` (`super_admin`, `admin`, or `editor`).
4. **Layer 3 — Server Action & API Gate (`src/lib/cms/actions.ts`, `/api/cloudinary/*`):** Every `'use server'` mutation and admin API route independently calls `requireAdmin()` / `assertAdminApi()` before touching the database or signing Cloudinary requests. Mutations also guard IDs with `isUuid()` so editing fallback-ID records inserts cleanly when tables are still empty.
5. **Layer 4 — Database RLS (`002_rls_policies.sql`):** PostgreSQL independently verifies `public.is_cms_admin()` on every `INSERT`, `UPDATE`, and `DELETE`.
6. **Cache Invalidation:** Upon successful mutation, `actions.ts` invokes `revalidatePath(...)` for both the affected public routes (`/`, `/services`, `/services/[slug]`, etc.) and the corresponding `/admin/*` route so published updates appear immediately.

---

## 4. External Integration Architecture

### 4.1 Cloudinary Direct Signed Uploads

To avoid routing large binary files through serverless function body limits while keeping `CLOUDINARY_API_SECRET` strictly private:

1. `CloudinaryUploadButton` (`src/components/admin/cloudinary-upload-button.tsx`) sends an authenticated `POST /api/cloudinary/sign` request with the target folder (e.g. `niforix/hero`).
2. The server verifies `assertAdminApi()`, generates a short-lived SHA signature using `cloudinary.utils.api_sign_request`, and returns `{ signature, timestamp, cloudName, apiKey, folder }` (never the secret).
3. The browser uploads the file directly to `https://api.cloudinary.com/v1_1/<cloudName>/auto/upload`.
4. On completion, the client invokes the `registerMediaAsset` server action to store dimensions, format, `public_id`, and `secure_url` in `public.media_assets`.
5. Asset deletion calls `POST /api/cloudinary/delete`, which verifies admin permissions, destroys the asset in Cloudinary, and deletes the `public.media_assets` row.

### 4.2 Enquiry Submission & Resend Pipeline

1. `ContactForm` (`src/components/contact/contact-form.tsx`) posts JSON to `POST /api/enquiries`.
2. The Route Handler validates the payload against `enquirySchema` (`src/lib/validations.ts`).
3. If the hidden `website_honeypot` field is populated by a bot, the endpoint returns a silent `200` no-op without writing to the database or sending email.
4. When Supabase is configured, the enquiry is inserted into `public.enquiries` with `status = 'new'`.
5. When `RESEND_API_KEY` is configured, `sendEnquiryNotification()` (`src/lib/email/resend.ts`) dispatches an HTML-escaped notification email with `replyTo` set to the sender's address.

---

## 5. Environment Variable & Security Boundaries

| Prefix Convention | Bundling Behaviour | Permitted Contents |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_*` | Inlined into client & server bundles | Site URL, Supabase URL, Supabase `anon` key (safe only because RLS is enabled on every table), Cloudinary cloud name |
| No `NEXT_PUBLIC_` prefix | **Server-only** (`process.env` undefined on client) | `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `ENQUIRY_NOTIFICATION_EMAIL` |

- `createServiceRoleClient()` in `src/lib/supabase/server.ts` exists strictly for privileged server-only operations and must **never** be imported into client components or exposed via unauthenticated endpoints.
- Error responses returned to clients must use controlled, user-safe messages rather than leaking raw stack traces or environment configuration details.
