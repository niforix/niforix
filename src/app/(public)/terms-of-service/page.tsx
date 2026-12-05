import type { Metadata } from 'next';
import { getWebsiteSettings } from '@/lib/cms/queries';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms governing use of the Niforix corporate website and digital resources.',
};

export default async function TermsOfServicePage() {
  const settings = await getWebsiteSettings();

  return (
    <div className="bg-background py-16 lg:py-24">
      <div className="container-corporate max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-border pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-ink-strong sm:text-4xl">
            Terms of Service
          </h1>
          <p className="text-sm text-muted-foreground">
            {settings.site_name} — Standard corporate terms template. Review with legal counsel prior to production launch.
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-foreground-secondary">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing or using this website, you agree to comply with these Terms of Service and all applicable laws and regulations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">2. Intellectual Property</h2>
            <p>
              All content, architecture documentation, branding, and published blog articles on this site are the property of {settings.site_name} unless explicitly stated otherwise and may not be reproduced without written consent.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">3. Engagement Agreements</h2>
            <p>
              Information published on this website is provided for general informational purposes. Commercial technology engagements are governed exclusively by separate written master services agreements and statements of work.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">4. Contact</h2>
            <p>
              Questions regarding these terms may be directed to{' '}
              <a href={`mailto:${settings.contact_email}`} className="text-brand-blue hover:underline">
                {settings.contact_email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
