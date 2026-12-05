# PROJECT OVERVIEW & PRODUCT SPECIFICATION

**Status:** Authoritative Source of Truth  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`UI_UX_GUIDELINES.md`](UI_UX_GUIDELINES.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`CMS_ADMIN.md`](CMS_ADMIN.md)

---

## 1. Project Overview

**Niforix** is a production-grade corporate website, editorial publishing platform, and custom content management system (CMS) built for an established technology solutions company.

Unlike a generic software agency landing page, this platform is engineered to represent institutional credibility, architectural depth, operational reliability, and multi-practice capability across enterprise, public-sector, startup, and individual engagements.

---

## 2. Company Positioning

Niforix is positioned as an **established, full-spectrum technology solutions company** delivering:

1. **Software Engineering & Development** — Custom web platforms, enterprise applications, APIs, legacy modernisation, and systems integration.
2. **IT Infrastructure & Cloud Solutions** — Cloud architecture, migration, Infrastructure as Code (IaC), DevOps, networking, and disaster recovery.
3. **Artificial Intelligence & Emerging Technologies** — Practical AI tools, workflow automation, smart company document search, and automated data pipelines.
4. **Internet Governance & Data Privacy** — Data protection frameworks, privacy-first system reviews, user access controls, and digital governance advisory.
5. **IT Consulting & Digital Transformation** — Independent technology roadmapping, build-vs-buy advisory, architecture governance, and modernisation oversight.
6. **Managed Technology Services** — Proactive monitoring, incident management, patch/dependency governance, and SLA-backed day-two operations.

### Content Integrity Mandate

All copy, case studies, team profiles, partnerships, and testimonials must remain **factually accurate and verifiable**:

- Never invent company founding dates, employee counts, certifications, awards, client names, or performance statistics.
- During pre-launch development, use clearly labelled development placeholders (`src/lib/fallback-data.ts` and `supabase/seed.sql`) that administrators replace via `/admin`.

---

## 3. Target Audiences

| Audience Segment | Primary Needs & Expectations |
| :--- | :--- |
| **Businesses & Enterprises** | Architectural rigour, security governance, integration with existing estates, predictable delivery, and long-term maintainability. |
| **Government Agencies & Institutions** | Public-sector reliability, accessibility, data sovereignty/auditability, citizen service digitisation, and accountable governance. |
| **Startups & Entrepreneurs** | Production-grade product engineering, scalable cloud foundations, rapid iteration without crippling technical debt, and enterprise readiness. |
| **Individuals & Decision-Makers** | Clear articulation of capabilities, transparent communication channels, credible technical insights, and straightforward enquiry onboarding. |

---

## 4. Website Objectives

1. **Communicate Institutional Credibility:** Present Niforix with the editorial clarity, restraint, and confidence expected of a mature enterprise technology partner.
2. **Structure Multi-Practice Depth:** Give every core service and target industry a dedicated, SEO-optimised route rather than burying capabilities in a single page.
3. **Enable Non-Developer Content Operations:** Empower authorised administrators to manage hero messaging, homepage sections, services, industries, case studies, blog posts (with writer attribution and cover images), team profiles, enquiries, navigation, settings, SEO, and media through `/admin`.
4. **Capture Qualified Project Enquiries:** Convert visitor intent through accessible CTAs and a validated, spam-protected enquiry pipeline backed by Supabase persistence and Resend email alerts.
5. **Sustain Long-Term Evolution:** Maintain clean separation between presentation components, CMS queries/actions, relational data models, and third-party integrations.

---

## 5. Brand Communication & Reference Benchmarks

### Tone of Voice

- **Direct, articulate, and measured:** Avoid buzzword overload, exaggerated hype, or generic AI marketing clichés.
- **Outcome- and architecture-oriented:** Emphasise reliability, security, maintainability, and operational clarity.

### Structural & Design References

- **Primary Reference:** [https://qucoon.com/](https://qucoon.com/) — Studied for corporate positioning, service categorisation, executive clarity, editorial homepage rhythm, and multi-practice information architecture.
- **Secondary Reference:** [https://tenece.com/](https://tenece.com/) — Studied for enterprise/public-sector competence framing, industry alignment, and multi-competency presentation.
- **Interface Craft Reference:** Apple's human interface philosophy — Studied for restrained corner radii, balanced whitespace, typographic hierarchy, and tactile interactive finishing.

> **Important:** Qucoon, Tenece, and Apple serve strictly as structural and craft inspiration. Branding, copy, layouts, and visual assets must remain original to Niforix.

---

## 6. Agreed Public Website Pages & Implementation Status

| Route | Purpose | Current Status |
| :--- | :--- | :--- |
| `/` | Editorial corporate homepage with CMS-controlled Hero and 7 configurable sections | **Implemented** (`src/app/(public)/page.tsx`) |
| `/about` | Company introduction, mission, vision, core values, delivery approach, capabilities, leadership & CTA | **Implemented** (`src/app/(public)/about/page.tsx`) |
| `/about/why-us` | Why organisations choose Niforix — differentiators, mission, vision, values & 4-step delivery approach | **Implemented** (`src/app/(public)/about/why-us/page.tsx`) |
| `/about/team` | CMS-managed leadership and team directory with honest empty state when no profiles are published | **Implemented** (`src/app/(public)/about/team/page.tsx`) |
| `/about/careers` | Workplace culture and honest open-roles notice inviting general applications | **Implemented** (`src/app/(public)/about/careers/page.tsx`) |
| `/services` | Overview of all published technology practices | **Implemented** (`src/app/(public)/services/page.tsx`) |
| `/services/[slug]` | Dedicated service detail page (6 initial slugs: `artificial-intelligence`, `software-engineering`, `internet-governance-data-privacy`, `it-consulting`, `managed-services`, `it-infrastructure`) | **Implemented** (`src/app/(public)/services/[slug]/page.tsx`) |
| `/industries` | Overview of supported private and public sectors | **Implemented** (`src/app/(public)/industries/page.tsx`) |
| `/industries/[slug]` | Sector detail page with industry challenges, solutions, and representative work | **Implemented** (`src/app/(public)/industries/[slug]/page.tsx`) |
| `/work` | Portfolio & case studies directory with client-side industry and service filters | **Implemented** (`src/app/(public)/work/page.tsx`) |
| `/work/[slug]` | Case study detail template (challenge, solution, deliverables, stack, gallery, live link) | **Implemented** (`src/app/(public)/work/[slug]/page.tsx`) |
| `/media` | Media hub linking News & Events and Blog | **Implemented** (`src/app/(public)/media/page.tsx`) |
| `/media/news` | News, events attended, and verified technology partnerships | **Implemented** (`src/app/(public)/media/news/page.tsx`) |
| `/blog` | Niforix Blog with cover-image cards, topic category filter, and search (`/insights` permanently redirects here) | **Implemented** (`src/app/(public)/blog/page.tsx`) |
| `/blog/[slug]` | Blog article page with single-row author/date/read-time/share bar and structured content blocks (`/insights/[slug]` permanently redirects here) | **Implemented** (`src/app/(public)/blog/[slug]/page.tsx`) |
| `/contact` | Project enquiry form + direct corporate email, phone, office, business hours & social links | **Implemented** (`src/app/(public)/contact/page.tsx`) |
| `/privacy-policy` | Corporate privacy policy template (requires legal review before launch) | **Implemented** (`src/app/(public)/privacy-policy/page.tsx`) |
| `/terms-of-service` | Corporate terms template (requires legal review before launch) | **Implemented** (`src/app/(public)/terms-of-service/page.tsx`) |
| `/cookies-policy` | Corporate cookies & session storage policy template | **Implemented** (`src/app/(public)/cookies-policy/page.tsx`) |
| `404` (`not-found`) | Custom branded 404 recovery experience | **Implemented** (`src/app/not-found.tsx`) |
| `/sitemap.xml` & `/robots.txt` | Dynamic XML sitemap and crawler directives excluding `/admin/` and `/api/` | **Implemented** (`src/app/sitemap.ts`, `src/app/robots.ts`) |

---

## 7. Functional & Non-Functional Requirements

### Functional Requirements

- **CMS-Controlled Hero:** Full administrative control over headline, supporting copy, eyebrow, primary/secondary CTAs, imagery, alignment, background treatment, layout variant, visibility, and live preview before publishing.
- **Configurable Homepage Sections:** Ability to enable/disable, reorder, and edit headings, descriptions, and CTAs across homepage bands without turning the app into a fragile freeform page builder.
- **Relational Content Management:** Structured CRUD and draft/publish lifecycles for Services, Industries, Projects, Blog Posts, Team, Partners, Testimonials, Navigation, Settings, SEO, Enquiries, and Media.
- **CMS-Independent Blog Editor:** Structured block-based article authoring (`heading`, `paragraph`, `list`, `quote`, `image`, `code`, `link_card`, `embed`) with automatic writer lookup/creation and zero dependency on Tiptap.
- **Secure Enquiry Pipeline:** Client + server validation (`zod`), honeypot spam trap, Supabase database storage, and Resend email notifications.
- **Media Pipeline:** Server-signed Cloudinary uploads with asset metadata persisted in Supabase.

### Non-Functional Requirements

- **Maintainability:** Strict TypeScript (`strict: true`), modular component boundaries, zero `any` types, and central semantic design tokens.
- **Performance:** Server Components by default, Next.js `Image` optimisation, `next/font` zero-CLS font loading, and ISR revalidation (`revalidate = 60` + on-demand `revalidatePath`).
- **Accessibility:** Semantic landmarks, keyboard-navigable menus and dialogs, visible `:focus-visible` rings, WCAG-conscious colour contrast in both light and dark modes, and strict `prefers-reduced-motion` support.
- **Security:** Supabase Auth + server-side role verification (`requireAdmin()` / `assertAdminApi()`) + PostgreSQL Row Level Security (RLS), strict server-only secret boundaries.

---

## 8. Project Scope & Planned Refinements

### Currently Implemented Foundation

- Complete public route hierarchy, responsive header/mega-menu/footer, light/dark/system theming, motion providers, relational SQL migrations + RLS + seed scripts, development fallback layer, API endpoints, and 15 `/admin` views.

### Planned Enhancements & Pending External Configuration

1. **External Service Provisioning (Required for Live Persistence):** Connecting live Supabase, Cloudinary, and Resend credentials in `.env.local` and running SQL migrations.
2. **Official Brand Asset Replacement:** Uploading official SVG/PNG light and dark logos, favicon, office address, verified case studies, and executive team profiles via `/admin`.
3. **CMS Workflow Refinements (Planned):**
   - Merging per-route `page_seo` database overrides dynamically into static public pages' `generateMetadata()`.
   - Adding multi-select UI controls in `/admin/projects` for `project_services` relations and `project_images` gallery management.
   - Adding explicit featured-item pickers (`featured_service_ids`, `featured_project_ids`, `featured_article_ids`) in `/admin/homepage`.
   - Adding datetime scheduling UI + automated publication trigger for `'scheduled'` articles, and dedicated admin sub-managers for `article_categories` and full `authors` profiles (note: inline writer name creation/matching is already live in `/admin/blog`).
   - Activating public Partners and Testimonials sections once authorised client records are populated in the CMS.
4. **Future Expansion (Out of Current Scope):** Client portals, job board / careers applicant tracking, multi-locale internationalisation (`i18n`), and analytics/CRM webhook integrations.
