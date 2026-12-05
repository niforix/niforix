import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DynamicIcon } from '@/components/ui/icon-map';
import { GsapScrollSection } from '@/components/motion/gsap-scroll-section';
import { FadeIn } from '@/components/motion/reveal';
import { cn, formatDate } from '@/lib/utils';
import type {
  Article,
  HomepageSection,
  Industry,
  Project,
  Service,
} from '@/types/cms';

interface HomepageSectionsProps {
  sections: HomepageSection[];
  services: Service[];
  industries: Industry[];
  projects: Project[];
  articles: Article[];
}

export function HomepageSections({
  sections,
  services,
  industries,
  projects,
  articles,
}: HomepageSectionsProps) {
  const ordered = [...sections]
    .filter((s) => s.is_enabled && s.status === 'published')
    .sort((a, b) => a.display_order - b.display_order);

  return (
    <>
      {ordered.map((section) => {
        switch (section.section_key) {
          case 'company_intro':
            return <CompanyIntroSection key={section.id} section={section} />;
          case 'services':
            return (
              <ServicesOverviewSection
                key={section.id}
                section={section}
                services={services}
              />
            );
          case 'industries':
            return (
              <IndustriesOverviewSection
                key={section.id}
                section={section}
                industries={industries}
              />
            );
          case 'featured_projects':
            return (
              <FeaturedProjectsSection
                key={section.id}
                section={section}
                projects={projects}
              />
            );
          case 'why_choose_us':
            return <WhyChooseUsSection key={section.id} section={section} />;
          case 'insights':
          case 'blog':
            return (
              <BlogPreviewSection
                key={section.id}
                section={section}
                articles={articles}
              />
            );
          case 'final_cta':
            return <FinalCtaSection key={section.id} section={section} />;
          default:
            return null;
        }
      })}
    </>
  );
}

function CompanyIntroSection({ section }: { section: HomepageSection }) {
  const accentPhrase = section.subtitle || 'build for what comes next.';

  return (
    <section className="border-b border-border bg-background py-18 sm:py-22 lg:py-28">
      <div className="container-corporate">
        <FadeIn className="mx-auto max-w-4xl text-center">
          <h2 className="text-[22px] sm:text-[26px] lg:text-[30px] font-normal leading-[1.48] tracking-[-0.015em] text-ink-strong">
            {section.title}{' '}
            <span className="font-semibold italic text-brand-blue">{accentPhrase}</span>
          </h2>
        </FadeIn>
      </div>
    </section>
  );
}

function ServicesOverviewSection({
  section,
  services,
}: {
  section: HomepageSection;
  services: Service[];
}) {
  const featuredIds = section.config?.featured_service_ids;
  const displayServices = (
    featuredIds && featuredIds.length > 0
      ? services.filter((s) => featuredIds.includes(s.id))
      : services.slice(0, 6)
  ).sort((a, b) => a.display_order - b.display_order);

  return (
    <section className="border-b border-border bg-background-secondary py-20 lg:py-28">
      <GsapScrollSection staggerSelector="[data-service-row]" className="container-corporate space-y-14">
        <SectionHeading
          title={section.title}
          description={section.description}
          ctaLabel={section.cta_label}
          ctaHref={section.cta_href}
          tone="brand"
        />

        {/* Structured Practice Cards with 4px Brand Blue Top-Border Hover Accent */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {displayServices.map((service) => (
            <Link
              key={service.id}
              data-service-row
              href={`/services/${service.slug}`}
              className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-border border-t-[4px] border-t-transparent bg-card p-7 shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-t-brand-blue hover:shadow-[var(--shadow-md)]"
            >
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-[20px] font-semibold leading-[1.25] text-foreground group-hover:text-brand-blue transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[15px] font-normal leading-[1.7] text-foreground-secondary">
                    {service.short_description}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex items-center gap-1 text-[14px] font-semibold text-ink-strong group-hover:text-brand-blue transition-colors">
                <ChevronRight
                  className="h-4 w-4 text-brand-blue transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2.5}
                />
                <span>Learn More</span>
              </div>
            </Link>
          ))}
        </div>
      </GsapScrollSection>
    </section>
  );
}

function IndustriesOverviewSection({
  section,
  industries,
}: {
  section: HomepageSection;
  industries: Industry[];
}) {
  return (
    <section className="border-b border-border bg-background py-20 lg:py-28">
      <GsapScrollSection staggerSelector="[data-industry-item]" className="container-corporate space-y-14">
        <SectionHeading
          title={section.title}
          description={section.description}
          ctaLabel={section.cta_label}
          ctaHref={section.cta_href}
          tone="black"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {industries.slice(0, 8).map((industry) => (
            <Link
              key={industry.id}
              data-industry-item
              href={`/industries/${industry.slug}`}
              className="group flex flex-col justify-between rounded-[var(--radius-card)] border border-border bg-card p-6 shadow-[var(--shadow-xs)] transition-all duration-300 hover:bg-surface-tint/60 hover:border-brand-blue/35 hover:shadow-[var(--shadow-sm)]"
            >
              <div className="space-y-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                  <DynamicIcon name={industry.icon_name} className="h-5 w-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-[18px] font-semibold text-ink-strong group-hover:text-brand-blue transition-colors">
                    {industry.name}
                  </h3>
                  <p className="line-clamp-3 text-[14px] font-normal leading-[1.68] text-foreground-secondary">
                    {industry.short_description}
                  </p>
                </div>
              </div>

              <div className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-ink-strong group-hover:text-brand-blue">
                <ChevronRight className="h-3.5 w-3.5 text-brand-blue" strokeWidth={2.5} />
                <span>See How We Help</span>
              </div>
            </Link>
          ))}
        </div>
      </GsapScrollSection>
    </section>
  );
}

function FeaturedProjectsSection({
  section,
  projects,
}: {
  section: HomepageSection;
  projects: Project[];
}) {
  const featuredIds = section.config?.featured_project_ids;
  const displayProjects =
    featuredIds && featuredIds.length > 0
      ? projects.filter((p) => featuredIds.includes(p.id))
      : projects.filter((p) => p.is_featured).slice(0, 3);

  const items = displayProjects.length > 0 ? displayProjects : projects.slice(0, 3);

  return (
    <section className="border-b border-border bg-background-secondary py-20 lg:py-28">
      <GsapScrollSection staggerSelector="[data-project-card]" className="container-corporate space-y-14">
        <SectionHeading
          title={section.title}
          description={section.description}
          ctaLabel={section.cta_label}
          ctaHref={section.cta_href}
          tone="brand"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {items.map((project) => (
            <Link
              key={project.id}
              data-project-card
              href={`/work/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-brand-blue/40 hover:shadow-[var(--shadow-md)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alternate">
                {project.cover_image_url && (
                  <Image
                    src={project.cover_image_url}
                    alt={project.cover_image_alt || project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.industry && (
                      <Badge variant="default">{project.industry.name}</Badge>
                    )}
                    {project.client_authorized && project.client_name && (
                      <Badge variant="neutral">{project.client_name}</Badge>
                    )}
                  </div>
                  <h3 className="text-[19px] font-semibold leading-snug text-ink-strong group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="line-clamp-3 text-[14.5px] font-normal leading-[1.68] text-foreground-secondary">
                    {project.short_description}
                  </p>
                </div>

                <div className="flex items-center gap-1 border-t border-border pt-4 text-[13.5px] font-semibold text-ink-strong group-hover:text-brand-blue">
                  <ChevronRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
                  <span>See Project Details</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </GsapScrollSection>
    </section>
  );
}

function WhyChooseUsSection({ section }: { section: HomepageSection }) {
  const defaultItems = [
    {
      title: 'Clear Planning First',
      description:
        'Every project starts with a simple, well-structured plan so your team knows what is being built and why.',
      icon: 'Layers',
    },
    {
      title: 'Privacy & Security Built In',
      description:
        'Data protection, controlled user access, and regular quality checks are standard in everything we build.',
      icon: 'ShieldCheck',
    },
    {
      title: 'One Accountable Team',
      description:
        'Software developers, cloud engineers, privacy specialists, and advisors work together under one roof.',
      icon: 'Cpu',
    },
    {
      title: 'Long-Term Support & Care',
      description:
        'We build systems that are easy for your team to run—and offer ongoing maintenance and monitoring after launch.',
      icon: 'Activity',
    },
  ];

  const items =
    section.config?.items && section.config.items.length > 0
      ? section.config.items
      : defaultItems;

  return (
    <section className="border-b border-border bg-background py-20 lg:py-28">
      <div className="container-corporate space-y-14">
        <div className="max-w-3xl space-y-3">
          <h2 className="text-[30px] sm:text-[34px] font-bold tracking-[-0.015em] text-ink-strong leading-[1.2]">
            {section.title}
          </h2>
          {section.description && (
            <p className="text-[16px] font-normal leading-[1.7] text-foreground-secondary">
              {section.description}{' '}
              <strong className="font-semibold text-ink-strong">
                Built so your team can rely on it every day.
              </strong>
            </p>
          )}
        </div>

        {/* Tenece-inspired alternating white and cool-neutral value cards with Semibold Brand Blue headings */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={cn(
                'rounded-[var(--radius-card)] border border-border p-7 space-y-4 shadow-[var(--shadow-sm)] transition-colors duration-300 hover:bg-background-secondary',
                idx % 2 === 1 ? 'bg-background-secondary' : 'bg-card'
              )}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                <DynamicIcon name={item.icon || 'Layers'} className="h-5 w-5" />
              </div>
              <h3 className="text-[20px] font-semibold leading-[1.25] text-brand-blue">
                {item.title}
              </h3>
              <p className="text-[14.5px] font-normal leading-[1.7] text-foreground-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BlogPreviewSection({
  section,
  articles,
}: {
  section: HomepageSection;
  articles: Article[];
}) {
  const featuredIds = section.config?.featured_article_ids;
  const displayArticles =
    featuredIds && featuredIds.length > 0
      ? articles.filter((a) => featuredIds.includes(a.id))
      : articles.slice(0, 3);

  return (
    <section className="border-b border-border bg-background-secondary py-20 lg:py-28">
      <GsapScrollSection staggerSelector="[data-article-card]" className="container-corporate space-y-14">
        <SectionHeading
          title={section.title}
          description={section.description}
          ctaLabel={section.cta_label}
          ctaHref={section.cta_href}
          tone="black"
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {displayArticles.map((article) => (
            <Link
              key={article.id}
              data-article-card
              href={`/blog/${article.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-border bg-card shadow-[var(--shadow-xs)] transition-all duration-300 hover:border-brand-blue/40 hover:shadow-[var(--shadow-md)]"
            >
              {article.cover_image_url && (
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-background-alternate">
                  <Image
                    src={article.cover_image_url}
                    alt={article.cover_image_alt || article.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-7">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                  {article.category ? (
                    <Badge variant="default">{article.category.name}</Badge>
                  ) : (
                    <span />
                  )}
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.reading_time_minutes} min read
                  </span>
                </div>

                <h3 className="text-[19px] font-semibold leading-snug text-ink-strong group-hover:text-brand-blue transition-colors">
                  {article.title}
                </h3>

                <p className="line-clamp-3 text-[14.5px] font-normal leading-[1.7] text-foreground-secondary">
                  {article.excerpt}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                <span className="text-muted-foreground">
                  {formatDate(article.published_at)}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-ink-strong group-hover:text-brand-blue">
                  <ChevronRight className="h-3.5 w-3.5 text-brand-blue" strokeWidth={2.5} />
                  Read Post
                </span>
              </div>
              </div>
            </Link>
          ))}
        </div>
      </GsapScrollSection>
    </section>
  );
}

function FinalCtaSection({ section }: { section: HomepageSection }) {
  return (
    <section className="bg-background py-20 lg:py-24">
      <div className="container-corporate">
        {/* Soft Brand-Tinted Callout Strip inspired by Tenece's callout banner */}
        <div className="rounded-[var(--radius-card)] bg-surface-tint px-8 py-12 sm:px-14 sm:py-14 border border-brand-blue/12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.015em] text-foreground leading-[1.25]">
                {section.title}
              </h2>
              {section.description && (
                <p className="text-[15.5px] font-normal leading-[1.7] text-foreground-secondary">
                  {section.description}
                </p>
              )}
            </div>

            <div className="shrink-0">
              <Button asChild size="lg">
                <Link href={section.cta_href || '/contact'}>
                  <span>{section.cta_label || 'Start Your Project With Us'}</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
