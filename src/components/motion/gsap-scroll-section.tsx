'use client';

import * as React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface GsapScrollSectionProps {
  children: React.ReactNode;
  className?: string;
  /** CSS selector inside this section for staggered scroll reveal */
  staggerSelector?: string;
  /** Subtle parallax image selector inside this section */
  parallaxSelector?: string;
}

/**
 * GSAP ScrollTrigger wrapper with strict context reversion and reduced-motion support.
 * Essential content remains visible even without JS or with prefers-reduced-motion.
 */
export function GsapScrollSection({
  children,
  className,
  staggerSelector,
  parallaxSelector,
}: GsapScrollSectionProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      if (staggerSelector) {
        const targets = el.querySelectorAll(staggerSelector);
        if (targets.length > 0) {
          gsap.fromTo(
            targets,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: el,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }
      }

      if (parallaxSelector) {
        const media = el.querySelector(parallaxSelector);
        if (media) {
          gsap.fromTo(
            media,
            { yPercent: -4 },
            {
              yPercent: 4,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      }
    }, el);

    return () => {
      ctx.revert();
    };
  }, [staggerSelector, parallaxSelector]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
