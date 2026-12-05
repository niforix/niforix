import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { getTeamMembers, getWebsiteSettings } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Our Team',
  description:
    'Meet the engineers, advisors, and delivery leads behind Niforix.',
};

export default async function OurTeamPage() {
  const [settings, team] = await Promise.all([
    getWebsiteSettings(),
    getTeamMembers(),
  ]);

  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
              The people behind{' '}
              <span className="text-brand-blue">{settings.site_name}.</span>
            </h1>
            <div className="border-l-[3px] border-brand-blue rounded-bl-[18px] pl-5 py-1">
              <p className="text-base font-normal leading-[1.72] text-foreground-secondary sm:text-[17px]">
                Our team brings together software developers, systems engineers, data privacy
                specialists, and technology advisors dedicated to delivering dependable work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Directory */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="Leadership and delivery specialists."
            description="Every profile shown here is published directly by our team to keep information accurate and up to date."
          />

          {team.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <article
                  key={member.id}
                  className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4 transition-colors hover:border-brand-blue/35"
                >
                  <div className="flex items-center gap-4">
                    {member.photo_url ? (
                      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[var(--radius-button)] border border-border">
                        <Image
                          src={member.photo_url}
                          alt={member.name}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-brand-blue-subtle text-base font-semibold text-brand-blue">
                        {member.name
                          .split(' ')
                          .map((n) => n[0])
                          .slice(0, 2)
                          .join('')}
                      </div>
                    )}
                    <div className="min-w-0">
                      <h2 className="truncate text-base font-semibold text-ink-strong">
                        {member.name}
                      </h2>
                      <p className="text-sm text-foreground-secondary">{member.role}</p>
                    </div>
                  </div>

                  {member.bio && (
                    <p className="text-sm leading-relaxed text-foreground-secondary">
                      {member.bio}
                    </p>
                  )}

                  {member.linkedin_url && (
                    <a
                      href={member.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
                    >
                      <span>LinkedIn Profile</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-[var(--radius-feature)] border border-border bg-background-secondary p-10 sm:p-12 text-center max-w-2xl mx-auto space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[var(--radius-button)] bg-brand-blue-subtle text-brand-blue">
                <Users className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-xl font-semibold text-ink-strong">
                Team profiles are being updated
              </h2>
              <p className="text-sm leading-relaxed text-foreground-secondary">
                We only publish verified leadership and team biographies. Check back soon or reach
                out directly to speak with the right person for your project.
              </p>
              <div className="pt-2">
                <Button asChild>
                  <Link href="/contact">
                    <span>Contact Our Team</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Careers Callout */}
      <section className="py-20">
        <div className="container-corporate">
          <div className="rounded-[var(--radius-card)] border border-brand-blue/15 bg-surface-tint p-10 sm:p-14 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-xl space-y-2.5">
              <h2 className="text-2xl font-bold tracking-tight text-ink-strong sm:text-3xl">
                Interested in working with us?
              </h2>
              <p className="text-sm sm:text-base font-normal leading-[1.7] text-foreground-secondary">
                Explore what it is like to work at {settings.site_name} and see how you can join
                our team.
              </p>
            </div>
            <Button asChild size="lg" className="shrink-0">
              <Link href="/about/careers">
                <span>View Careers</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
