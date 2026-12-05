import { HeroSection } from '@/components/home/hero-section';
import { HomepageSections } from '@/components/home/homepage-sections';
import {
  getHomepageSections,
  getPublishedArticles,
  getPublishedHero,
  getPublishedIndustries,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/cms/queries';

export const revalidate = 60;

export default async function HomePage() {
  const [hero, sections, services, industries, projects, articles] = await Promise.all([
    getPublishedHero(),
    getHomepageSections(),
    getPublishedServices(),
    getPublishedIndustries(),
    getPublishedProjects(),
    getPublishedArticles(),
  ]);

  return (
    <div className="relative">
      {hero && <HeroSection hero={hero} />}
      {/* Elevated content layer glides cleanly over the floating sticky hero stage on scroll */}
      <div className="relative z-10 bg-background shadow-[0_-16px_40px_-12px_rgba(0,0,0,0.18)]">
        <HomepageSections
          sections={sections}
          services={services}
          industries={industries}
          projects={projects}
          articles={articles}
        />
      </div>
    </div>
  );
}
