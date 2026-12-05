import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { DynamicIcon } from '@/components/ui/icon-map';
import {
  getPublishedServices,
  getTeamMembers,
  getWebsiteSettings,
} from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Niforix—who we are, how we work, and how we build dependable software, cloud, and AI solutions for growing organisations.',
};

export default async function AboutPage() {
  const [settings, services, team] = await Promise.all([
    getWebsiteSettings(),
    getPublishedServices(),
    getTeamMembers(),
  ]);

  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
                Reliable technology built for{' '}
                <span className="text-brand-blue">real business challenges.</span>
              </h1>
              <div className="border-l-[3px] border-brand-blue rounded-bl-[18px] pl-5 py-1">
                <p className="max-w-2xl text-base font-normal leading-[1.72] text-foreground-secondary sm:text-[17px]">
                  {settings.about_intro}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-feature)] border border-border bg-card shadow-[var(--shadow-sm)]">
                <Image
                  src="/images/about-engineering.png"
                  alt="Modern Niforix engineering environment"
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

      {/* Mission & Vision */}
      <section className="border-b border-border py-20 lg:py-24">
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

      {/* Core Values */}
      <section className="border-b border-border bg-background-secondary py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="The principles we work by."
            description="Every system we build and support is grounded in clear communication, strong security, and taking responsibility for results."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(settings.about_values || []).map((val, index) => (
              <div
                key={index}
                className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-brand-blue">
                  0{index + 1}
                </span>
                <h3 className="text-base font-semibold text-foreground">{val.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="A clear process from first idea to ongoing support."
            description="We plan carefully, build in steady steps, and stay with you after launch so your technology keeps running smoothly."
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
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Summary */}
      <section className="border-b border-border bg-background-secondary py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="What we build and support."
            ctaLabel="Explore All Services"
            ctaHref="/services"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Link
                key={service.id}
                href={`/services/${service.slug}`}
                className="group flex items-start gap-4 rounded-[var(--radius-card)] border border-border bg-card p-6 transition-colors hover:border-brand-blue/40"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-control)] bg-background-secondary text-brand-blue">
                  <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-brand-blue transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-foreground-secondary">
                    {service.short_description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Team (CMS-managed; only renders verified records) */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="The people behind your technology."
            description="Meet the developers, cloud specialists, and advisors who plan, build, and support our clients' systems."
          />

          {team.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4"
                >
                  <div className="flex items-center gap-4">
                    {member.photo_url ? (
                      <div className="relative h-14 w-14 overflow-hidden rounded-[var(--radius-button)] border border-border">
                        <Image
                          src={member.photo_url}
                          alt={member.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-14 w-14 items-center justify-center rounded-[var(--radius-button)] bg-brand-blue-subtle text-base font-semibold text-brand-blue">
                        {member.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                    )}
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{member.name}</h3>
                      <p className="text-xs text-foreground-secondary">{member.role}</p>
                    </div>
                  </div>
                  {member.bio && (
                    <p className="text-sm leading-relaxed text-foreground-secondary">{member.bio}</p>
                  )}
                  {member.linkedin_url && (
                    <a
                      href={member.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-blue hover:underline"
                    >
                      LinkedIn Profile <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--radius-card)] border border-border bg-background-secondary p-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-brand-blue shrink-0" />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    Leadership profiles are published via the Admin Dashboard.
                  </p>
                  <p className="text-xs text-foreground-secondary">
                    To maintain corporate accuracy, no fabricated biographies or placeholder executives are displayed. Add verified team members in /admin/team.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-corporate">
          <div className="rounded-[var(--radius-card)] border border-brand-blue/12 bg-surface-tint p-10 sm:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-2xl font-bold tracking-tight text-ink-strong sm:text-3xl">
                Looking for a dependable technology partner?
              </h2>
              <p className="text-sm sm:text-base font-normal leading-[1.7] text-foreground-secondary">
                Tell us what you want to build or improve, and our{' '}
                <strong className="font-semibold text-ink-strong">
                  product and technology team
                </strong>{' '}
                will help you map out the best way forward.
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
