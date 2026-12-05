# UI/UX & DESIGN SYSTEM GUIDELINES

**Status:** Authoritative Visual & Interaction Standard  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`PROJECT.md`](PROJECT.md) · [`ANIMATIONS.md`](ANIMATIONS.md) · [`SEO_PERFORMANCE.md`](SEO_PERFORMANCE.md)

---

## 1. Design Philosophy

The Niforix interface across both the public corporate website and the `/admin` dashboard is governed by five core qualities:

**White-led. Neutral. Minimal. Premium. Corporate.**

- **Modern & Editorial:** Generous whitespace, disciplined alignment, clear typographic hierarchy, and structured architectural grids inspired by [Qucoon](https://qucoon.com/).
- **Apple-Inspired Finishing:** Restrained, proportional corner radii, crisp `1px` borders, subtle elevation shadows, and tactile hover/focus states—never pill-shaped cards, heavy drop shadows, or cluttered chrome.
- **Restrained Visual Decoration:** Zero random floating shapes, neon glows, heavy glassmorphism, rainbow gradients, or generic AI stock illustrations.
- **Selective Dark Contrast:** Light mode is predominantly crisp white and subtle cool greys, punctuated by selective dark architectural bands where contrast strengthens visual storytelling: specifically the full-viewport `floating-immersive` homepage Hero stage (`#06070C` with isometric architectural illustrations/photography, floating centered copy, and transparent top-of-scroll header overlay) and the homepage *Why Niforix* band—immediately framed by clean white-led sections (`#FFFFFF` / `#F7F7F9`) throughout the rest of the site.

---

## 2. Official Brand Colours & Usage Rules

| Token Concept | Hex Value | CSS Variable | Permitted Role |
| :--- | :--- | :--- | :--- |
| **Brand Blue** | `#1A1F71` | `--brand-blue` / `--primary` (light) | Primary CTA buttons, active navigation indicators, key icons, eyebrow text, focus rings, brand recognition |
| **Brand Yellow** | `#F7B600` | `--brand-yellow` / `--accent` | Small precision dots (eyebrow indicators), subtle status badges, sparse visual accents, logo accent node |

### Strict Brand Colour Rules

1. **Neutral Dominance:** Blue and yellow must **never** dominate page backgrounds or turn the site into a heavily coloured template. White and neutral greys carry 85–90% of the visual surface area.
2. **Primary CTA Consistency:** Primary action buttons use Brand Blue (`--primary`) with crisp contrast text (`--primary-foreground`). Never make primary buttons yellow or alternate randomly between blue and yellow buttons.
3. **Yellow Restraint:** Reserve `#F7B600` for micro-highlights (`6px` eyebrow dots, featured badges, active theme indicator dots, or dark-section icon accents). Never set body copy or low-contrast text on white in yellow.

---

## 3. Theme Architecture & Colour Tokens

Theme management is implemented with `next-themes` (`src/components/providers/theme-provider.tsx`) using `attribute="class"`, `defaultTheme="light"`, `enableSystem`, and `disableTransitionOnChange`, paired with `<html suppressHydrationWarning>` in `src/app/layout.tsx` to prevent FOUC and hydration mismatches.

All tokens live centrally in `src/app/globals.css` and map into Tailwind CSS v4 via `@theme inline`. **Never scatter raw hex values across feature components.**

### 3.1 Light Theme Tokens (Default Appearance)

| Semantic Role | Reference Spec | Current `globals.css` Token | Notes |
| :--- | :--- | :--- | :--- |
| Primary Background | `#FFFFFF` | `--background: #ffffff` | Main page & card canvas |
| Secondary Background | `#F7F7F9` | `--background-secondary: #f7f7f9` | Alternating section bands & subtle containers |
| Alternate Background | `#F1F2F5` | `--background-alternate: #f1f2f5` | Media placeholders & recessed surfaces |
| Interactive Secondary | Neutral grey | `--secondary: #f4f4f6` | Hover fills for ghost/secondary controls |
| Primary Text | `#171717` | `--foreground: #171717` | Headings and primary copy |
| Secondary Text | `#666666` | `--foreground-secondary: #52525b` | Supporting body text (currently Zinc-600 `#52525b` for slightly higher contrast; align to `#666666` or retain `#52525b` consistently—never mix ad-hoc greys) |
| Muted Text | `#8A8A8A` | `--muted-foreground: #71717a` | Metadata, captions, timestamps (currently Zinc-500 `#71717a` for WCAG AA compliance on `#F7F7F9` surfaces) |
| Borders & Dividers | `#E5E7EB` | `--border: #e5e7eb` / `--input: #e5e7eb` | Hairline structural borders |
| Primary Brand Accent | `#1A1F71` | `--primary: #1a1f71` (`--primary-hover: #14185c`) | Primary buttons & links |
| Brand Blue Subtle | Soft tint | `--brand-blue-subtle: #eef0fa` | Active nav pills & default badges |
| Secondary Brand Accent | `#F7B600` | `--accent: #f7b600` (`--brand-yellow-subtle: #fef8e6`) | Sparse highlights |

### 3.2 Dark Theme Tokens (`.dark`)

Pure black (`#000000`) and harsh pure white (`#FFFFFF`) on every surface are prohibited. Dark mode surfaces are derived directly from the dark hero stage palette (`#06070C` root canvas, `#0B0D16` cards/secondary bands, `#12162A` popovers/elevated surfaces, `#1F2338` borders, and `#04050A` footer) so toggling dark mode delivers one cohesive deep navy-black atmosphere sitewide. Official `#1A1F71` is lifted in dark mode to `#7D83E8` so interactive elements and links maintain WCAG AA contrast.

| Semantic Role | Reference Spec | Current `globals.css` Token | Notes |
| :--- | :--- | :--- | :--- |
| Main Background | `#06070C` | `--background: #06070c` | Root dark canvas (unified with dark hero stage) |
| Secondary Background / Card | `#0B0D16` | `--background-secondary: #0b0d16` / `--card: #0b0d16` | Section bands & standard cards |
| Elevated Surface / Popover | `#12162A` | `--background-alternate: #12162a` / `--popover: #12162a` | Dropdowns, dialogs, recessed fills |
| Dark Footer Surface | `#04050A` | `--surface-footer: #04050a` | Footer grounding band in dark mode |
| Primary Text | `#F5F5F7` | `--foreground: #f5f5f7` | Soft off-white headings & primary text |
| Secondary Text | `#A8ADBE` | `--foreground-secondary: #a8adbe` | Supporting copy |
| Muted Text | `#7B8196` | `--muted-foreground: #7b8196` | Captions & metadata |
| Borders & Dividers | `#1F2338` | `--border: #1f2338` / `--input: #1f2338` | Subtle structural dividers |
| Accessible Blue Accent | `#7D83E8` | `--primary: #7d83e8` (`--primary-hover: #9196ee`) | Verified contrast on `#06070C` / `#0B0D16`; `--primary-foreground: #06070c` |
| Yellow Accent | `#F7B600` | `--accent: #f7b600` (`--brand-yellow-subtle: #2b2410`) | Sparse highlights |
| Adaptive Hero Stage | `#F5F6FB` / `#06070C` | `--hero-surface` (`#f5f6fb` light / `#06070c` dark) | Light-mode hero by default with light SVG artwork (`dark:hidden`); switches to dark hero stage & dark SVG artwork (`hidden dark:block`) in `.dark` |

> **Known Token Audit Note:** Four intentional dark-contrast surface hex values currently exist in `src/components/ui/brand-logo.tsx`, `src/components/home/hero-section.tsx` (`dark-contrast` variant), `src/components/home/homepage-sections.tsx` (`WhyChooseUsSection`), and `src/components/blog/block-renderer.tsx` (code block background). New components must consume semantic CSS variables rather than introducing raw hex literals.

---

## 4. Restrained Corner Radius System

Corner radii are defined centrally in `src/app/globals.css` and scaled proportionally to element size:

| Scale Tier | Permitted Range | Central CSS Token | Current Value | Target Elements |
| :--- | :--- | :--- | :--- | :--- |
| **Small Controls** | `8px – 12px` | `--radius-control` | `0.625rem` (`10px`) | Badges, icon buttons, compact selects, nav items, dropdown items |
| **Buttons & Inputs** | `12px – 16px` | `--radius-button` | `0.75rem` (`12px`) | Standard/large buttons, text inputs, textareas, form selects |
| **Standard Cards** | `16px – 20px` | `--radius-card` | `1.125rem` (`18px`) | Industry cards, blog cards, admin modules, block editor cards |
| **Feature Cards & Modals** | `20px – 24px` | `--radius-feature` | `1.375rem` (`22px`) | Case study cards, mega-menu popover, dialogs, contact form container |
| **Large Visual Containers** | Up to `28px` | `--radius-section` | `1.75rem` (`28px`) | Hero media frame, wide project cover frames, Final CTA container |

**Prohibited:** `rounded-full` on cards or rectangular buttons (reserve `rounded-full` strictly for `6px` status dots, switches, and circular avatars).

---

## 5. Typography, Layered Black Ink & Font-Weight Hierarchy

- **Primary Geometric Sans Font:** `Poppins` (`--font-poppins` via `next/font/google`, loaded at weights `300`, `400`, `500`, `600`, `700`), inspired by Tenece's crisp geometric legibility and strong multi-weight contrast.
- **Monospace Font:** `Geist Mono` (`--font-geist-mono`), reserved for step numbers (`01`, `02`), practice badges, slugs, route paths, and code blocks.
- **Layered Black Ink Hierarchy (Light Mode — Tokenised for Dark Mode):**
  - `--ink-strong` (`#000000` light / `#FFFFFF` dark): Top-level header nav links (`600`), bold primary section headings (`700`), inline `<strong>` emphasis spans, active tab labels, and neutral button ink.
  - `--foreground` (`#0E1116` light / `#F5F5F7` dark): Standard section headings, service card titles (`600`), and form labels.
  - `--ink-lead` (`#1D1E21` light / `#E4E4E7` dark): Large `21px–24px` regular (`400`) lead statements that embed `700` bold `<strong>` phrases.
  - `--foreground-secondary` (`#4F4F50` light / `#A1A1AA` dark): Multi-line body copy (`400`, `14.5px–16px`, `leading-[1.7]`).
- **Colour Pairing & Structural Accents:**
  - Roughly 85% of the interface uses crisp white (`#FFFFFF`), cool neutral gray (`#F4F5F7` / `#F1F2F4`), deep off-black (`#0E1116` corporate footer with `500` `#FFFFFF` headings and `300` `#D6D6D6` links), and layered black ink.
  - Official Brand Blue (`#1A1F71` light / `#7D83E8` dark) is rationed to primary CTA buttons, selected `600` Semibold section/value headings, `3px` vertical left narrative borders (`rounded-bl-[18px]`), `4px` top-border card hover accents, `2.5px` active tab underlines, and soft Brand-Tinted callout/preview surfaces (`--surface-tint`: `#EAEFF9` light / `#1B1E32` dark).
  - Official Brand Yellow (`#F7B600`) remains a sparse precision accent (eyebrow dots, footer contact icons, subtle indicators).
- **Buttons:**
  - **Primary (`default`):** Solid Brand Blue (`bg-primary text-primary-foreground`), `500` Medium text, `9px` (`--radius-button`) corporate radius, smooth `300ms` hover transition to deeper navy (`#111552`).
  - **Secondary (`secondary`):** Neutral cool-gray fill (`#F1F2F4`) with pure `#000000` (`500` Medium) ink that flips smoothly to solid Brand Blue (`bg-primary text-primary-foreground`) on hover (used in the scrolled header `"Contact Us"` CTA and secondary actions).
  - **Chevron Section Links:** Bold `#000000` (`text-ink-strong`) label paired with a `strokeWidth={2.5}` Brand Blue `>` chevron (`ChevronRight`).

---

## 6. Layout, Spacing & Responsive Grid Standards

- **Global Container:** `.container-corporate` (`max-width: 1280px`, centered, horizontal padding `1.25rem` mobile → `2rem` `sm` → `2.5rem` `lg`).
- **Vertical Section Rhythm:** Public sections use `py-16 lg:py-24` or `py-20 lg:py-28` separated by subtle `border-b border-border` hairlines and alternating `bg-background` / `bg-background-secondary` surfaces.
- **Grid Systems:** 12-column asymmetric grids (`lg:grid-cols-12`) for editorial split layouts (Hero, Company Intro, Contact, Service Overview) and 2/3/4-column responsive grids for structured directories. Notice the homepage Services capability matrix uses a `gap-px bg-border` architectural hairline grid to avoid repetitive floating card fatigue.
- **Breakpoints (Tailwind Standard):** Mobile-first (`<640px`), `sm` (`640px`), `md` (`768px`), `lg` (`1024px` — desktop nav switchover), `xl` (`1280px`). Layouts must be purposefully recomposed per viewport rather than merely shrunk.

---

## 7. Component & Interaction Standards

All base primitives live in `src/components/ui/` and must be reused across public and admin views:

- **Buttons (`button.tsx`):**
  - `default` (Primary): `bg-primary text-primary-foreground hover:bg-primary-hover`, `h-11 px-5`, `--radius-button`.
  - `secondary`: `bg-background text-foreground border border-border hover:bg-secondary`.
  - `outline` / `ghost` / `destructive` / `link`: Used for secondary admin actions, icon controls, and destructive confirmations.
  - Supports `loading` prop (renders `Loader2` spinner and disables duplicate clicks) and `active:scale-[0.99]` feedback.
- **Cards (`card.tsx`):** `rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-xs)]`. Interactive link cards add `hover:border-brand-blue/35 hover:shadow-[var(--shadow-sm)]`.
- **Navigation (`site-header.tsx`):** Sticky `72px` header with translucent backdrop blur on scroll (or transparent hero overlay at top of scroll on `/`), active route highlighting (`bg-brand-blue-subtle/70 text-brand-blue`), `About` and `Media` dropdown menus (with mobile accordion), `ThemeToggle`, understated `"Contact Us"` CTA, and accessible mobile drawer.
- **Forms & Inputs (`input.tsx`, `label.tsx`):** `44px` (`h-11`) height for touch/click comfort, crisp `border-input`, clear `focus-visible:ring-2 focus-visible:ring-ring`, inline field error messages in `text-xs text-destructive`.
- **Dropdowns & Dialogs (`dialog.tsx`, `@radix-ui/react-dropdown-menu`):** Built on Radix primitives for focus trapping, `Escape` dismissal, ARIA attributes, and portal rendering.
- **Shadows:** Strictly restrained (`--shadow-xs`, `--shadow-sm`, `--shadow-md`). Never use heavy dark drop shadows on light corporate cards.
- **Imagery:** Architectural, editorial, neutral-toned photography rendered through `next/image` with explicit `sizes`, aspect-ratio containers (`aspect-[16/11]`, `aspect-[4/3]`, `aspect-[16/10]`) to prevent CLS, and subtle `ring-1 ring-inset ring-black/5 dark:ring-white/10` framing. Blog cards across `/blog`, `/blog/[slug]` (Related Blog Posts), and homepage previews display `aspect-[16/10]` cover images.
- **Blog Article Meta & Share Row (`article-meta-share-bar.tsx`):** Single horizontal bordered row (`border-y border-border`) placing the writer's name, publication date, and reading time on the left with `SHARE` circular buttons (X, Facebook, LinkedIn, WhatsApp, and Copy Link) on the right.
- **Full-Width Viewport & Floating Scrollbar (`floating-scrollbar.tsx`):** The native browser scrollbar gutter is hidden in `src/app/globals.css` (`scrollbar-width: none` / `::-webkit-scrollbar { display: none }`) so pages span 100% viewport width, paired with a compact floating draggable overlay pill (`FloatingScrollbar`) mounted in `src/app/layout.tsx`.
- **System States (`states.tsx`):** Every data-driven or interactive view must provide explicit `LoadingState`, `EmptyState` (dashed neutral container with clear guidance), and `ErrorState` (`role="alert"`).
- **Accessibility:** Skip-to-content link in header, visible `:focus-visible` outline (`2px solid var(--ring)`), semantic headings (`h1` → `h2` → `h3`), descriptive `alt` text on content images, `aria-hidden="true"` on decorative icons, and full keyboard operability.
