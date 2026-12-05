import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DynamicIcon } from '@/components/ui/icon-map';
import { getPublishedServices } from '@/lib/cms/queries';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Niforix core technology services: artificial intelligence, software engineering, internet governance & data privacy, IT consulting, managed services and cloud infrastructure.',
};

export default async function ServicesPage() {
  const services = [...(await getPublishedServices())].sort(
    (a, b) => a.display_order - b.display_order
  );

  return (
    <div className="bg-background">
      {/* Header — Clean Brand Blue Corporate Banner with Ultra-Subtle Texture */}
      <section className="relative overflow-hidden border-b border-border bg-[#12164F] text-white py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div className="relative z-10 container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-white sm:text-5xl leading-[1.12]">
            Practical technology services built for{' '}
            <span className="font-medium italic text-[#EEF1FA]">everyday reliability.</span>
          </h1>
          <p className="max-w-2xl text-base font-light leading-[1.72] text-white/90 sm:text-[17px]">
            Whether you need custom software, helpful AI tools, safer data practices, reliable cloud hosting, or ongoing IT support, we build technology that makes your business easier to run.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-24">
        <div className="container-corporate space-y-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="grid gap-8 rounded-[var(--radius-feature)] border border-border border-t-[4px] border-t-transparent bg-card p-8 sm:p-10 lg:grid-cols-12 lg:items-start shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-t-brand-blue hover:shadow-[var(--shadow-md)]"
            >
              <div className="lg:col-span-5 space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                  <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-ink-strong">
                  {service.title}
                </h2>
                <p className="text-sm font-normal leading-[1.7] text-foreground-secondary sm:text-[15.5px]">
                  {service.hero_description}
                </p>
                <div className="pt-2">
                  <Button asChild>
                    <Link href={`/services/${service.slug}`}>
                      <span>Explore Service</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 border-t border-border pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                  What We Deliver
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {service.capabilities.map((cap, cIdx) => (
                    <li
                      key={cIdx}
                      className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-blue" aria-hidden="true" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
