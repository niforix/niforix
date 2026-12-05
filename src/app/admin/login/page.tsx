import * as React from 'react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminLoginForm } from '@/components/admin/login-form';
import { getAdminSession } from '@/lib/auth/admin';
import { isSupabaseConfigured } from '@/lib/supabase/config';

export const metadata: Metadata = {
  title: 'Admin Sign In',
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const supabaseConfigured = isSupabaseConfigured();

  if (supabaseConfigured) {
    const session = await getAdminSession();
    if (session) {
      redirect('/admin');
    }
  }

  return (
    <React.Suspense fallback={<div className="min-h-screen bg-background" />}>
      <AdminLoginForm supabaseConfigured={supabaseConfigured} />
    </React.Suspense>
  );
}
