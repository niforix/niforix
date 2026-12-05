import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileText, Newspaper } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Media',
  description:
    'Explore Niforix Media: company news, events we attend, partnerships, and articles from our blog.',
};

export default function MediaHubPage() {
  return (
    <div className="bg-background">
      <section className="border-b border-border bg-background-secondary py-16 lg:py-24">
        <div className="container-corporate max-w-4xl space-y-5">
          <h1 className="text-3xl font-bold tracking-[-0.02em] text-ink-strong sm:text-5xl leading-[1.12]">
            News, Events &{' '}
            <span className="text-brand-blue">Our Blog.</span>
          </h1>
          <p className="max-w-2xl text-base font-normal leading-[1.7] text-foreground-secondary sm:text-[17px]">
            Catch up on the events we attend, the partnerships we build, and helpful stories from our team.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-24">
        <div className="container-corporate grid gap-6 md:grid-cols-2">
          <div className="flex flex-col justify-between rounded-[var(--radius-feature)] border border-border border-t-[4px] border-t-transparent bg-card p-8 sm:p-10 shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-t-brand-blue hover:shadow-[var(--shadow-md)] space-y-6">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                <Newspaper className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-ink-strong">News</h2>
              <p className="text-sm sm:text-base leading-[1.7] text-foreground-secondary">
                Company announcements, events we attend, partnerships, and key milestones.
              </p>
            </div>
            <div>
              <Button asChild>
                <Link href="/media/news">
                  <span>View News & Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-[var(--radius-feature)] border border-border border-t-[4px] border-t-transparent bg-card p-8 sm:p-10 shadow-[var(--shadow-sm)] transition-all duration-300 hover:border-t-brand-blue hover:shadow-[var(--shadow-md)] space-y-6">
            <div className="space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-brand-blue-subtle text-brand-blue">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-semibold text-ink-strong">Blog</h2>
              <p className="text-sm sm:text-base leading-[1.7] text-foreground-secondary">
                Clear, helpful articles on software, artificial intelligence, cloud technology, and keeping your data safe.
              </p>
            </div>
            <div>
              <Button asChild>
                <Link href="/blog">
                  <span>Read Our Blog</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
