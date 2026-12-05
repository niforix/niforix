import Link from 'next/link';
import { BrandLogo } from '@/components/ui/brand-logo';
import type { Service, WebsiteSettings } from '@/types/cms';

interface SiteFooterProps {
  settings: WebsiteSettings;
  services?: Service[];
}

/**
 * Clean 4-column Deep Off-Black Corporate Footer (#0E1116):
 * 1. Brand Logo + concise light-weight company summary
 * 2. Our Company
 * 3. Community
 * 4. Our Social Media (subtitle + circular white icon badges)
 * Bottom bar: Copyright on the left, legal policy links centered/right, zero clutter.
 */
export function SiteFooter({ settings }: SiteFooterProps) {
  const year = new Date().getFullYear();

  const socialItems = [
    {
      key: 'linkedin',
      label: 'LinkedIn (@niforix)',
      href: settings.social_links?.linkedin || 'https://linkedin.com/company/niforix',
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.06a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.44 13.02c0-3.47-1.85-5.08-4.32-5.08-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36c.04.95 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.69.13-.93.27-.69.89-1.4 1.93-1.4 1.36 0 1.9 1.04 1.9 2.56V20h3.38v-6.98h.36Z" />
        </svg>
      ),
    },
    {
      key: 'facebook',
      label: 'Facebook (@niforix)',
      href: settings.social_links?.facebook || 'https://facebook.com/niforix',
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.55c0-.93.26-1.56 1.59-1.56h1.7V3.13c-.3-.04-1.31-.13-2.49-.13-2.46 0-4.15 1.5-4.15 4.26v2.34H7.36v3.2h2.79V21h3.35Z" />
        </svg>
      ),
    },
    {
      key: 'instagram',
      label: 'Instagram (@niforix)',
      href: settings.social_links?.instagram || 'https://instagram.com/niforix',
      svg: (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      ),
    },
    {
      key: 'twitter',
      label: 'X / Twitter (@niforix)',
      href: settings.social_links?.twitter || 'https://x.com/niforix',
      svg: (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative z-10 bg-surface-footer text-white">
      <div className="container-corporate pt-16 pb-12 lg:pt-20 lg:pb-14">
        {/* Main 4-Column Section Grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Concise Bio */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <BrandLogo
                siteName={settings.site_name}
                logoUrl={settings.logo_dark_url || settings.logo_light_url}
                inverted
              />
            </Link>
            <p className="max-w-[300px] text-[15px] font-light leading-[1.75] text-[#D6D6D6]">
              {settings.footer_text}
            </p>
          </div>

          {/* Column 2: Our Company */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[19px] font-medium tracking-tight text-white">
              Our Company
            </h3>
            <ul className="space-y-3.5 text-[15px] font-light">
              {[
                { label: 'About', href: '/about' },
                { label: 'Products & Services', href: '/services' },
                { label: 'Industries', href: '/industries' },
                { label: 'Our Work', href: '/work' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#D6D6D6] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Community */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="text-[19px] font-medium tracking-tight text-white">
              Community
            </h3>
            <ul className="space-y-3.5 text-[15px] font-light">
              {[
                { label: 'News', href: '/media/news' },
                { label: 'Blog', href: '/blog' },
                { label: 'Contact Us', href: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-[#D6D6D6] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Our Social Media */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-[19px] font-medium tracking-tight text-white">
              Our Social Media
            </h3>
            <p className="max-w-[240px] text-[15px] font-light leading-[1.65] text-[#D6D6D6]">
              Connect with us on our social media handles
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {socialItems.map((social) => (
                <a
                  key={social.key}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0E1116] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-yellow"
                >
                  {social.svg}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Bottom Legal Row (No clutter, no language switch) */}
        <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-[12px] font-normal text-white">
          <p>
            Copyright {year} © {settings.site_name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-7 sm:pr-12">
            <Link href="/terms-of-service" className="hover:text-[#D6D6D6] transition-colors">
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#D6D6D6] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/cookies-policy" className="hover:text-[#D6D6D6] transition-colors">
              Cookies Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
