import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import {
  getNavigationItems,
  getPublishedHero,
  getPublishedServices,
  getWebsiteSettings,
} from '@/lib/cms/queries';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [settings, services, headerNav, hero] = await Promise.all([
    getWebsiteSettings(),
    getPublishedServices(),
    getNavigationItems('header'),
    getPublishedHero(),
  ]);

  const heroOverlayEligible = Boolean(
    hero?.is_enabled &&
      (hero.layout_variant === 'floating-immersive' ||
        hero.background_treatment === 'immersive' ||
        hero.background_treatment === 'immersive-dark' ||
        hero.background_treatment === 'dark-contrast')
  );

  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader
        settings={settings}
        navItems={headerNav}
        heroOverlayEligible={heroOverlayEligible}
      />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter settings={settings} services={services} />
    </div>
  );
}
