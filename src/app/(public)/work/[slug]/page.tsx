import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getProjectBySlug } from '@/lib/cms/queries';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.seo_title || project.title,
    description: project.seo_description || project.short_description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-14 lg:py-20">
        <div className="container-corporate space-y-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/work" className="hover:text-foreground">Our Work</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-foreground font-medium truncate max-w-[260px]">{project.title}</span>
          </nav>

          <div className="max-w-3xl space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {project.industry && <Badge variant="default">{project.industry.name}</Badge>}
              {project.client_authorized && project.client_name && (
                <Badge variant="neutral">Client: {project.client_name}</Badge>
              )}
            </div>
            <h1 className="text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl leading-[1.08]">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-foreground-secondary sm:text-lg">
              {project.description}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button asChild variant="secondary">
                <Link href="/work">
                  <ArrowLeft className="h-4 w-4" />
                  <span>Back to Work</span>
                </Link>
              </Button>
              {project.project_url && (
                <Button asChild>
                  <a href={project.project_url} target="_blank" rel="noopener noreferrer">
                    <span>Visit Live Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {project.cover_image_url && (
            <div className="relative aspect-[21/9] w-full overflow-hidden rounded-[var(--radius-section)] border border-border bg-card shadow-[var(--shadow-sm)]">
              <Image
                src={project.cover_image_url}
                alt={project.cover_image_alt || project.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </section>

      <section className="py-20">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-12">
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">The Challenge</h2>
              <p className="text-base leading-relaxed text-foreground-secondary">{project.challenge}</p>
            </div>

            <div className="space-y-3">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">Our Solution</h2>
              <p className="text-base leading-relaxed text-foreground-secondary">{project.solution}</p>
            </div>

            {project.images && project.images.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-2xl font-semibold tracking-tight text-foreground">Gallery</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {project.images.map((img) => (
                    <figure key={img.id} className="space-y-2">
                      <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-border">
                        <Image
                          src={img.image_url}
                          alt={img.alt_text || project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 40vw"
                          className="object-cover"
                        />
                      </div>
                      {img.caption && (
                        <figcaption className="text-xs text-muted-foreground">{img.caption}</figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[var(--radius-card)] border border-border bg-background-secondary p-6 space-y-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Key Deliverables
              </h3>
              <ul className="space-y-2.5">
                {project.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground-secondary">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <Badge key={idx} variant="neutral">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
              <h3 className="text-base font-semibold text-foreground">
                Planning something similar?
              </h3>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                Talk to our team about what you want to build, how it can work for your business, and what a realistic timeline looks like.
              </p>
              <Button asChild className="w-full">
                <Link href="/contact">Start a Conversation</Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
