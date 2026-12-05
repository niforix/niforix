'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { cn } from '@/lib/utils';
import type { NavigationItem, WebsiteSettings } from '@/types/cms';

interface SiteHeaderProps {
  settings: WebsiteSettings;
  navItems: NavigationItem[];
  heroOverlayEligible?: boolean;
}

const ABOUT_SUBITEMS = [
  { label: 'Why Us', href: '/about/why-us' },
  { label: 'Our Team', href: '/about/team' },
  { label: 'Careers', href: '/about/careers' },
];

const MEDIA_SUBITEMS = [
  { label: 'News', href: '/media/news' },
  { label: 'Blog', href: '/blog' },
];

export function SiteHeader({
  settings,
  navItems,
  heroOverlayEligible = false,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [scrolled, setScrolled] = React.useState(false);
  const [aboutOpen, setAboutOpen] = React.useState(false);
  const [mediaOpen, setMediaOpen] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = React.useState(false);
  const [mobileMediaOpen, setMobileMediaOpen] = React.useState(false);
  const aboutDropdownRef = React.useRef<HTMLDivElement>(null);
  const mediaDropdownRef = React.useRef<HTMLDivElement>(null);

  const isHome = pathname === '/';
  const isTransparentHeroOverlay = isHome && heroOverlayEligible && !scrolled && !mobileOpen;

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenus = React.useCallback(() => {
    setAboutOpen(false);
    setMediaOpen(false);
    setMobileOpen(false);
  }, []);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setAboutOpen(false);
        setMediaOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (aboutDropdownRef.current && !aboutDropdownRef.current.contains(target)) {
        setAboutOpen(false);
      }
      if (mediaDropdownRef.current && !mediaDropdownRef.current.contains(target)) {
        setMediaOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  const isAboutItem = (item: NavigationItem) =>
    item.href === '/about' || item.label.toLowerCase() === 'about';

  const isMediaItem = (item: NavigationItem) =>
    item.href === '/media' ||
    item.href === '/blog' ||
    item.href === '/insights' ||
    item.label.toLowerCase() === 'media' ||
    item.label.toLowerCase() === 'blog' ||
    item.label.toLowerCase() === 'insights';

  const isContactItem = (item: NavigationItem) =>
    item.href === '/contact' || item.label.toLowerCase() === 'contact';

  const visibleNavItems = navItems.filter((item) => !isContactItem(item));

  return (
    <header
      className={cn(
        'z-40 w-full transition-all duration-300',
        isHome && heroOverlayEligible ? 'fixed top-0 left-0 right-0' : 'sticky top-0',
        isTransparentHeroOverlay
          ? 'border-b border-transparent bg-transparent'
          : scrolled
            ? 'border-b border-border bg-background/95 backdrop-blur-md shadow-[var(--shadow-sm)]'
            : 'border-b border-border/70 bg-background'
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-[var(--radius-control)] focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:text-primary-foreground"
      >
        Skip to main content
      </a>

      <div className="container-corporate flex h-[76px] items-center justify-between gap-6">
        <Link
          href="/"
          onClick={closeMenus}
          className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-[var(--radius-control)]"
          aria-label={`${settings.site_name} Home`}
        >
          <BrandLogo
            siteName={settings.site_name}
            logoUrl={settings.logo_light_url}
            inverted={isTransparentHeroOverlay}
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1.5">
          {visibleNavItems.map((item) => {
            if (isAboutItem(item)) {
              const active = isActive('/about');
              return (
                <div
                  key={item.id}
                  ref={aboutDropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setMediaOpen(false);
                    setAboutOpen(true);
                  }}
                  onMouseLeave={() => setAboutOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={aboutOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      setMediaOpen(false);
                      setAboutOpen((prev) => !prev);
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[var(--radius-control)] px-3.5 py-2 text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer',
                      isTransparentHeroOverlay
                        ? active
                          ? 'bg-brand-blue/8 text-brand-blue dark:bg-white/12 dark:text-white'
                          : 'text-ink-strong hover:bg-brand-blue/8 hover:text-brand-blue dark:text-white/90 dark:hover:bg-white/10 dark:hover:text-white'
                        : active
                          ? 'text-brand-blue'
                          : 'text-ink-strong hover:text-brand-blue'
                    )}
                  >
                    <span>About</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        aboutOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {aboutOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full z-50 w-44 pt-2"
                      >
                        <div className="rounded-[var(--radius-card)] border border-border bg-popover p-1.5 shadow-[var(--shadow-md)]">
                          {ABOUT_SUBITEMS.map(({ label, href }) => (
                            <Link
                              key={href}
                              href={href}
                              onClick={closeMenus}
                              className={cn(
                                'block rounded-[var(--radius-control)] px-3.5 py-2.5 text-sm font-semibold transition-colors',
                                isActive(href)
                                  ? 'bg-brand-blue-subtle text-brand-blue'
                                  : 'text-ink-strong hover:bg-secondary hover:text-brand-blue'
                              )}
                            >
                              {label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            if (isMediaItem(item)) {
              const active = isActive('/media') || isActive('/blog');
              return (
                <div
                  key={item.id}
                  ref={mediaDropdownRef}
                  className="relative"
                  onMouseEnter={() => {
                    setAboutOpen(false);
                    setMediaOpen(true);
                  }}
                  onMouseLeave={() => setMediaOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={mediaOpen}
                    aria-haspopup="true"
                    onClick={() => {
                      setAboutOpen(false);
                      setMediaOpen((prev) => !prev);
                    }}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-[var(--radius-control)] px-3.5 py-2 text-[14.5px] font-semibold transition-colors duration-200 cursor-pointer',
                      isTransparentHeroOverlay
                        ? active
                          ? 'bg-brand-blue/8 text-brand-blue dark:bg-white/12 dark:text-white'
                          : 'text-ink-strong hover:bg-brand-blue/8 hover:text-brand-blue dark:text-white/90 dark:hover:bg-white/10 dark:hover:text-white'
                        : active
                          ? 'text-brand-blue'
                          : 'text-ink-strong hover:text-brand-blue'
                    )}
                  >
                    <span>Media</span>
                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 transition-transform duration-200',
                        mediaOpen && 'rotate-180'
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {mediaOpen && (
                      <motion.div
                        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        className="absolute left-0 top-full z-50 w-44 pt-2"
                      >
                        <div className="rounded-[var(--radius-card)] border border-border bg-popover p-1.5 shadow-[var(--shadow-md)]">
                          {MEDIA_SUBITEMS.map(({ label, href }) => (
                            <Link
                              key={href}
                              href={href}
                              onClick={closeMenus}
                              className={cn(
                                'block rounded-[var(--radius-control)] px-3.5 py-2.5 text-sm font-semibold transition-colors',
                                isActive(href)
                                  ? 'bg-brand-blue-subtle text-brand-blue'
                                  : 'text-ink-strong hover:bg-secondary hover:text-brand-blue'
                              )}
                            >
                              {label}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            const active = isActive(item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={closeMenus}
                className={cn(
                  'rounded-[var(--radius-control)] px-3.5 py-2 text-[14.5px] font-semibold transition-colors duration-200',
                  isTransparentHeroOverlay
                    ? active
                      ? 'bg-brand-blue/8 text-brand-blue dark:bg-white/12 dark:text-white'
                      : 'text-ink-strong hover:bg-brand-blue/8 hover:text-brand-blue dark:text-white/88 dark:hover:bg-white/10 dark:hover:text-white'
                    : active
                      ? 'text-brand-blue'
                      : 'text-ink-strong hover:text-brand-blue'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <ThemeToggle
            className={cn(
              isTransparentHeroOverlay &&
                'border-border bg-white/75 text-ink-strong backdrop-blur-xs hover:bg-white dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/15 dark:hover:text-white'
            )}
          />
          {isTransparentHeroOverlay ? (
            <Link
              href="/contact"
              className="inline-flex h-10 items-center justify-center rounded-[var(--radius-button)] border border-primary bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[var(--shadow-xs)] transition-all duration-300 hover:bg-primary-hover dark:border-white/35 dark:bg-white/5 dark:text-white dark:shadow-none dark:backdrop-blur-xs dark:hover:border-white dark:hover:bg-white dark:hover:text-[#06070C]"
            >
              Contact
            </Link>
          ) : (
            <Button asChild variant="secondary" className="h-10 px-5 text-[14.5px] font-medium">
              <Link href="/contact">Contact</Link>
            </Button>
          )}
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle
            className={cn(
              isTransparentHeroOverlay &&
                'border-border bg-white/75 text-ink-strong backdrop-blur-xs hover:bg-white dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/15 dark:hover:text-white'
            )}
          />
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={cn(
              'inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] border cursor-pointer transition-colors',
              isTransparentHeroOverlay
                ? 'border-border bg-white/75 text-ink-strong hover:bg-white dark:border-white/25 dark:bg-white/5 dark:text-white dark:hover:bg-white/15'
                : 'border-border bg-background text-ink-strong hover:bg-secondary'
            )}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-border bg-background lg:hidden"
          >
            <div className="container-corporate py-5 space-y-2">
              {visibleNavItems.map((item) => {
                if (isAboutItem(item)) {
                  return (
                    <div key={item.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileAboutOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold text-ink-strong hover:bg-secondary cursor-pointer"
                      >
                        <span>About</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-muted-foreground transition-transform',
                            mobileAboutOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      {mobileAboutOpen && (
                        <div className="ml-3 space-y-1 border-l-2 border-brand-blue pl-3">
                          {ABOUT_SUBITEMS.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={closeMenus}
                              className={cn(
                                'block rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium',
                                isActive(sub.href)
                                  ? 'bg-brand-blue-subtle text-brand-blue'
                                  : 'text-foreground-secondary hover:bg-secondary hover:text-ink-strong'
                              )}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                if (isMediaItem(item)) {
                  return (
                    <div key={item.id} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileMediaOpen((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold text-ink-strong hover:bg-secondary cursor-pointer"
                      >
                        <span>Media</span>
                        <ChevronDown
                          className={cn(
                            'h-4 w-4 text-muted-foreground transition-transform',
                            mobileMediaOpen && 'rotate-180'
                          )}
                        />
                      </button>
                      {mobileMediaOpen && (
                        <div className="ml-3 space-y-1 border-l-2 border-brand-blue pl-3">
                          {MEDIA_SUBITEMS.map((sub) => (
                            <Link
                              key={sub.href}
                              href={sub.href}
                              onClick={closeMenus}
                              className={cn(
                                'block rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium',
                                isActive(sub.href)
                                  ? 'bg-brand-blue-subtle text-brand-blue'
                                  : 'text-foreground-secondary hover:bg-secondary hover:text-ink-strong'
                              )}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={closeMenus}
                    className={cn(
                      'block rounded-[var(--radius-control)] px-3 py-2.5 text-sm font-semibold',
                      isActive(item.href)
                        ? 'bg-brand-blue-subtle text-brand-blue'
                        : 'text-ink-strong hover:bg-secondary hover:text-brand-blue'
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3 border-t border-border">
                <Button asChild className="w-full">
                  <Link href="/contact" onClick={closeMenus}>
                    Contact
                  </Link>
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
