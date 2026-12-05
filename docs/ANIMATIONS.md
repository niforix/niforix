# ANIMATION ARCHITECTURE & MOTION GOVERNANCE

**Status:** Authoritative Motion Engineering Standard  
**Related Documents:** [`AGENTS.md`](../AGENTS.md) · [`UI_UX_GUIDELINES.md`](UI_UX_GUIDELINES.md) · [`TECH_STACK.md`](TECH_STACK.md) · [`SEO_PERFORMANCE.md`](SEO_PERFORMANCE.md)

---

## 1. Motion Philosophy

Motion across Niforix must feel **deliberate, quiet, architectural, and responsive**—never theatrical, distracting, or heavy.

- Do **not** animate every element simply because animation libraries are installed.
- Essential copy, CTAs, and navigation must **never** depend on JavaScript animation completion to become legible or interactive.
- **React Three Fiber (`@react-three/fiber`) and WebGL background scenes are strictly excluded.**

---

## 2. Strictly Separated Library Responsibilities

Framer Motion, GSAP, and Lenis coexist cleanly **only** when their boundaries are respected:

| Library | Installed Version | Primary Implementation | Permitted Responsibilities | Prohibited Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Lenis** | `1.3.30` | `src/components/providers/smooth-scroll-provider.tsx` | Smooth wheel scrolling on public routes; synchronising scroll position updates to GSAP `ScrollTrigger` and `FloatingScrollbar` drag events | Never run inside `/admin` routes; never combine with CSS `scroll-behavior: smooth`; never instantiate multiple `Lenis` instances |
| **GSAP** (`ScrollTrigger`) | `3.15.1` | `src/components/motion/gsap-scroll-section.tsx`, `hero-section.tsx` | Multi-element scroll-triggered timelines (`once: true`), floating hero scroll curtain depth (`scrub` on dedicated outer `floatingStageRef` / `bgParallaxRef` wrappers), subtle `scrub` image parallax | Never use for hover states, dropdown menus, modals, or simple button feedback; never write global un-scoped `gsap.to('div', ...)` selectors |
| **Framer Motion** | `14.14.0` | `src/components/motion/reveal.tsx`, `site-header.tsx`, `hero-section.tsx` | Component-level mount/entrance animations (`FadeIn`, `StaggerContainer`), `AnimatePresence` exit transitions (`About` / `Media` dropdowns, mobile drawer, hero slide fades), subtle micro-interactions | Never attach scroll-linked `useScroll` parallax to containers already controlled by GSAP `ScrollTrigger` |

### Single-Owner Element Rule

**Never animate the same DOM element with both Framer Motion and GSAP simultaneously.** Competing inline `transform` and `opacity` writes cause jitter, broken easing curves, and layout Thrashing. If a section wrapper uses `GsapScrollSection` with `staggerSelector="[data-service-row]"`, child `[data-service-row]` elements must be plain HTML/Next.js elements—not `<motion.div>` wrappers.

---

## 3. Lenis & GSAP Ticker Integration Pattern

`SmoothScrollProvider` (`src/components/providers/smooth-scroll-provider.tsx`) implements the canonical ticker bridge:

1. Registers `ScrollTrigger` once via `gsap.registerPlugin(ScrollTrigger)`.
2. Bails out early on `/admin/*` routes so data-heavy CMS tables, dialogs, and editors use native browser scrolling.
3. Bails out early when `window.matchMedia('(prefers-reduced-motion: reduce)').matches` is `true`.
4. Subscribes `lenis.on('scroll', ScrollTrigger.update)` so ScrollTrigger measurements stay frame-accurate.
5. Drives Lenis exclusively from GSAP's shared `requestAnimationFrame` loop (`gsap.ticker.add((time) => lenis.raf(time * 1000))`) and calls `gsap.ticker.lagSmoothing(0)` so tab-switch lag spikes do not cause scroll jumps.
6. **Floating Overlay Scrollbar Sync (`src/components/ui/floating-scrollbar.tsx`):** Updates thumb position directly via `requestAnimationFrame` on native scroll and dispatches `niforix:scroll-drag` events so `SmoothScrollProvider` calls `lenis.scrollTo(top, { immediate: true })` cleanly during pointer dragging.
7. **Mandatory Teardown:** On unmount or route transition into `/admin`, removes the `matchMedia` listener, `niforix:scroll-drag` listener, detaches `lenis.off('scroll', onScroll)`, calls `gsap.ticker.remove(tick)`, and calls `lenis.destroy()`.

Do **not** call a standalone `requestAnimationFrame` loop for Lenis alongside `gsap.ticker.add`—doing so runs two competing `raf` ticks per frame.

---

## 4. GSAP Context & React Lifecycle Cleanup

Every GSAP animation inside React **must** use `gsap.context()` scoped to a container `ref`:

```tsx
React.useEffect(() => {
  const el = containerRef.current;
  if (!el) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = gsap.context(() => {
    // Scoped tweens & ScrollTriggers here
  }, el);

  return () => {
    ctx.revert(); // Kills all ScrollTriggers and reverts inline styles cleanly
  };
}, [dependencies]);
```

- Always include `clearProps: 'transform,opacity'` on one-shot entrance tweens (`once: true`) so resting elements do not retain unnecessary GPU compositing layers or stacking contexts.
- Avoid animating layout-triggering CSS properties (`top`, `left`, `width`, `height`, `margin`, `padding`). Restrict animations to composite-friendly properties (`transform`: `x`, `y`, `yPercent`, `scale`, and `opacity`).

---

## 5. Reduced-Motion & Accessibility Mandate

Respecting `prefers-reduced-motion: reduce` is mandatory across all three layers:

1. **CSS Layer (`src/app/globals.css`):** Global `@media (prefers-reduced-motion: reduce)` collapses CSS transition and keyframe durations to `0.01ms` and forces `scroll-behavior: auto`.
2. **Lenis & GSAP Layer:** Both `SmoothScrollProvider` and `GsapScrollSection` check `window.matchMedia('(prefers-reduced-motion: reduce)')` before initialising; `SmoothScrollProvider` also listens dynamically to `change` events on the media query to stop/start Lenis if the user toggles OS accessibility settings mid-session.
3. **Framer Motion Layer:** `FadeIn`, `StaggerContainer`, `StaggerItem`, `SiteHeader`, and `HeroSection` call `useReducedMotion()` and render static visible elements (or instant opacity changes without `y` translation) when reduced motion is active.

---

## 6. Mobile, Scroll Restoration & CLS Prevention

- **Touch Devices:** Lenis is configured with `smoothWheel: true` and native touch inertia (`touchMultiplier: 1.5`) so iOS/Android touch scrolling remains natural and responsive without hijacking native momentum.
- **Scroll Restoration:** Keep `html { scroll-behavior: auto; }` in `globals.css` so Next.js App Router route transitions jump cleanly to the top of newly navigated pages without slow smooth-scroll lag across long pages.
- **Zero Animation CLS:** Never hide SSR HTML with `display: none` or `height: 0` prior to hydration (except collapsed mobile/dropdown menus). Subtle vertical offsets must use `transform: translateY(...)` (`14px`–`20px` max) inside fixed-dimension containers so Cumulative Layout Shift (CLS) remains `0`.
