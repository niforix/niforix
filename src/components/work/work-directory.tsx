'use client';

import * as React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/states';
import { cn } from '@/lib/utils';
import type { Industry, Project, Service } from '@/types/cms';

interface WorkDirectoryProps {
  projects: Project[];
  industries: Industry[];
  services: Service[];
}

export function WorkDirectory({ projects, industries, services }: WorkDirectoryProps) {
  const [selectedIndustry, setSelectedIndustry] = React.useState<string>('all');
  const [selectedService, setSelectedService] = React.useState<string>('all');

  const filtered = React.useMemo(() => {
    return projects.filter((project) => {
      const matchIndustry =
        selectedIndustry === 'all' ||
        project.industry_id === selectedIndustry ||
        project.industry?.slug === selectedIndustry;

      const matchService =
        selectedService === 'all' ||
        project.service_ids?.includes(selectedService) ||
        project.services?.some((s) => s.id === selectedService || s.slug === selectedService);

      return matchIndustry && matchService;
    });
  }, [projects, selectedIndustry, selectedService]);

  return (
    <div className="space-y-10">
      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-[var(--radius-card)] border border-border bg-background-secondary p-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mr-1">
            Industry:
          </span>
          <button
            type="button"
            onClick={() => setSelectedIndustry('all')}
            className={cn(
              'rounded-[var(--radius-control)] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
              selectedIndustry === 'all'
                ? 'bg-primary text-primary-foreground'
                : 'bg-background border border-border text-foreground-secondary hover:text-foreground'
            )}
          >
            All
          </button>
          {industries.map((ind) => (
            <button
              key={ind.id}
              type="button"
              onClick={() => setSelectedIndustry(ind.id)}
              className={cn(
                'rounded-[var(--radius-control)] px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer',
                selectedIndustry === ind.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-background border border-border text-foreground-secondary hover:text-foreground'
              )}
            >
              {ind.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <label htmlFor="service-filter" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Service:
          </label>
          <select
            id="service-filter"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="h-9 rounded-[var(--radius-control)] border border-border bg-background px-3 text-xs font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="all">All Services</option>
            {services.map((srv) => (
              <option key={srv.id} value={srv.id}>
                {srv.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <EmptyState
          title="No projects match those filters"
          description="Try choosing another industry or service above to see available projects."
        />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              className="group flex flex-col overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card transition-all duration-200 hover:border-brand-blue/40 hover:shadow-[var(--shadow-md)]"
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
              <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    {project.industry && <Badge variant="default">{project.industry.name}</Badge>}
                    {project.is_featured && <Badge variant="accent">Featured</Badge>}
                  </div>
                  <h2 className="text-lg font-semibold leading-snug text-foreground group-hover:text-brand-blue transition-colors">
                    {project.title}
                  </h2>
                  <p className="line-clamp-3 text-sm leading-relaxed text-foreground-secondary">
                    {project.short_description}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4 text-xs font-semibold text-brand-blue">
                  <span>See project details</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
