import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DynamicIcon } from '@/components/ui/icon-map';
import { getIndustryBySlug, getPublishedProjects } from '@/lib/cms/queries';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = await getIndustryBySlug(slug);
  if (!industry) return { title: 'Industry Not Found' };

  return {
    title: industry.seo_title || `${industry.name} Technology Solutions`,
    description: industry.seo_description || industry.short_description,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [industry, projects] = await Promise.all([
    getIndustryBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!industry) notFound();

  const relatedProjects = projects.filter(
    (p) => p.industry_id === industry.id || p.industry?.slug === industry.slug
  );

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-14 lg:py-22">
        <div className="container-corporate max-w-4xl space-y-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/industries" className="hover:text-foreground">Industries</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium">{industry.name}</span>
          </nav>

          <div className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-button)] border border-border bg-card text-brand-blue">
            <DynamicIcon name={industry.icon_name} className="h-6 w-6" />
          </div>

          <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.08]">
            {industry.name}
          </h1>

          <p className="text-base leading-relaxed text-foreground-secondary sm:text-lg">
            {industry.description}
          </p>

          <div className="pt-2">
            <Button asChild size="lg">
              <Link href={`/contact?industry=${industry.slug}`}>
                <span>Talk to Us About Your Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-20">
        <div className="container-corporate grid gap-8 lg:grid-cols-2">
          <div className="rounded-[var(--radius-feature)] border border-border bg-background-secondary p-8 space-y-5">
            <h2 className="text-xl font-semibold text-foreground">Common Challenges</h2>
            <ul className="space-y-3.5">
              {industry.challenges.map((challenge, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-foreground-secondary">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
                  <span>{challenge}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-feature)] border border-border bg-card p-8 space-y-5">
            <h2 className="text-xl font-semibold text-foreground">How Niforix Helps</h2>
            <ul className="space-y-3.5">
              {industry.solutions.map((solution, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-foreground-secondary">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <span>{solution}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-20">
          <div className="container-corporate space-y-8">
            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Example Projects
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/work/${project.slug}`}
                  className="group rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3 hover:border-brand-blue/40 transition-colors"
                >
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
    </div>
  );
}
