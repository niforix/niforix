import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  FileText,
  Inbox,
  Layers,
  Sparkles,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import {
  getEnquiries,
  getLatestHeroForAdmin,
  getPublishedArticles,
  getPublishedIndustries,
  getPublishedProjects,
  getPublishedServices,
} from '@/lib/cms/queries';
import {
  isCloudinaryConfigured,
  isResendConfigured,
  isSupabaseConfigured,
} from '@/lib/supabase/config';

export default async function AdminOverviewPage() {
  const [hero, services, industries, projects, articles, enquiries] = await Promise.all([
    getLatestHeroForAdmin(),
    getPublishedServices(true),
    getPublishedIndustries(true),
    getPublishedProjects(true),
    getPublishedArticles(true),
    getEnquiries(),
  ]);

  const cards = [
    { label: 'Services', count: services.length, href: '/admin/services', icon: Layers },
    { label: 'Industries', count: industries.length, href: '/admin/industries', icon: Building2 },
    { label: 'Projects', count: projects.length, href: '/admin/projects', icon: Briefcase },
    { label: 'Blog', count: articles.length, href: '/admin/blog', icon: FileText },
    {
      label: 'New Enquiries',
      count: enquiries.filter((e) => e.status === 'new').length,
      href: '/admin/enquiries',
      icon: Inbox,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          CMS Overview
        </h1>
        <p className="text-sm text-foreground-secondary">
          Central content management and operational overview for the Niforix platform.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(({ label, count, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group rounded-[var(--radius-card)] border border-border bg-card p-5 space-y-3 transition-colors hover:border-brand-blue/40"
          >
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-medium">{label}</span>
              <Icon className="h-4 w-4 text-brand-blue" />
            </div>
            <div className="text-2xl font-semibold text-foreground">{count}</div>
          </Link>
        ))}
      </div>

      {/* Hero Quick Card + Integration Status */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand-blue" />
              <h2 className="text-base font-semibold text-foreground">Active Homepage Hero</h2>
            </div>
            <Badge variant={hero.status === 'published' ? 'success' : 'warning'}>
              {hero.status}
            </Badge>
          </div>
          <p className="text-lg font-semibold text-foreground">{hero.headline}</p>
          <p className="text-sm text-foreground-secondary line-clamp-2">{hero.supporting_text}</p>
          <Link
            href="/admin/hero"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-blue hover:underline"
          >
            <span>Edit & Preview Hero</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="lg:col-span-5 rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-foreground">Integration Status</h2>
          <ul className="space-y-3 text-sm">
            {[
              { name: 'Supabase Database & Auth', active: isSupabaseConfigured() },
              { name: 'Cloudinary Media Service', active: isCloudinaryConfigured() },
              { name: 'Resend Transactional Email', active: isResendConfigured() },
            ].map((item) => (
              <li key={item.name} className="flex items-center justify-between">
                <span className="text-foreground-secondary">{item.name}</span>
                <Badge variant={item.active ? 'success' : 'warning'}>
                  {item.active ? 'Connected' : 'Pending Env'}
                </Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
