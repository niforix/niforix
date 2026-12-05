import type { Metadata } from 'next';
import { Mail, MapPin, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { ContactForm } from '@/components/contact/contact-form';
import { getPublishedServices, getWebsiteSettings } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Start a project or ask a question with the Niforix team—websites, business apps, cloud hosting, AI tools, or data privacy help.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const [{ service: serviceSlug }, settings, services] = await Promise.all([
    searchParams,
    getWebsiteSettings(),
    getPublishedServices(),
  ]);

  const matchedService = services.find((s) => s.slug === serviceSlug)?.title;

  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
            Let&apos;s talk about{' '}
            <span className="text-brand-blue">what you want to build.</span>
          </h1>
          <p className="max-w-2xl text-base font-normal leading-[1.7] text-foreground-secondary sm:text-[17px]">
            Whether you need a{' '}
            <strong className="font-semibold text-ink-strong">
              new website or app, safer cloud hosting, helpful AI tools, or advice on protecting your customer data
            </strong>
            , tell us what you have in mind and our team will guide you from there.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="container-corporate grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm services={services} defaultService={matchedService} />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="rounded-[var(--radius-feature)] border border-border bg-background-secondary p-7 space-y-6">
              <h2 className="text-lg font-semibold text-foreground">Direct Contact</h2>
              <ul className="space-y-4 text-sm text-foreground-secondary">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">Business Email</p>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="font-medium text-foreground hover:text-brand-blue"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                </li>
                {settings.contact_phone && (
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Phone</p>
                      <p className="font-medium text-foreground">{settings.contact_phone}</p>
                    </div>
                  </li>
                )}
                {settings.office_address && (
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Office</p>
                      <p className="text-foreground">{settings.office_address}</p>
                    </div>
                  </li>
                )}
                {settings.business_hours && (
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" />
                    <div>
                      <p className="text-xs font-medium text-muted-foreground">Business Hours</p>
                      <p className="text-foreground">{settings.business_hours}</p>
                    </div>
                  </li>
                )}
              </ul>

              <div className="border-t border-border pt-5 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Connect
                </p>
                <div className="flex flex-wrap gap-2">
                  {settings.social_links?.linkedin && (
                    <a
                      href={settings.social_links.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand-blue/40"
                    >
                      LinkedIn <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {settings.social_links?.facebook && (
                    <a
                      href={settings.social_links.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand-blue/40"
                    >
                      Facebook <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {settings.social_links?.instagram && (
                    <a
                      href={settings.social_links.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand-blue/40"
                    >
                      Instagram <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                  {settings.social_links?.twitter && (
                    <a
                      href={settings.social_links.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:border-brand-blue/40"
                    >
                      X / Twitter <ArrowUpRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
