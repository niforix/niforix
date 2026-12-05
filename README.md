# Niforix — Corporate Technology Website & CMS

Corporate website and custom content management platform for **Niforix**, an enterprise technology solutions company delivering software engineering, IT infrastructure & cloud solutions, artificial intelligence, cybersecurity, IT consulting & digital transformation, and managed technology services.

---

## Documentation & Engineering Governance

All architectural, design, database, animation, CMS, and engineering standards are governed by the documentation suite below. **Review [`AGENTS.md`](AGENTS.md) and the relevant domain guide before making changes.**

| Document | Scope |
| :--- | :--- |
| [`AGENTS.md`](AGENTS.md) | Primary operational instructions and governance rules for AI coding agents and contributors |
| [`docs/PROJECT.md`](docs/PROJECT.md) | Company positioning, audiences, references, route map, functional & non-functional scope |
| [`docs/UI_UX_GUIDELINES.md`](docs/UI_UX_GUIDELINES.md) | Brand colours (`#1A1F71`, `#F7B600`), light/dark tokens, Apple-inspired radius scale, component & UX standards |
| [`docs/TECH_STACK.md`](docs/TECH_STACK.md) | Approved stack, exact installed versions, library responsibilities, and explicit exclusions |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Next.js 16 App Router structure, public vs admin separation, `src/proxy.ts`, caching, and security boundaries |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Supabase PostgreSQL relational schema, foreign keys, indexes, RLS policies, migrations, and seed rules |
| [`docs/CMS_ADMIN.md`](docs/CMS_ADMIN.md) | Admin dashboard modules, CMS-controlled hero, block editor, publishing workflows, and current UI gaps |
| [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md) | Separated responsibilities for Framer Motion, GSAP, and Lenis, lifecycle cleanup, and reduced-motion rules |
| [`docs/SEO_PERFORMANCE.md`](docs/SEO_PERFORMANCE.md) | Metadata API, JSON-LD, sitemap, `robots.txt`, image/font optimisation, revalidation, and Core Web Vitals |
| [`docs/DEVELOPMENT_RULES.md`](docs/DEVELOPMENT_RULES.md) | TypeScript strictness, naming, Server vs Client component rules, validation, security, and build checks |
| [`docs/CHANGELOG.md`](docs/CHANGELOG.md) | Chronological log of architectural, design, and implementation milestones |

---

## Technology Stack Summary

- **Application:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `5.9.3`
- **Styling & UI:** Tailwind CSS `4.3.3`, customised shadcn/ui components (`src/components/ui/`), Radix UI primitives, Lucide React `1.87.0`, `next-themes` `0.4.6`, `sonner` `2.0.8`
- **Motion:** Framer Motion `14.14.0`, GSAP `3.15.1` (`ScrollTrigger`), Lenis `1.3.30`
- **Database & Auth:** Supabase PostgreSQL, Supabase Auth & RLS (`@supabase/supabase-js` `2.120.0`, `@supabase/ssr` `0.12.7`)
- **Media:** Cloudinary `2.11.0` (server-signed direct uploads & responsive delivery)
- **Transactional Email:** Resend `6.41.0`
- **Validation:** Zod `4.6.7`
- **Target Deployment:** Vercel

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and supply credentials for your environment:

```bash
cp .env.example .env.local
```

| Variable | Visibility | Purpose |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Public | Base canonical URL (e.g. `http://localhost:3000` in development) |
| `NEXT_PUBLIC_SUPABASE_URL` | Public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public | Supabase anonymous public key (governed by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** | Privileged Supabase service role key (never expose to client) |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Public | Cloudinary cloud name for delivery URLs and upload endpoint |
| `CLOUDINARY_API_KEY` | **Server-only** | Cloudinary API key returned only through authenticated upload signing |
| `CLOUDINARY_API_SECRET` | **Server-only** | Cloudinary secret used exclusively on the server to sign uploads/deletions |
| `RESEND_API_KEY` | **Server-only** | Resend API key for enquiry notification emails |
| `RESEND_FROM_EMAIL` | **Server-only** | Verified sender identity (e.g. `Niforix <noreply@niforix.com>`) |
| `ENQUIRY_NOTIFICATION_EMAIL` | **Server-only** | Recipient inbox for new contact enquiries |

> **Development Fallback Behaviour:** When external credentials are omitted, the public website renders using clearly labelled development fallback data (`src/lib/fallback-data.ts`), `/admin` routes redirect safely to `/admin/login` with configuration guidance, and `/api/enquiries` validates payloads without failing.

### 3. Configure Supabase & Run SQL Migrations

In your Supabase project (**SQL Editor**), execute the SQL scripts in exact order:

1. `supabase/migrations/001_initial_schema.sql` — Creates all relational tables, foreign keys, unique slug constraints, indexes, `auth.users` profile trigger, and `updated_at` triggers.
2. `supabase/migrations/002_rls_policies.sql` — Enables Row Level Security across all tables and creates `is_cms_admin()` / `is_super_admin()` policies.
3. `supabase/migrations/003_hero_slides_and_floating_stage.sql` — Extends `hero_content` with multi-slide carousel fields, `floating_scroll`, and `floating-immersive` constraints.
4. `supabase/migrations/004_hero_adaptive_treatment.sql` — Adds `image_url_light` and the theme-adaptive `'immersive'` hero treatment.
5. `supabase/seed.sql` — Populates initial development content (hero, homepage sections, 6 services, 7 industries, blog/news categories, and editorial author).

To provision your first administrator account:

1. Create a user under **Supabase Dashboard → Authentication → Users** (check **Auto Confirm User**).
2. Ensure API roles have schema/table grants (required on fresh Supabase projects alongside RLS) and assign `super_admin` in **SQL Editor**:

```sql
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO anon;
GRANT ALL ON ALL TABLES IN SCHEMA public TO authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO authenticated, service_role;

INSERT INTO public.user_roles (user_id, role)
VALUES ('YOUR_SUPABASE_AUTH_USER_UUID', 'super_admin')
ON CONFLICT (user_id, role) DO NOTHING;
```

3. Sign in at `http://localhost:3000/admin/login` (or the active dev port, e.g. `3001`).

### 4. Configure Cloudinary

1. Create a Cloudinary account and copy your **Cloud Name**, **API Key**, and **API Secret** into `.env.local`.
2. Ensure `res.cloudinary.com` remains permitted in `next.config.ts` (`images.remotePatterns`).
3. Authenticated administrators can upload media via `/admin/media` or inline upload buttons, which request short-lived signatures from `POST /api/cloudinary/sign`.

### 5. Configure Resend

1. Verify your sending domain in Resend and generate an API key.
2. Set `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, and `ENQUIRY_NOTIFICATION_EMAIL` in `.env.local`.
3. Validated submissions to `POST /api/enquiries` store the record in `public.enquiries` and dispatch an HTML notification email via `src/lib/email/resend.ts`.

---

## Available Scripts

Only the scripts below are defined in `package.json`:

```bash
# Start local development server (Next.js 16 + Turbopack)
npm run dev

# Run ESLint across the repository
npm run lint

# Create an optimised production build (includes TypeScript & static route generation)
npm run build

# Start the compiled production server
npm run start
```

Additional standard verification command via TypeScript CLI:

```bash
# Run standalone TypeScript type-checking without emitting files
npx tsc --noEmit
```
