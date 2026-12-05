import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { getWebsiteSettings } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Why Us',
  description:
    'Discover why organisations partner with Niforix for practical software delivery, dependable IT systems, and clear technology guidance.',
};

const DIFFERENTIATORS = [
  {
    title: 'Clear communication, zero jargon',
    description:
      'We explain technical choices in plain business terms so leaders and teams always know what is being built, why it matters, and what comes next.',
  },
  {
    title: 'Built to last beyond launch',
    description:
      'We design systems that are straightforward to maintain, well-documented, and supported after go-live—not fragile prototypes.',
  },
  {
    title: 'Security and privacy from day one',
    description:
      'Data protection, access controls, and reliable backups are built into every project rather than bolted on as an afterthought.',
  },
  {
    title: 'One team from planning to support',
    description:
      'From early strategy and software development to cloud hosting and ongoing IT support, you work with an aligned team accountable for results.',
  },
];

export default async function WhyUsPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
                Why organisations choose{' '}
                <span className="text-brand-blue">{settings.site_name}.</span>
              </h1>
              <div className="border-l-[3px] border-brand-blue rounded-bl-[18px] pl-5 py-1">
                <p className="max-w-2xl text-base font-normal leading-[1.72] text-foreground-secondary sm:text-[17px]">
                  {settings.about_intro}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild size="lg">
                  <Link href="/contact">
                    <span>Talk to Our Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/services">Explore Our Services</Link>
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card shadow-[var(--shadow-sm)]">
                <Image
                  src="/images/about-engineering.png"
                  alt="Niforix technology delivery environment"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Sets Us Apart */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="Practical technology, delivered reliably."
            description="We focus on solving real business problems with dependable tools, transparent timelines, and steady ongoing support."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {DIFFERENTIATORS.map((item) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-card)] border border-border bg-card p-7 space-y-3"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue"
                    aria-hidden="true"
                  />
                  <h2 className="text-lg font-semibold text-ink-strong">{item.title}</h2>
                </div>
                <p className="pl-8 text-sm leading-relaxed text-foreground-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-b border-border bg-background-secondary py-20 lg:py-24">
        <div className="container-corporate grid gap-6 md:grid-cols-2">
          <div className="rounded-[var(--radius-feature)] border border-border bg-card p-8 sm:p-10 space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-blue">
              Our Mission
            </h2>
            <p className="text-base leading-relaxed text-foreground-secondary">
              {settings.about_mission}
            </p>
          </div>

          <div className="rounded-[var(--radius-feature)] border border-border bg-card p-8 sm:p-10 space-y-3">
            <h2 className="text-2xl font-semibold tracking-tight text-brand-blue">
              Our Vision
            </h2>
            <p className="text-base leading-relaxed text-foreground-secondary">
              {settings.about_vision}
            </p>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="How we deliver every project."
            description="A straightforward four-step process that keeps your team informed from discovery through long-term support."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {(settings.about_approach || []).map((item) => (
              <div
                key={item.step}
                className="rounded-[var(--radius-card)] border border-border bg-background-secondary p-6 space-y-3"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] bg-brand-blue-subtle font-mono text-xs font-semibold text-brand-blue">
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-ink-strong">{item.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-b border-border bg-background-secondary py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="The principles we work by."
            description="These standards guide how we plan, build, and support technology for every client."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(settings.about_values || []).map((val, index) => (
              <div
                key={val.title}
                className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-brand-blue">
                  0{index + 1}
                </span>
                <h3 className="text-base font-semibold text-ink-strong">{val.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-corporate">
          <div className="rounded-[var(--radius-card)] border border-brand-blue/15 bg-surface-tint p-10 sm:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-2xl font-bold tracking-tight text-ink-strong sm:text-3xl">
                Ready to discuss your next project?
              </h2>
              <p className="text-sm sm:text-base font-normal leading-[1.7] text-foreground-secondary">
                Tell us what your team is trying to achieve and we will walk you through practical
                options and clear next steps.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/contact">
                <span>Start Your Project With Us</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
