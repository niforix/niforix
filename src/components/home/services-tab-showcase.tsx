'use client';

import * as React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DynamicIcon } from '@/components/ui/icon-map';
import { cn } from '@/lib/utils';
import type { Service } from '@/types/cms';

function shortTabLabel(title: string): string {
  if (title.toLowerCase().includes('software')) return 'Software';
  if (title.toLowerCase().includes('infrastructure') || title.toLowerCase().includes('cloud'))
    return 'Cloud & Infra';
  if (title.toLowerCase().includes('artificial')) return 'Applied AI';
  if (title.toLowerCase().includes('cyber') || title.toLowerCase().includes('privacy'))
    return 'Governance & Privacy';
  if (title.toLowerCase().includes('consulting')) return 'IT Advisory';
  if (title.toLowerCase().includes('managed')) return 'Managed Ops';
  return title.split(' ')[0] || title;
}

export function ServicesTabShowcase({ services }: { services: Service[] }) {
  const items = services.slice(0, 6);
  const [activeIdx, setActiveIdx] = React.useState(0);

  if (items.length === 0) return null;
  const active = items[activeIdx] || items[0];

  return (
    <div className="rounded-[var(--radius-feature)] border border-border bg-card p-6 sm:p-8 lg:p-10 shadow-[var(--shadow-md)]">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Tabs + Mixed-Weight Lead Copy + Primary Brand Blue CTA */}
        <div className="lg:col-span-6 space-y-7">
          <div
            role="tablist"
            aria-label="Practice Capabilities"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b-[2px] border-brand-blue-subtle"
          >
            {items.map((srv, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={srv.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIdx(idx)}
                  className={cn(
                    '-mb-[2px] border-b-[2.5px] pb-3 text-[14px] font-semibold transition-colors cursor-pointer',
                    isSelected
                      ? 'border-brand-blue text-ink-strong'
                      : 'border-transparent text-foreground-secondary hover:text-ink-strong'
                  )}
                >
                  {shortTabLabel(srv.title)}
                </button>
              );
            })}
            <Link
              href="/services"
              className="-mb-[2px] border-b-[2.5px] border-transparent pb-3 text-[14px] font-semibold text-ink-strong hover:text-brand-blue transition-colors"
            >
              See More
            </Link>
          </div>

          {/* Tenece-inspired Regular (400) + Bold (700) Inline Differentiation */}
          <p className="text-[21px] sm:text-[24px] font-normal leading-[1.6] text-ink-lead">
            Dependable{' '}
            <strong className="font-bold text-ink-strong">{active.title}</strong>, curated and
            engineered to strengthen operational performance and institutional growth.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <Button asChild size="default">
              <Link href={active.cta_href || `/contact?service=${active.slug}`}>
                Start a Project
              </Link>
            </Button>
            <Link
              href={`/services/${active.slug}`}
              className="group inline-flex items-center gap-1 text-[14.5px] font-semibold text-ink-strong hover:text-brand-blue transition-colors"
            >
              <ChevronRight className="h-4 w-4 text-brand-blue transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} />
              <span>Explore Practice</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Soft Brand-Tinted Preview Surface */}
        <div className="lg:col-span-6">
          <div className="rounded-[var(--radius-card)] bg-surface-tint p-7 sm:p-9 space-y-5 border border-brand-blue/10">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] bg-card text-brand-blue shadow-[var(--shadow-xs)]">
                <DynamicIcon name={active.icon_name} className="h-6 w-6" />
              </div>
              <h3 className="text-[20px] font-semibold tracking-tight text-ink-strong">
                {active.title}
              </h3>
            </div>

            <p className="text-[15px] font-normal leading-[1.7] text-foreground-secondary">
              {active.hero_description}
            </p>

            {active.capabilities && active.capabilities.length > 0 && (
              <p className="text-[13.5px] font-normal leading-[1.75] text-foreground-secondary border-t border-brand-blue/12 pt-4">
                <strong className="font-semibold text-foreground">Core Scope: </strong>
                {active.capabilities.join(' · ')}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
