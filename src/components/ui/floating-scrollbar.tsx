'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const TRACK_PADDING = 10;
const MIN_THUMB_HEIGHT = 36;
const MAX_THUMB_HEIGHT = 68;

/**
 * Floating overlay scrollbar thumb:
 * - Replaces the browser's reserved right-hand scrollbar gutter so the page spans 100% width.
 * - Moves in real time as the user scrolls up/down (updated directly via rAF for 60–120fps smoothness).
 * - Supports click-and-drag via Pointer Events, syncing cleanly with Lenis smooth scrolling.
 */
export function FloatingScrollbar() {
  const pathname = usePathname();
  const thumbRef = React.useRef<HTMLDivElement | null>(null);
  const metricsRef = React.useRef({
    scrollHeight: 0,
    clientHeight: 0,
    thumbHeight: MIN_THUMB_HEIGHT,
    trackHeight: 0,
  });
  const dragRef = React.useRef<{
    active: boolean;
    pointerId: number | null;
    startY: number;
    startScrollTop: number;
  }>({
    active: false,
    pointerId: null,
    startY: 0,
    startScrollTop: 0,
  });
  const scrollTimerRef = React.useRef<number | null>(null);
  const rafRef = React.useRef<number | null>(null);

  const [scrollable, setScrollable] = React.useState(false);
  const [isScrolling, setIsScrolling] = React.useState(false);
  const [isDragging, setIsDragging] = React.useState(false);
  const [isHovered, setIsHovered] = React.useState(false);

  const syncThumb = React.useCallback(() => {
    const doc = document.documentElement;
    const scrollHeight = doc.scrollHeight;
    const clientHeight = window.innerHeight;
    const maxScroll = Math.max(0, scrollHeight - clientHeight);
    const canScroll = maxScroll > 8;

    setScrollable((prev) => (prev === canScroll ? prev : canScroll));

    const trackHeight = Math.max(0, clientHeight - TRACK_PADDING * 2);
    const rawHeight = scrollHeight > 0 ? (clientHeight / scrollHeight) * trackHeight : MIN_THUMB_HEIGHT;
    const thumbHeight = Math.min(MAX_THUMB_HEIGHT, Math.max(MIN_THUMB_HEIGHT, rawHeight));

    metricsRef.current = {
      scrollHeight,
      clientHeight,
      thumbHeight,
      trackHeight,
    };

    const thumb = thumbRef.current;
    if (!thumb || !canScroll) return;

    const scrollTop = window.scrollY || doc.scrollTop || 0;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
    const maxTravel = Math.max(0, trackHeight - thumbHeight);
    const top = TRACK_PADDING + progress * maxTravel;

    thumb.style.height = `${thumbHeight}px`;
    thumb.style.transform = `translate3d(0, ${top}px, 0)`;
    thumb.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  }, []);

  React.useEffect(() => {
    const scheduleSync = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        syncThumb();
      });
    };

    const handleScroll = () => {
      scheduleSync();
      setIsScrolling(true);
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
      }
      scrollTimerRef.current = window.setTimeout(() => {
        setIsScrolling(false);
      }, 900);
    };

    scheduleSync();

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleSync, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      scheduleSync();
    });
    resizeObserver.observe(document.documentElement);
    if (document.body) {
      resizeObserver.observe(document.body);
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleSync);
      resizeObserver.disconnect();
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (scrollTimerRef.current !== null) {
        window.clearTimeout(scrollTimerRef.current);
        scrollTimerRef.current = null;
      }
    };
  }, [pathname, syncThumb]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    e.stopPropagation();

    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      pointerId: e.pointerId,
      startY: e.clientY,
      startScrollTop: window.scrollY || document.documentElement.scrollTop || 0,
    };

    document.documentElement.style.userSelect = 'none';
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    e.preventDefault();

    const { scrollHeight, clientHeight, thumbHeight, trackHeight } = metricsRef.current;
    const maxScroll = Math.max(0, scrollHeight - clientHeight);
    const maxTravel = Math.max(1, trackHeight - thumbHeight);

    const deltaY = e.clientY - dragRef.current.startY;
    const nextTop = Math.min(
      maxScroll,
      Math.max(0, dragRef.current.startScrollTop + (deltaY / maxTravel) * maxScroll)
    );

    window.dispatchEvent(new CustomEvent('niforix:scroll-drag', { detail: { top: nextTop } }));
    window.scrollTo({ top: nextTop, behavior: 'instant' });
    syncThumb();
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    if (dragRef.current.pointerId !== null && e.currentTarget.hasPointerCapture(dragRef.current.pointerId)) {
      e.currentTarget.releasePointerCapture(dragRef.current.pointerId);
    }
    dragRef.current = {
      active: false,
      pointerId: null,
      startY: 0,
      startScrollTop: 0,
    };
    document.documentElement.style.userSelect = '';
    setIsDragging(false);
  };

  const active = isDragging || isHovered;

  return (
    <div
      aria-hidden={!scrollable}
      className={cn(
        'pointer-events-none fixed inset-y-0 right-0 z-50 w-5 select-none',
        !scrollable && 'hidden'
      )}
    >
      <div
        ref={thumbRef}
        role="scrollbar"
        aria-controls="main-content"
        aria-orientation="vertical"
        aria-label="Page scrollbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        tabIndex={-1}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        className={cn(
          'pointer-events-auto absolute top-0 right-0 flex w-5 justify-end pr-1.5 will-change-transform touch-none',
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        )}
        style={{ height: `${MIN_THUMB_HEIGHT}px`, transform: `translate3d(0, ${TRACK_PADDING}px, 0)` }}
      >
        <div
          className={cn(
            'h-full rounded-full transition-[width,background-color,opacity,box-shadow] duration-200',
            active
              ? 'w-2 bg-brand-blue opacity-95 shadow-[0_2px_10px_rgba(26,31,113,0.28)]'
              : isScrolling
                ? 'w-1.5 bg-foreground/55 opacity-90 shadow-[0_1px_4px_rgba(0,0,0,0.14)]'
                : 'w-1.5 bg-foreground/30 opacity-65 shadow-[0_1px_4px_rgba(0,0,0,0.08)]'
          )}
        />
      </div>
    </div>
  );
}
