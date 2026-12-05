import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DynamicIcon } from '@/components/ui/icon-map';
import {
  getPublishedProjects,
  getPublishedServices,
  getServiceBySlug,
} from '@/lib/cms/queries';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.seo_title || service.title,
    description: service.seo_description || service.hero_description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, allProjects] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedServices(),
    getPublishedProjects(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedServices = allServices.filter((s) => s.slug !== service.slug).slice(0, 3);
  const relevantProjects = allProjects
    .filter((p) => p.service_ids?.includes(service.id) || p.services?.some((s) => s.slug === service.slug))
    .slice(0, 2);

  return (
    <div className="bg-background">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-border bg-background-secondary py-14 lg:py-22">
        <div className="container-corporate space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/services" className="hover:text-foreground">Services</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{service.title}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-button)] border border-border bg-card text-brand-blue shadow-[var(--shadow-xs)]">
                <DynamicIcon name={service.icon_name} className="h-6 w-6" />
              </div>
              <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.08]">
                {service.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
                {service.hero_description}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="lg">
                  <Link href={service.cta_href || `/contact?service=${service.slug}`}>
                    <span>{service.cta_label || 'Discuss This Service'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/services">
                    <ArrowLeft className="h-4 w-4" />
                    <span>All Services</span>
                  </Link>
                </Button>
              </div>
            </div>

            {service.hero_image_url && (
              <div className="lg:col-span-5">
                <div className="relative aspect-[16/11] overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card shadow-[var(--shadow-sm)]">
                  <Image
                    src={service.hero_image_url}
                    alt={service.hero_image_alt || service.title}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Overview & Problems Addressed */}
      <section className="border-b border-border py-20">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">How It Works</h2>
            <p className="text-base leading-relaxed text-foreground-secondary">
              {service.overview}
            </p>
          </div>

          <div className="lg:col-span-6 space-y-4 rounded-[var(--radius-feature)] border border-border bg-background-secondary p-7 sm:p-8">
            <h2 className="text-lg font-semibold text-foreground">Problems This Solves</h2>
            <ul className="space-y-3">
              {service.problems_addressed.map((problem, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-foreground-secondary">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-b border-border bg-background-secondary py-20">
        <div className="container-corporate space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              What Is Included
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              Clear, practical help shaped around how your team works every day.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-[var(--radius-card)] border border-border bg-card p-5"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                <span className="text-sm font-medium text-foreground">{cap}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Approach */}
      <section className="border-b border-border py-20">
        <div className="container-corporate space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              How We Work Together
            </h2>
            <p className="text-sm sm:text-base text-foreground-secondary">
              How we plan, build, and support your project step by step with clear updates along the way.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.delivery_approach.map((stage) => (
              <div
                key={stage.step}
                className="rounded-[var(--radius-card)] border border-border bg-background-secondary p-6 space-y-3"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] bg-brand-blue-subtle font-mono text-xs font-semibold text-brand-blue">
                  {stage.step}
                </span>
                <h3 className="text-base font-semibold text-foreground">{stage.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relevant Projects */}
      {relevantProjects.length > 0 && (
        <section className="border-b border-border bg-background-secondary py-20">
          <div className="container-corporate space-y-10">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Example Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relevantProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3 transition-colors hover:border-brand-blue/40"
                >
                  {project.industry && <Badge variant="default">{project.industry.name}</Badge>}
                  <h3 className="text-lg font-semibold text-foreground group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-foreground-secondary">{project.short_description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      <section className="py-20">
        <div className="container-corporate space-y-10">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Other Ways We Can Help
          </h2>
          <div className="grid gap-5 md:grid-cols-3">
            {relatedServices.map((rel) => (
              <Link
                key={rel.id}
                href={`/services/${rel.slug}`}
                className="group rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3 transition-colors hover:border-brand-blue/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-control)] bg-background-secondary text-brand-blue">
                  <DynamicIcon name={rel.icon_name} className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-foreground group-hover:text-brand-blue transition-colors">
                  {rel.title}
                </h3>
                <p className="text-xs leading-relaxed text-foreground-secondary">
                  {rel.short_description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
