import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Briefcase, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { getWebsiteSettings } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Careers',
  description:
    'Build meaningful technology with Niforix. Learn about our culture and how to apply for future roles.',
};

const WORK_CULTURE = [
  {
    title: 'Thoughtful engineering',
    description:
      'We value clean work, clear documentation, and realistic schedules over rushed shortcuts.',
  },
  {
    title: 'Direct ownership',
    description:
      'Team members work closely with real projects and see the impact of their decisions first-hand.',
  },
  {
    title: 'Continuous learning',
    description:
      'Technology moves quickly, and we support our people in growing their skills across software, cloud, AI, and security.',
  },
  {
    title: 'Respect and accountability',
    description:
      'We collaborate openly, give honest feedback, and back each other up to deliver for our clients.',
  },
];

export default async function CareersPage() {
  const settings = await getWebsiteSettings();
  const contactEmail = settings.contact_email || 'hello@niforix.com';

  return (
    <div className="bg-background">
      {/* Page Header */}
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate">
          <div className="max-w-3xl space-y-5">
            <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
              Build your career at{' '}
              <span className="text-brand-blue">{settings.site_name}.</span>
            </h1>
            <div className="border-l-[3px] border-brand-blue rounded-bl-[18px] pl-5 py-1">
              <p className="text-base font-normal leading-[1.72] text-foreground-secondary sm:text-[17px]">
                We look for curious, dependable people who care about building useful software,
                supporting reliable systems, and helping clients succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Life & Culture */}
      <section className="border-b border-border py-20 lg:py-24">
        <div className="container-corporate space-y-12">
          <SectionHeading
            title="What it is like to work with us."
            description="A calm, focused workplace built around quality work and mutual respect."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WORK_CULTURE.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-3"
              >
                <span className="font-mono text-xs font-semibold text-brand-blue">
                  0{idx + 1}
                </span>
                <h2 className="text-base font-semibold text-ink-strong">{item.title}</h2>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles (Honest status — no fabricated listings) */}
      <section className="border-b border-border bg-background-secondary py-20 lg:py-24">
        <div className="container-corporate space-y-10">
          <SectionHeading
            title="Current openings."
            description="We post roles here whenever new positions open across engineering, advisory, and operations."
          />

          <div className="rounded-[var(--radius-feature)] border border-border bg-card p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-button)] bg-brand-blue-subtle text-brand-blue">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h3 className="text-lg font-semibold text-ink-strong">
                  No open positions listed right now
                </h3>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  We do not have any public vacancies open at the moment, but we are always glad to
                  hear from talented software engineers, cloud specialists, data privacy advisors,
                  and IT support professionals. Send us your CV and a short note about what you do
                  best.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button asChild size="lg">
                <a href={`mailto:${contactEmail}?subject=Career%20Application%20-%20Niforix`}>
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send Your CV</span>
                </a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <Link href="/contact">
                  <span>Contact Us</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
