'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  Building2,
  Compass,
  ExternalLink,
  FileText,
  Globe,
  Handshake,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  Menu,
  MessageSquareQuote,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { BrandLogo } from '@/components/ui/brand-logo';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Button } from '@/components/ui/button';
import { signOutAdmin } from '@/lib/cms/actions';
import { cn } from '@/lib/utils';
import type { AdminSession } from '@/lib/auth/admin';

const ADMIN_NAV = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Hero Management', href: '/admin/hero', icon: Sparkles },
  { label: 'Homepage Sections', href: '/admin/homepage', icon: LayoutTemplate },
  { label: 'Services', href: '/admin/services', icon: Layers },
  { label: 'Industries', href: '/admin/industries', icon: Building2 },
  { label: 'Projects', href: '/admin/projects', icon: Briefcase },
  { label: 'Blog', href: '/admin/blog', icon: FileText },
  { label: 'Team', href: '/admin/team', icon: Users },
  { label: 'Partners', href: '/admin/partners', icon: Handshake },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageSquareQuote },
  { label: 'Enquiries', href: '/admin/enquiries', icon: Inbox },
  { label: 'Navigation', href: '/admin/navigation', icon: Compass },
  { label: 'Website Settings', href: '/admin/settings', icon: Settings },
  { label: 'SEO Management', href: '/admin/seo', icon: Search },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  const isActive = (href: string) =>
    href === '/admin' ? pathname === '/admin' : pathname?.startsWith(href);

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between">
      <div className="space-y-6">
        <div className="flex items-center justify-between px-4 pt-5">
          <Link href="/admin" className="inline-flex items-center gap-2">
            <BrandLogo siteName="Niforix" />
            <span className="rounded-[6px] bg-brand-blue-subtle px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand-blue">
              CMS
            </span>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden rounded-[var(--radius-control)] p-1.5 text-muted-foreground hover:bg-secondary"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <nav aria-label="Admin Navigation" className="space-y-0.5 px-3 pb-4">
          {ADMIN_NAV.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium transition-colors',
                isActive(href)
                  ? 'bg-brand-blue-subtle text-brand-blue'
                  : 'text-foreground-secondary hover:bg-secondary hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-border p-4 space-y-3">
        <div className="space-y-0.5">
          <p className="truncate text-xs font-semibold text-foreground">{session.fullName}</p>
          <p className="truncate text-[11px] text-muted-foreground">{session.email}</p>
        </div>
        <form action={signOutAdmin}>
          <Button type="submit" variant="outline" size="sm" className="w-full justify-start">
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </Button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background-secondary flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border bg-card sticky top-0 h-screen overflow-y-auto">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-64 max-w-[85vw] bg-card border-r border-border h-full overflow-y-auto">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-border bg-card/90 backdrop-blur-md px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-border bg-background text-foreground"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Globe className="h-3.5 w-3.5 text-brand-blue" />
              <span className="font-medium text-foreground">Niforix Administration</span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button asChild variant="outline" size="sm">
              <Link href="/" target="_blank">
                <span>View Site</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <ThemeToggle />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
