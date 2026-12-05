'use client';

import * as React from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import { toast } from 'sonner';
import { signInAdmin } from '@/lib/cms/actions';
import { BrandLogo } from '@/components/ui/brand-logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ThemeToggle } from '@/components/ui/theme-toggle';

export function AdminLoginForm({ supabaseConfigured }: { supabaseConfigured: boolean }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get('next') || '/admin';

  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [errorMsg, setErrorMsg] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabaseConfigured) {
      setErrorMsg('Supabase environment variables are not configured yet.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const result = await signInAdmin({
        email: email.trim(),
        password,
      });

      if (!result.success) {
        setErrorMsg(result.error || 'Unable to sign in. Please check your email and password.');
        return;
      }

      toast.success('Signed in successfully.');
      const safeNext = nextPath.startsWith('/admin') ? nextPath : '/admin';
      router.push(safeNext);
      router.refresh();
    } catch {
      setErrorMsg('Unable to sign in. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-background-secondary px-4 py-8">
      <div className="container-corporate flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-medium text-foreground-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Website</span>
        </Link>
        <ThemeToggle />
      </div>

      <div className="mx-auto w-full max-w-md space-y-6 py-12">
        <div className="flex flex-col items-center text-center space-y-3">
          <BrandLogo siteName="Niforix" />
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight text-foreground">
              CMS & Admin Portal
            </h1>
            <p className="text-sm text-foreground-secondary">
              Sign in with an authorised administrator account.
            </p>
          </div>
        </div>

        {!supabaseConfigured && (
          <div className="rounded-[var(--radius-card)] border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-foreground space-y-1.5">
            <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-300">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>Supabase Configuration Required</span>
            </div>
            <p className="text-foreground-secondary">
              Add <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{' '}
              <code className="font-mono">.env.local</code>, run the SQL migrations in{' '}
              <code className="font-mono">supabase/migrations/</code>, and assign an admin role in{' '}
              <code className="font-mono">public.user_roles</code>.
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-[var(--radius-feature)] border border-border bg-card p-7 sm:p-8 shadow-[var(--shadow-sm)] space-y-5"
        >
          {errorMsg && (
            <div
              role="alert"
              className="rounded-[var(--radius-control)] border border-destructive/25 bg-destructive/10 px-3.5 py-2.5 text-xs text-destructive"
            >
              {errorMsg}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="admin-email">Email Address</Label>
            <Input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              placeholder="admin@niforix.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <Input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              placeholder="••••••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" className="w-full" loading={loading} disabled={!supabaseConfigured}>
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>Sign In</span>
          </Button>
        </form>
      </div>

      <p className="text-center text-xs text-muted-foreground">
        Protected by Supabase Auth & PostgreSQL Row Level Security.
      </p>
    </div>
  );
}
