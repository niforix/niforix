import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DynamicIcon } from '@/components/ui/icon-map';
import { getPublishedIndustries } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Discover how Niforix delivers sector-aware software, cloud, AI and cybersecurity solutions across financial services, education, healthcare, public sector and more.',
};

export default async function IndustriesPage() {
  const industries = await getPublishedIndustries();

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
            Technology tailored to{' '}
            <span className="text-brand-blue">how your industry works.</span>
          </h1>
          <p className="max-w-2xl text-base font-normal leading-[1.7] text-foreground-secondary sm:text-[17px]">
            Every sector has its own{' '}
            <strong className="font-semibold text-ink-strong">
              workflows, regulations, and customer expectations
            </strong>
            . We build and support systems that fit your daily operations.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-corporate grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => (
            <Link
              key={industry.id}
              href={`/industries/${industry.slug}`}
              className="group flex flex-col justify-between rounded-[var(--radius-feature)] border border-border bg-card p-7 transition-all duration-200 hover:border-brand-blue/40 hover:shadow-[var(--shadow-sm)]"
            >
              <div className="space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-button)] bg-background-secondary text-brand-blue">
                  <DynamicIcon name={industry.icon_name} className="h-5 w-5" />
                </div>
                <h2 className="text-xl font-semibold text-foreground group-hover:text-brand-blue transition-colors">
                  {industry.name}
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {industry.short_description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-brand-blue">
                <span>View sector solutions</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
