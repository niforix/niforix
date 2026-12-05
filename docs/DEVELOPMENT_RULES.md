# ENGINEERING STANDARDS & DEVELOPMENT RULES

**Status:** Authoritative Engineering Standard  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`ARCHITECTURE.md`](ARCHITECTURE.md) · [`TECH_STACK.md`](TECH_STACK.md) · [`UI_UX_GUIDELINES.md`](UI_UX_GUIDELINES.md)

---

## 1. Mandatory Developer & Agent Workflow

Every contributor or AI agent modifying this codebase must follow these seven steps in order:

1. **Inspect Before Editing:** Read the relevant `docs/*.md` specification and inspect existing files in the target module before proposing or writing changes.
2. **Assess Cross-Cutting Impact:** Check how changes affect both Light and Dark themes, mobile and desktop layouts, public fallback mode vs. live Supabase mode, and TypeScript interfaces (`src/types/cms.ts`).
3. **Reuse Existing Primitives & Utilities:** Use `src/components/ui/*`, `cn()`, `slugify()`, `formatDate()`, `DynamicIcon`, `SectionHeading`, `LoadingState` / `EmptyState` / `ErrorState`, and `src/lib/cms/queries.ts` before creating new abstractions.
4. **Avoid Unnecessary Refactoring:** Keep diffs focused on the requested task. Do not rename established routes, database columns, or design tokens without explicit approval.
5. **Prevent Duplicate Implementations:** Never create competing button components, secondary Supabase client wrappers, or duplicate validation schemas.
6. **Execute Verification Checks:** Run type-checking, linting, and production build checks after changes.
7. **Report Honestly:** Clearly distinguish between completed functionality, environment-dependent integrations, and remaining gaps. Never claim an unverified integration was tested against live credentials if `.env.local` is unconfigured.

---

## 2. TypeScript & Static Analysis Standards

- **Strict Mode Mandatory:** `tsconfig.json` enforces `"strict": true`. Never disable strict checks.
- **Zero `any` Policy:** Do not use `any`. Model all database records, JSONB payloads, component props, and server action inputs/outputs explicitly in `src/types/cms.ts` or local interfaces.
- **Zero Error Suppression:** Never add `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, or `next.config.ts` `typescript.ignoreBuildErrors` / `eslint.ignoreDuringBuilds` to force a build to pass. Fix the underlying type or React lifecycle issue properly.
- **React 19 Hook Hygiene:** Follow `eslint-config-next@16.5.0` React compiler/hook rules strictly:
  - Never declare nested React components inside another component's render body (`react-hooks/static-components`).
  - Avoid synchronous `setState` calls inside `useEffect` bodies (`react-hooks/set-state-in-effect`); prefer event handlers, derived render state, or `React.useSyncExternalStore` for client-mount hydration detection (see `src/components/ui/theme-toggle.tsx`).

---

## 3. Naming & File Organisation Conventions

- **Files & Directories:** `kebab-case.tsx` / `kebab-case.ts` for all component, utility, and route files (`hero-section.tsx`, `site-header.tsx`, `cloudinary-upload-button.tsx`).
- **React Components & Types:** `PascalCase` (`HeroSection`, `ServicesManager`, `HeroContent`).
- **Functions & Variables:** `camelCase` (`getPublishedServices`, `upsertService`, `estimateReadingTime`).
- **Database Columns & SQL Identifiers:** `snake_case` (`short_description`, `is_featured`, `display_order`, `published_at`). TypeScript domain models in `src/types/cms.ts` mirror database `snake_case` field names directly to avoid error-prone mapping boilerplate between Supabase and server actions.
- **Import Paths:** Use the `@/*` path alias (`@/components/ui/button`, `@/lib/cms/queries`) for cross-directory imports inside `src/`.

---

## 4. Server vs. Client Component Rules

- **Default to Server Components:** All `page.tsx` and `layout.tsx` files must remain `async` Server Components that fetch data on the server and pass serialisable props down to interactive leaves.
- **Isolate `'use client'` Boundaries:** Place `'use client'` as low in the component tree as practical (e.g. `WorkDirectory`, `BlogDirectory`, `ArticleMetaShareBar`, `FloatingScrollbar`, `ContactForm`, `ThemeToggle`, `SiteHeader`, and `/admin` form managers).
- **Server-Only Module Isolation:** Modules importing `next/headers`, `cloudinary`, `resend`, or `SUPABASE_SERVICE_ROLE_KEY` (`src/lib/supabase/server.ts`, `src/lib/auth/admin.ts`, `src/lib/cloudinary.ts`, `src/lib/email/resend.ts`) must never be imported into `'use client'` files.

---

## 5. Validation, Error Handling & Security Rules

1. **Dual Validation (`zod`):** Validate user-submitted forms on the client for responsive UX **and** re-validate on the server using schemas in `src/lib/validations.ts`. *(Note: When extending `/admin` server actions in `src/lib/cms/actions.ts`, wire `serviceSchema`, `industrySchema`, and `projectSchema` `safeParse()` checks consistently alongside `heroContentSchema`).*
2. **Structured Server Action Results:** Server actions in `src/lib/cms/actions.ts` must return `Promise<ActionResult<T>>` (`{ success: boolean; error?: string; data?: T }`) rather than throwing unhandled exceptions across the client-server boundary (except intentional Next.js `redirect()` calls).
3. **Defence-in-Depth Authorisation:** Never rely on hiding `/admin` links or disabling buttons as security. Every administrative page, server action, and API route must enforce `requireAdmin()` / `assertAdminApi()`, backed by Supabase RLS in PostgreSQL.
4. **Secret Protection:** Never commit `.env` or `.env.local` files, never hardcode API keys or tokens, and never prefix private keys with `NEXT_PUBLIC_`.
5. **XSS & Injection Safety:** Escape all user-supplied strings interpolated into HTML email templates (`escapeHtml()` in `src/lib/email/resend.ts`), and never use `dangerouslySetInnerHTML` on untrusted or user-submitted content (`dangerouslySetInnerHTML` in `layout.tsx` is restricted strictly to `JSON.stringify` of server-controlled JSON-LD).

---

## 6. Next.js 16 Specific Conventions

Per `AGENTS.md` and `node_modules/next/dist/docs/`:

- **Use `src/proxy.ts`, NOT `src/middleware.ts`:** Next.js 16 deprecated `middleware.ts` and renamed both the file and exported function to `proxy.ts` (`export async function proxy(request: NextRequest)`).
- **Async Dynamic APIs:** In Next.js 16 App Router, `params`, `searchParams`, and `cookies()` are `Promise`-based (`const { slug } = await params;`, `const cookieStore = await cookies();`). Always `await` them.

---

## 7. Build, Lint & Pre-Commit Verification Gate

Before considering any feature, bugfix, or refactor complete, run and pass all three checks:

```bash
# 1. Regenerate Next.js route types (when adding/removing routes) & run strict TypeScript check
npx next typegen
npx tsc --noEmit

# 2. Run ESLint (Core Web Vitals + TypeScript + React 19 Hook rules)
npm run lint

# 3. Verify full production compilation & static/dynamic route generation
npm run build
```

Commit messages and pull requests should remain atomic, descriptive, and accompanied by updates to relevant `docs/*.md` files and [`docs/CHANGELOG.md`](CHANGELOG.md) whenever architectural or design decisions evolve.
