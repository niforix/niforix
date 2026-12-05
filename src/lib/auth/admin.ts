import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import type { UserRole } from '@/types/cms';

export interface AdminSession {
  userId: string;
  email: string;
  fullName: string;
  roles: UserRole[];
}

const ALLOWED_CMS_ROLES: UserRole[] = ['super_admin', 'admin', 'editor'];

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) {
    return null;
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return null;

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const [{ data: rolesData }, { data: profileData }] = await Promise.all([
    supabase.from('user_roles').select('role').eq('user_id', user.id),
    supabase.from('profiles').select('full_name').eq('id', user.id).maybeSingle(),
  ]);

  const roles = (rolesData?.map((r) => r.role) ?? []) as UserRole[];
  const hasAccess = roles.some((r) => ALLOWED_CMS_ROLES.includes(r));

  if (!hasAccess) {
    return null;
  }

  return {
    userId: user.id,
    email: user.email ?? '',
    fullName: profileData?.full_name || user.email || 'Administrator',
    roles,
  };
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}

export async function assertAdminApi(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error('UNAUTHORISED');
  }
  return session;
}
