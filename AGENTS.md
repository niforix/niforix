# NIFORIX — AGENT INSTRUCTIONS & ENGINEERING GOVERNANCE

This file is the **authoritative operational entry point** for Antigravity and all AI coding agents working on the Niforix Corporate Website & CMS repository.

The documentation in `docs/` is the **single source of truth** for brand positioning, UI/UX standards, technology choices, system architecture, database schema, CMS workflows, motion engineering, SEO/performance, and code quality.

---

## 1. Mandatory Pre-Implementation Protocol

Before creating, editing, refactoring, or deleting any route, component, service, schema, or configuration:

1. **Read this file (`AGENTS.md`).**
2. **Identify and read the relevant domain documents in `docs/`:**
   - Project scope, positioning & routes → [`docs/PROJECT.md`](docs/PROJECT.md)
   - Visual design, tokens, radii, themes & UX → [`docs/UI_UX_GUIDELINES.md`](docs/UI_UX_GUIDELINES.md)
   - Approved libraries, versions & boundaries → [`docs/TECH_STACK.md`](docs/TECH_STACK.md)
   - App Router structure, services, caching & auth → [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)
   - Relational schema, migrations, RLS & seeds → [`docs/DATABASE.md`](docs/DATABASE.md)
   - Admin modules, CMS-controlled hero & workflows → [`docs/CMS_ADMIN.md`](docs/CMS_ADMIN.md)
   - Framer Motion, GSAP & Lenis responsibilities → [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md)
   - Metadata, structured data, Core Web Vitals & a11y → [`docs/SEO_PERFORMANCE.md`](docs/SEO_PERFORMANCE.md)
   - TypeScript, validation, security & build rules → [`docs/DEVELOPMENT_RULES.md`](docs/DEVELOPMENT_RULES.md)
   - Decision & implementation history → [`docs/CHANGELOG.md`](docs/CHANGELOG.md)
3. **Inspect the existing codebase** to verify current patterns, reusable UI primitives (`src/components/ui/`), queries (`src/lib/cms/queries.ts`), and actions (`src/lib/cms/actions.ts`).
4. **Check for conflicts:** If a prompt or task conflicts with documented decisions or existing implementation, **identify and surface the conflict explicitly** before making destructive or architectural changes.

---

## 2. Non-Negotiable Governance Rules

- **No Silent Architectural Changes:** Never replace or bypass Next.js App Router, TypeScript strict mode, Tailwind CSS v4, shadcn/ui + Radix primitives, Supabase (PostgreSQL, Auth, RLS), Cloudinary, Resend, Framer Motion, GSAP, or Lenis without explicit user approval and documented justification.
- **Excluded Technologies:** Do **not** introduce React Three Fiber (`@react-three/fiber` / `three`) or Tiptap (`@tiptap/*`). Both are explicitly excluded from project scope.
- **No Duplicate Dependencies:** Do not install new UI kits, icon packs, state managers, ORM layers, or animation libraries that duplicate approved stack capabilities.
- **Design Token Discipline:** Follow [`docs/UI_UX_GUIDELINES.md`](docs/UI_UX_GUIDELINES.md). Keep the interface white-led and neutral in light mode, properly tokenised in dark mode, with official Brand Blue (`#1A1F71` / `--brand-blue`) for primary interactive emphasis and Brand Yellow (`#F7B600` / `--brand-yellow`) used sparingly. Never scatter arbitrary hex values or excessive rounding.
- **Motion Separation:** Follow [`docs/ANIMATIONS.md`](docs/ANIMATIONS.md). Lenis handles smooth scrolling, GSAP handles scroll-triggered timelines/parallax with `gsap.context()` cleanup, and Framer Motion handles component/UI transitions. Never animate the same DOM node with multiple libraries simultaneously, and always honour `prefers-reduced-motion`.
- **CMS Integrity & Honest Content:** Never hardcode production copy into the homepage hero (it must remain CMS-controlled via Supabase with safe development fallbacks). Never fabricate client names, metrics, certifications, company history, testimonials, or leadership biographies.
- **Security Boundaries:** Never expose `SUPABASE_SERVICE_ROLE_KEY`, `CLOUDINARY_API_SECRET`, or `RESEND_API_KEY` to client code. Never rely on hiding UI controls as access control—every mutation must verify authentication and admin roles on the server (`requireAdmin()` / `assertAdminApi()`) alongside PostgreSQL RLS.
- **Verification Gate:** Run `npx tsc --noEmit`, `npm run lint`, and `npm run build` after meaningful code changes. Never suppress TypeScript or ESLint errors to force a passing build.
- **Living Documentation:** Whenever an approved change alters architecture, schema, design tokens, dependencies, or CMS behaviour, update the corresponding `docs/*.md` file and record the decision in [`docs/CHANGELOG.md`](docs/CHANGELOG.md). Never document planned features as already implemented.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
