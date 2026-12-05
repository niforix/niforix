'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Integrates Lenis smooth scrolling with GSAP's ticker and ScrollTrigger.
 * - Strictly respects `prefers-reduced-motion`.
 * - Disabled on `/admin` routes for crisp native dashboard scrolling.
 * - Cleans up Lenis instance, ticker callback, and listeners on unmount.
 */
export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  React.useEffect(() => {
    if (pathname?.startsWith('/admin')) {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    const onScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', onScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const handleDragScroll = (event: Event) => {
      const customEvent = event as CustomEvent<{ top: number }>;
      if (typeof customEvent.detail?.top === 'number') {
        lenis.scrollTo(customEvent.detail.top, { immediate: true });
      }
    };

    mediaQuery.addEventListener('change', handleMotionChange);
    window.addEventListener('niforix:scroll-drag', handleDragScroll);

    return () => {
      mediaQuery.removeEventListener('change', handleMotionChange);
      window.removeEventListener('niforix:scroll-drag', handleDragScroll);
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [pathname]);

  return <>{children}</>;
}
