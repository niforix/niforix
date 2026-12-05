import type { Metadata } from 'next';
import { getWebsiteSettings } from '@/lib/cms/queries';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Niforix collects, processes, and protects personal and enquiry information.',
};

export default async function PrivacyPolicyPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className="bg-background py-16 lg:py-24">
      <div className="container-corporate max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-border pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-ink-strong sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            {settings.site_name} — Standard corporate privacy framework. Review with legal counsel prior to production launch.
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base leading-relaxed text-foreground-secondary">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">1. Information We Collect</h2>
            <p>
              When you submit a project enquiry or contact request through our website, we collect the details you voluntarily provide, including your name, work email address, phone number, organisation, and project description.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">2. How We Use Information</h2>
            <p>
              We use submitted information strictly to respond to your enquiry, evaluate potential technology engagements, improve our services, and maintain communication with prospective and active clients.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">3. Data Protection & Retention</h2>
            <p>
              We apply technical and organisational safeguards to protect stored records against unauthorised access, alteration, or disclosure. Enquiry data is retained only as long as necessary to fulfil its business purpose or satisfy legal obligations.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-foreground">4. Contact</h2>
            <p>
              For privacy questions or data deletion requests, contact us at{' '}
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
