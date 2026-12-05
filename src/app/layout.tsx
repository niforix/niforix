import type { Metadata } from 'next';
import { Poppins, Geist_Mono } from 'next/font/google';
import { Toaster } from 'sonner';
import { ThemeProvider } from '@/components/providers/theme-provider';
import { SmoothScrollProvider } from '@/components/providers/smooth-scroll-provider';
import { FloatingScrollbar } from '@/components/ui/floating-scrollbar';
import { getWebsiteSettings } from '@/lib/cms/queries';
import { getSiteUrl } from '@/lib/utils';
import './globals.css';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getWebsiteSettings();
  const siteUrl = getSiteUrl();

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: settings.default_seo_title,
      template: `%s | ${settings.site_name}`,
    },
    description: settings.default_seo_description,
    openGraph: {
      type: 'website',
      siteName: settings.site_name,
      title: settings.default_seo_title,
      description: settings.default_seo_description,
      url: siteUrl,
      images: settings.default_og_image_url
        ? [{ url: settings.default_og_image_url, width: 1200, height: 630, alt: settings.site_name }]
        : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: settings.default_seo_title,
      description: settings.default_seo_description,
    },
    alternates: {
      canonical: siteUrl,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getWebsiteSettings();
  const siteUrl = getSiteUrl();

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: settings.site_name,
    url: siteUrl,
    description: settings.default_seo_description,
    email: settings.contact_email,
    sameAs: Object.values(settings.social_links || {}).filter(Boolean),
  };

  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-background text-foreground antialiased selection:bg-brand-blue/15 selection:text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ThemeProvider>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
          <FloatingScrollbar />
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
