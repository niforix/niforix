'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { HeroContent, HeroSlide } from '@/types/cms';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  hero: HeroContent;
  /** Used in Admin Hero live preview to disable navigation clicks & sticky viewport pinning */
  previewMode?: boolean;
}

const IMAGE_OBJECT_POSITION: Record<HeroContent['image_position'], string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
  left: 'object-left',
  right: 'object-right',
};

function resolveSlides(hero: HeroContent): HeroSlide[] {
  if (hero.slides && hero.slides.length > 0) {
    return hero.slides;
  }
  return [
    {
      id: hero.id || 'default-slide',
      eyebrow: hero.eyebrow,
      headline: hero.headline,
      headline_accent: hero.headline_accent,
      supporting_text: hero.supporting_text,
      primary_cta_label: hero.primary_cta_label,
      primary_cta_href: hero.primary_cta_href,
      primary_cta_enabled: hero.primary_cta_enabled,
      secondary_cta_label: hero.secondary_cta_label,
      secondary_cta_href: hero.secondary_cta_href,
      secondary_cta_enabled: hero.secondary_cta_enabled,
      image_url: hero.image_url,
      image_url_light: hero.image_url_light,
      image_alt: hero.image_alt,
      media_type: hero.media_type || 'image',
      image_position: hero.image_position,
    },
  ];
}

function HeroCtaButton({
  href,
  children,
  variant,
  mode,
  previewMode,
}: {
  href: string;
  children: React.ReactNode;
  variant: 'primary' | 'secondary';
  mode: 'adaptive' | 'dark' | 'standard';
  previewMode: boolean;
}) {
  const adaptiveClasses =
    variant === 'primary'
      ? 'h-12 px-7 rounded-[var(--radius-button)] bg-primary text-primary-foreground font-medium hover:bg-primary-hover shadow-[var(--shadow-sm)] border-0 dark:bg-white dark:text-[#06070C] dark:hover:bg-white/90'
      : 'h-12 px-7 rounded-[var(--radius-button)] border border-border bg-white/85 text-ink-strong hover:bg-white backdrop-blur-xs dark:border-white/30 dark:bg-white/[0.06] dark:text-white dark:hover:bg-white/15';

  const darkClasses =
    variant === 'primary'
      ? 'h-12 px-7 rounded-[var(--radius-button)] bg-white text-[#06070C] font-medium hover:bg-white/90 shadow-[var(--shadow-sm)] border-0'
      : 'h-12 px-7 rounded-[var(--radius-button)] border border-white/30 bg-white/[0.06] text-white hover:bg-white/15 backdrop-blur-xs';

  const customClass =
    mode === 'adaptive' ? adaptiveClasses : mode === 'dark' ? darkClasses : undefined;

  if (previewMode) {
    return (
      <Button
        type="button"
        variant={variant === 'primary' ? 'default' : 'secondary'}
        size="lg"
        className={customClass}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button
      asChild
      variant={variant === 'primary' ? 'default' : 'secondary'}
      size="lg"
      className={customClass}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}

export function HeroSection({ hero, previewMode = false }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const slides = React.useMemo(() => resolveSlides(hero), [hero]);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [paused, setPaused] = React.useState(false);

  const sectionRef = React.useRef<HTMLElement>(null);
  const floatingStageRef = React.useRef<HTMLDivElement>(null);
  const bgParallaxRef = React.useRef<HTMLDivElement>(null);

  const safeIndex = activeIndex < slides.length ? activeIndex : 0;
  const currentSlide = slides[safeIndex];
  const autoplayMs = Math.max(3, hero.autoplay_seconds ?? 6) * 1000;

  const isFloatingImmersive =
    hero.layout_variant === 'floating-immersive' ||
    hero.background_treatment === 'immersive' ||
    hero.background_treatment === 'immersive-dark';

  const isDarkSurface = hero.background_treatment === 'dark-contrast';

  const useStickyFloatingCurtain =
    !previewMode && isFloatingImmersive && hero.floating_scroll !== false;

  // Autoplay timer for multi-slide hero
  React.useEffect(() => {
    if (slides.length <= 1 || paused || prefersReducedMotion) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, autoplayMs);

    return () => window.clearInterval(timer);
  }, [slides.length, paused, prefersReducedMotion, autoplayMs, safeIndex]);

  // GSAP ScrollTrigger floating depth on dedicated outer wrappers (strictly separated from Framer Motion inner slide nodes)
  React.useEffect(() => {
    const sectionEl = sectionRef.current;
    const floatEl = floatingStageRef.current;
    const bgEl = bgParallaxRef.current;

    if (!sectionEl || !floatEl || previewMode || !useStickyFloatingCurtain) {
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        floatEl,
        { y: 0, opacity: 1 },
        {
          y: -38,
          opacity: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionEl,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.35,
          },
        }
      );

      if (bgEl) {
        gsap.fromTo(
          bgEl,
          { scale: 1 },
          {
            scale: 1.06,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }
    }, sectionEl);

    return () => {
      ctx.revert();
    };
  }, [previewMode, useStickyFloatingCurtain]);

  if (!hero.is_enabled && !previewMode) {
    return null;
  }

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  // ============================================================================
  // VARIANT A: FULL-VIEWPORT ADAPTIVE FLOATING IMMERSIVE HERO
  // Light-mode stage by default; switches seamlessly to the dark stage in `.dark`.
  // ============================================================================
  if (isFloatingImmersive) {
    const overlayOpacity = (hero.overlay_opacity ?? 48) / 100;
    const lightSrc = currentSlide.image_url_light || currentSlide.image_url;
    const darkSrc = currentSlide.image_url || currentSlide.image_url_light;
    const isLightSvg = Boolean(lightSrc?.toLowerCase().endsWith('.svg'));
    const isDarkSvg = Boolean(darkSrc?.toLowerCase().endsWith('.svg'));
    const isIllustration = currentSlide.media_type === 'illustration';
    const imagePositionClass =
      IMAGE_OBJECT_POSITION[currentSlide.image_position || hero.image_position] ||
      'object-center';
    const imageFitClass = isIllustration
      ? 'object-cover sm:object-contain lg:object-cover'
      : 'object-cover';

    return (
      <section
        ref={sectionRef}
        aria-label="Hero Showcase"
        className={cn(
          'relative w-full overflow-hidden bg-hero-surface text-ink-strong dark:text-white select-none transition-colors duration-300',
          previewMode ? 'min-h-[620px]' : 'min-h-[100svh]',
          useStickyFloatingCurtain && 'lg:sticky lg:top-0 lg:z-0'
        )}
      >
        {/* Full-Bleed CMS Picture / Illustration Stage (Theme-Adaptive via CSS dark: utilities) */}
        <div ref={bgParallaxRef} className="absolute inset-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id + (lightSrc || '') + (darkSrc || '')}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="absolute inset-0"
            >
              {lightSrc && (
                <Image
                  src={lightSrc}
                  alt={currentSlide.image_alt || currentSlide.headline}
                  fill
                  priority={!previewMode && safeIndex === 0}
                  unoptimized={isLightSvg}
                  sizes="100vw"
                  className={cn(imageFitClass, imagePositionClass, 'dark:hidden')}
                />
              )}
              {darkSrc && (
                <Image
                  src={darkSrc}
                  alt={currentSlide.image_alt || currentSlide.headline}
                  fill
                  priority={!previewMode && safeIndex === 0}
                  unoptimized={isDarkSvg}
                  sizes="100vw"
                  className={cn(imageFitClass, imagePositionClass, 'hidden dark:block')}
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Light-Mode Editorial Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-0 dark:hidden"
            style={{
              background: `radial-gradient(circle at 50% 48%, rgba(245, 246, 251, ${Math.min(
                0.86,
                Math.max(0.42, overlayOpacity + 0.14)
              )}) 0%, rgba(245, 246, 251, ${Math.min(
                0.76,
                Math.max(0.18, overlayOpacity - 0.12)
              )}) 68%, rgba(245, 246, 251, 0.42) 100%)`,
            }}
            aria-hidden="true"
          />

          {/* Dark-Mode Editorial Vignette & Contrast Scrim */}
          <div
            className="pointer-events-none absolute inset-0 hidden dark:block"
            style={{
              background: `radial-gradient(circle at 50% 48%, rgba(6, 7, 12, ${Math.max(
                0.18,
                overlayOpacity - 0.18
              )}) 0%, rgba(6, 7, 12, ${Math.min(0.92, overlayOpacity + 0.25)}) 100%)`,
            }}
            aria-hidden="true"
          />
        </div>

        {/* Centered Floating Copy & Buttons Stage */}
        <div
          ref={floatingStageRef}
          className={cn(
            'relative z-10 container-corporate flex flex-col items-center justify-center text-center',
            previewMode
              ? 'min-h-[620px] py-20'
              : 'min-h-[100svh] pt-28 pb-28 sm:pt-32 sm:pb-32'
          )}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-4xl space-y-6"
            >
              <h1 className="text-4xl font-semibold tracking-[-0.03em] text-ink-strong dark:text-white sm:text-6xl lg:text-[68px] leading-[1.06]">
                <span className="block">{currentSlide.headline}</span>
                {currentSlide.headline_accent && (
                  <span className="mt-1 block font-medium italic text-brand-blue dark:text-white/95">
                    {currentSlide.headline_accent}
                  </span>
                )}
              </h1>

              <p className="mx-auto max-w-2xl text-base leading-relaxed text-foreground-secondary dark:text-white/78 sm:text-lg lg:text-[19px]">
                {currentSlide.supporting_text}
              </p>

              {(currentSlide.primary_cta_enabled || currentSlide.secondary_cta_enabled) && (
                <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
                  {currentSlide.primary_cta_enabled && (
                    <HeroCtaButton
                      href={currentSlide.primary_cta_href}
                      variant="primary"
                      mode="adaptive"
                      previewMode={previewMode}
                    >
                      <span>{currentSlide.primary_cta_label}</span>
                    </HeroCtaButton>
                  )}

                  {currentSlide.secondary_cta_enabled &&
                    currentSlide.secondary_cta_label &&
                    currentSlide.secondary_cta_href && (
                      <HeroCtaButton
                        href={currentSlide.secondary_cta_href}
                        variant="secondary"
                        mode="adaptive"
                        previewMode={previewMode}
                      >
                        <span>{currentSlide.secondary_cta_label}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </HeroCtaButton>
                    )}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom HUD: Playback Controls (Bottom-Left) & Slide Progress Bars (Bottom-Right) */}
        {slides.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-7 z-20 sm:bottom-9">
            <div className="container-corporate flex items-center justify-between gap-4">
              {/* Left: Pause / Prev / Next */}
              <div className="pointer-events-auto flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play hero slideshow' : 'Pause hero slideshow'}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-ink-strong backdrop-blur-xs transition-colors hover:border-brand-blue/40 hover:bg-white hover:text-brand-blue dark:border-white/15 dark:bg-white/[0.08] dark:text-white/85 dark:hover:border-white/35 dark:hover:bg-white/15 dark:hover:text-white cursor-pointer"
                >
                  {paused ? (
                    <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous hero slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-ink-strong backdrop-blur-xs transition-colors hover:border-brand-blue/40 hover:bg-white hover:text-brand-blue dark:border-white/15 dark:bg-white/[0.08] dark:text-white/85 dark:hover:border-white/35 dark:hover:bg-white/15 dark:hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next hero slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/80 text-ink-strong backdrop-blur-xs transition-colors hover:border-brand-blue/40 hover:bg-white hover:text-brand-blue dark:border-white/15 dark:bg-white/[0.08] dark:text-white/85 dark:hover:border-white/35 dark:hover:bg-white/15 dark:hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {/* Right: Sleek Slide Progress Bars */}
              <div
                role="tablist"
                aria-label="Hero slides"
                className="pointer-events-auto flex items-center gap-2.5"
              >
                {slides.map((slide, idx) => {
                  const isCurrent = idx === safeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      aria-label={`Go to slide ${idx + 1}: ${slide.headline}`}
                      onClick={() => setActiveIndex(idx)}
                      className="group py-2 cursor-pointer focus-visible:outline-none"
                    >
                      <span className="relative block h-[2px] w-10 sm:w-14 overflow-hidden rounded-full bg-ink-strong/15 dark:bg-white/25">
                        {isCurrent && (
                          <motion.span
                            key={`${slide.id}-${paused ? 'paused' : 'playing'}`}
                            initial={{ width: paused || prefersReducedMotion ? '100%' : '0%' }}
                            animate={{ width: '100%' }}
                            transition={
                              paused || prefersReducedMotion
                                ? { duration: 0 }
                                : { duration: autoplayMs / 1000, ease: 'linear' }
                            }
                            className="absolute inset-y-0 left-0 bg-brand-blue dark:bg-white"
                          />
                        )}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }

  // ============================================================================
  // VARIANT B: EDITORIAL SPLIT / CENTERED / WIDE LAYOUTS (CMS Selectable)
  // ============================================================================
  const isCentered = hero.layout_variant === 'centered' || hero.text_alignment === 'center';
  const isSplit = hero.layout_variant === 'split';
  const lightSrc = currentSlide.image_url_light || currentSlide.image_url;
  const darkSrc = currentSlide.image_url || currentSlide.image_url_light;
  const isLightSvg = Boolean(lightSrc?.toLowerCase().endsWith('.svg'));
  const isDarkSvg = Boolean(darkSrc?.toLowerCase().endsWith('.svg'));

  const sectionBgClass = cn(
    'relative overflow-hidden border-b border-border',
    hero.background_treatment === 'light-editorial' && 'bg-background',
    hero.background_treatment === 'subtle-grid' && 'bg-background bg-architectural-grid',
    hero.background_treatment === 'split-visual' && 'bg-background-secondary',
    isDarkSurface && 'bg-[#06070C] text-white border-[#1F2338]'
  );

  return (
    <section ref={sectionRef} className={sectionBgClass} aria-label="Introduction">
      <div className="container-corporate py-16 sm:py-20 lg:py-28">
        <div
          className={cn(
            'grid gap-12 lg:gap-16 items-center',
            isSplit && (lightSrc || darkSrc) ? 'lg:grid-cols-12' : 'grid-cols-1'
          )}
        >
          <div
            className={cn(
              'space-y-6',
              isSplit && (lightSrc || darkSrc) ? 'lg:col-span-6' : 'max-w-3xl',
              isCentered && !isSplit && 'mx-auto text-center items-center'
            )}
          >
            <h1
              className={cn(
                'text-4xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-[56px] leading-[1.08]',
                isDarkSurface ? 'text-white' : 'text-foreground'
              )}
            >
              <span className="block">{currentSlide.headline}</span>
              {currentSlide.headline_accent && (
                <span className="mt-1 block italic font-medium opacity-90">
                  {currentSlide.headline_accent}
                </span>
              )}
            </h1>

            <p
              className={cn(
                'text-base leading-relaxed sm:text-lg lg:text-[19px] max-w-2xl',
                isCentered && !isSplit && 'mx-auto',
                isDarkSurface ? 'text-white/75' : 'text-foreground-secondary'
              )}
            >
              {currentSlide.supporting_text}
            </p>

            {(currentSlide.primary_cta_enabled || currentSlide.secondary_cta_enabled) && (
              <div
                className={cn(
                  'flex flex-wrap items-center gap-3.5 pt-2',
                  isCentered && !isSplit && 'justify-center'
                )}
              >
                {currentSlide.primary_cta_enabled && (
                  <HeroCtaButton
                    href={currentSlide.primary_cta_href}
                    variant="primary"
                    mode={isDarkSurface ? 'dark' : 'standard'}
                    previewMode={previewMode}
                  >
                    <span>{currentSlide.primary_cta_label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </HeroCtaButton>
                )}

                {currentSlide.secondary_cta_enabled &&
                  currentSlide.secondary_cta_label &&
                  currentSlide.secondary_cta_href && (
                    <HeroCtaButton
                      href={currentSlide.secondary_cta_href}
                      variant="secondary"
                      mode={isDarkSurface ? 'dark' : 'standard'}
                      previewMode={previewMode}
                    >
                      <span>{currentSlide.secondary_cta_label}</span>
                    </HeroCtaButton>
                  )}
              </div>
            )}
          </div>

          {(lightSrc || darkSrc) && (
            <div className={cn(isSplit ? 'lg:col-span-6' : 'w-full', !isSplit && 'mt-4')}>
              <div
                className={cn(
                  'relative overflow-hidden rounded-[var(--radius-section)] border border-border bg-background-secondary shadow-[var(--shadow-md)]',
                  isSplit ? 'aspect-[16/11]' : 'aspect-[21/9]'
                )}
              >
                {lightSrc && (
                  <Image
                    src={lightSrc}
                    alt={currentSlide.image_alt || currentSlide.headline}
                    fill
                    priority={!previewMode}
                    unoptimized={isLightSvg}
                    sizes={isSplit ? '(max-width: 1024px) 100vw, 50vw' : '100vw'}
                    className={cn(
                      currentSlide.media_type === 'illustration'
                        ? 'object-contain'
                        : 'object-cover',
                      IMAGE_OBJECT_POSITION[currentSlide.image_position || hero.image_position] ||
                        'object-center',
                      'dark:hidden'
                    )}
                  />
                )}
                {darkSrc && (
                  <Image
                    src={darkSrc}
                    alt={currentSlide.image_alt || currentSlide.headline}
                    fill
                    priority={!previewMode}
                    unoptimized={isDarkSvg}
                    sizes={isSplit ? '(max-width: 1024px) 100vw, 50vw' : '100vw'}
                    className={cn(
                      currentSlide.media_type === 'illustration'
                        ? 'object-contain'
                        : 'object-cover',
                      IMAGE_OBJECT_POSITION[currentSlide.image_position || hero.image_position] ||
                        'object-center',
                      'hidden dark:block'
                    )}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
