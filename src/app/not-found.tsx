import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center bg-background px-6 py-24 text-center">
      <div className="max-w-md space-y-5">
        <div className="inline-flex items-center rounded-[var(--radius-control)] border border-border bg-background-secondary px-3 py-1 font-mono text-xs font-semibold text-brand-blue">
          <span>404 — Page Not Found</span>
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t locate that page.
        </h1>
        <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
          The page you are looking for may have moved, been unpublished, or no longer exists.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button asChild>
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              <span>Return Home</span>
            </Link>
          </Button>
          <Button asChild variant="secondary">
            <Link href="/contact">Contact Our Team</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
