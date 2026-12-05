# APPROVED TECHNOLOGY STACK & DEPENDENCY GOVERNANCE

**Status:** Authoritative Technology Standard  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`ANIMATIONS.md`](ANIMATIONS.md) · [`DEVELOPMENT_RULES.md`](DEVELOPMENT_RULES.md)

---

## 1. Dependency Governance Principle

Every dependency in this repository has a single, well-defined responsibility. Contributors and AI agents **must not**:

- Install alternative packages that duplicate existing capabilities (e.g., no Axios, Redux/Zustand, Styled Components, Emotion, Material UI, Chakra UI, FontAwesome, Prisma/Drizzle, or Tiptap).
- Introduce excluded 3D/WebGL libraries (**React Three Fiber / Three.js are explicitly excluded**).
- Upgrade major versions silently without verifying peer compatibility across Next.js 16, React 19, and ESLint 10.

---

## 2. Verified Installed Package Inventory

The versions below were inspected directly from `package.json` and `node_modules` in the repository:

### Core Framework & Language

| Package | `package.json` Spec | Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `next` | `16.5.0` | `16.5.0` | Full-stack React framework (App Router, Turbopack, Server Components, Server Actions, Route Handlers, Metadata API, `src/proxy.ts`) |
| `react` | `19.3.1` | `19.3.1` | Core UI library |
| `react-dom` | `19.3.1` | `19.3.1` | DOM & SSR rendering |
| `typescript` | `^5` | `5.9.3` | Static type checking (`strict: true`) |

### Styling, UI System & Theming

| Package | `package.json` Spec | Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `tailwindcss` | `4.3.3` | `4.3.3` | Utility-first CSS framework configured via CSS-first `@theme inline` in `src/app/globals.css` |
| `@tailwindcss/turbopack` | `4.3.3` | `4.3.3` | Native Tailwind v4 CSS loader for Next.js Turbopack |
| `class-variance-authority` | `^0.7.1` | `0.7.1` | Variant-driven component styling (`buttonVariants`, `badgeVariants`) |
| `clsx` | `^2.1.1` | `2.1.1` | Conditional class string composition |
| `tailwind-merge` | `^3.7.3` | `3.7.3` | Conflict-free Tailwind class merging inside `cn()` (`src/lib/utils.ts`) |
| `@radix-ui/react-slot` | `^1.5.0` | `1.5.0` | Polymorphic `asChild` composition for shadcn/ui buttons |
| `@radix-ui/react-dialog` | `^1.3.1` | `1.3.1` | Accessible modal dialogs with focus trapping and Escape handling |
| `@radix-ui/react-dropdown-menu` | `^2.2.1` | `2.2.1` | Installed Radix dropdown menu primitive available for accessible menus |
| `@radix-ui/react-tabs` | `^1.2.1` | `1.2.1` | Accessible tabbed interfaces (e.g., Admin Hero Editor vs Live Preview) |
| `@radix-ui/react-switch` | `^1.4.1` | `1.4.1` | Accessible boolean toggle switches in CMS forms |
| `@radix-ui/react-label` | `^2.1.17` | `2.1.17` | Accessible form label associations |
| `@radix-ui/react-select` | `^2.4.1` | `2.4.1` | Installed Radix select primitive available for custom select menus |
| `@radix-ui/react-separator` | `^1.2.0` | `1.2.0` | Installed Radix structural separator primitive |
| `lucide-react` | `^1.87.0` | `1.87.0` | Sole icon library across public pages and `/admin` |
| `next-themes` | `^0.4.6` | `0.4.6` | Light/Dark theme persistence without hydration flash (direct one-click toggle in `ThemeToggle`) |
| `sonner` | `^2.0.8` | `2.0.8` | Accessible toast notifications for form submissions and CMS actions |

### Animation & Smooth Scrolling

| Package | `package.json` Spec | Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `framer-motion` | `^14.14.0` | `14.14.0` | Component-level entrances, dropdown/drawer transitions, micro-interactions |
| `gsap` | `^3.15.1` | `3.15.1` | ScrollTrigger timelines, staggered section reveals, and subtle parallax |
| `lenis` | `^1.3.30` | `1.3.30` | Smooth vertical scrolling on public routes, synced to `gsap.ticker` |

### Backend, Media, Email & Validation

| Package | `package.json` Spec | Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `@supabase/supabase-js` | `^2.120.0` | `2.120.0` | Typed PostgreSQL queries, Auth client, and server-only service-role client |
| `@supabase/ssr` | `^0.12.7` | `0.12.7` | Cookie-backed Next.js App Router & Proxy (`src/proxy.ts`) session management |
| `cloudinary` | `^2.11.0` | `2.11.0` | Server-side upload signature generation, asset deletion, and transformation URLs |
| `resend` | `^6.41.0` | `6.41.0` | Transactional email delivery for contact/project enquiries |
| `zod` | `^4.6.7` | `4.6.7` | Runtime schema validation for API payloads and CMS server actions |

### Tooling & Linting

| Package | `package.json` Spec | Installed Version | Role |
| :--- | :--- | :--- | :--- |
| `eslint` | `^9.39.5` | `9.39.5` | Static code analysis (aligned with `eslint-config-next@16.5.0` peer dependencies) |
| `eslint-config-next` | `16.5.0` | `16.5.0` | Next.js Core Web Vitals, TypeScript, and React 19 hooks rules |

---

## 3. Detailed Technology Responsibilities & Boundaries

### 3.1 Next.js (`16.5.0`) & React (`19.3.1`)

- **Why used:** Provides hybrid Server Components, ISR caching (`revalidate`), Server Actions (`'use server'`), Route Handlers, Metadata API, and optimised image/font pipelines in one cohesive framework.
- **Where used:** All routing under `src/app/`, request interception in `src/proxy.ts` (note: Next.js 16 renamed `middleware.ts` to `proxy.ts`), and server mutations in `src/lib/cms/actions.ts`.
- **Do NOT use for:** Pages Router (`src/pages/` must never be created), client-side `useEffect` data fetching where Server Components suffice, or deprecated `src/middleware.ts`.

### 3.2 Tailwind CSS v4 + shadcn/ui + Radix UI + Lucide

- **Why used:** Enables rapid, consistent styling bound to semantic CSS variables while preserving accessible keyboard/ARIA behaviour via headless Radix primitives.
- **Where used:** `src/app/globals.css` (token source of truth) and `src/components/ui/` (shared component kit). Note: shadcn/ui components are maintained directly as clean TypeScript source files in `src/components/ui/` without requiring runtime CSS-in-JS.
- **Do NOT use for:** Inline `style={{ ... }}` overrides (except dynamic HTML emails in `resend.ts`), competing CSS modules, or third-party icon sets. Also note `lucide-react` `1.87.0` excludes deprecated brand logos (e.g., `Linkedin`); use clean text labels + `ArrowUpRight` for external social links.

### 3.3 Framer Motion, GSAP & Lenis (Separated Triad)

- **Lenis:** Owns smooth wheel scrolling on public routes only (`src/components/providers/smooth-scroll-provider.tsx`). Never combine with CSS `scroll-behavior: smooth` or secondary smooth-scroll plugins.
- **GSAP:** Owns scroll-triggered multi-element choreography and scrub parallax (`src/components/motion/gsap-scroll-section.tsx`). Always wrap inside `gsap.context()` and call `ctx.revert()` on unmount.
- **Framer Motion:** Owns local UI state transitions (`AnimatePresence` dropdowns/drawers, `FadeIn` component reveals). Never attach both a GSAP tween and a Framer Motion `animate` prop to the exact same DOM element.
- Full rules are governed by [`docs/ANIMATIONS.md`](ANIMATIONS.md).

### 3.4 Supabase (PostgreSQL, Auth & RLS)

- **Why used:** Provides a relational PostgreSQL database, managed authentication, cookie-aware SSR sessions, and database-enforced Row Level Security.
- **Where used:** `src/lib/supabase/server.ts`, `src/lib/supabase/client.ts`, `src/proxy.ts`, `src/lib/auth/admin.ts`, `src/lib/cms/queries.ts`, and `src/lib/cms/actions.ts`.
- **Do NOT use for:** Primary public image/media hosting & transformations (Cloudinary is the preferred media platform; Supabase Storage should only be used if private non-public document blobs are ever required in future scope), or unstructured single-table JSON storage.

### 3.5 Cloudinary

- **Why used:** Delivers automatic format/quality optimisation (`f_auto,q_auto`), responsive resizing, and CDN delivery for CMS-uploaded hero, service, project, and article visuals.
- **Where used:** Server-only signing/deletion in `src/lib/cloudinary.ts`, endpoints in `src/app/api/cloudinary/*/route.ts`, and client uploader in `src/components/admin/cloudinary-upload-button.tsx`.
- **Do NOT use for:** Unsigned public client uploads or exposing `CLOUDINARY_API_SECRET` in client bundles.

### 3.6 Resend

- **Why used:** Reliable transactional email API for notifying the Niforix team when prospective clients submit `/contact` enquiries.
- **Where used:** Server-only `src/lib/email/resend.ts` invoked from `POST /api/enquiries`.
- **Do NOT use for:** Client-side calls or bulk marketing newsletters without dedicated unsubscribe/compliance architecture.

### 3.7 Vercel (Target Deployment Platform)

- **Why used:** Native support for Next.js App Router, Edge/Node Proxy (`src/proxy.ts`), ISR revalidation (`revalidatePath`), Image Optimization, and encrypted environment variables.
- **Integration notes:** Configure all `.env.example` variables in Vercel Project Settings across Production and Preview environments, and set `NEXT_PUBLIC_SITE_URL` to the production domain.

---

## 4. Explicit Exclusions

1. **React Three Fiber (`@react-three/fiber`, `@react-three/drei`, `three`):** Excluded to protect bundle size, Core Web Vitals, mobile battery/GPU performance, and corporate editorial restraint.
2. **Tiptap (`@tiptap/*`):** Excluded per Blog CMS specification; article authoring uses the custom structured block editor (`src/components/admin/block-editor.tsx`).
