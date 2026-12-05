import type { Metadata } from 'next';
import { getWebsiteSettings } from '@/lib/cms/queries';

export const metadata: Metadata = {
  title: 'Cookies Policy',
  description: 'How Niforix uses essential and preference cookies across our website.',
};

export default async function CookiesPolicyPage() {
  const settings = await getWebsiteSettings();

  return (
    <div className="bg-background py-16 lg:py-24">
      <div className="container-corporate max-w-3xl space-y-8">
        <div className="space-y-3 border-b border-border pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-ink-strong sm:text-4xl">
            Cookies Policy
          </h1>
          <p className="text-sm text-muted-foreground">
            {settings.site_name} — Cookie and local storage usage notice.
          </p>
        </div>

        <div className="space-y-6 text-sm sm:text-base font-normal leading-[1.75] text-foreground-secondary">
          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink-strong">1. What Are Cookies?</h2>
            <p>
              Cookies and local storage entries are small text records stored by your browser to remember essential session state and interface preferences when you visit a website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink-strong">2. How We Use Cookies</h2>
            <p>
              {settings.site_name} uses strictly necessary cookies for secure administrative authentication sessions and local storage preferences to remember your selected colour theme (Light, Dark, or System).
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink-strong">3. Managing Your Preferences</h2>
            <p>
              You can clear or block cookies at any time through your browser settings. Disabling essential session cookies does not affect browsing public pages on this website.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-lg font-semibold text-ink-strong">4. Contact</h2>
            <p>
              Questions about this Cookies Policy may be sent to{' '}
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
