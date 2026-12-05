import { NextResponse } from 'next/server';
import { assertAdminApi } from '@/lib/auth/admin';
import { deleteCloudinaryAsset } from '@/lib/cloudinary';
import { createServerSupabaseClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  try {
    await assertAdminApi();
    const { publicId, assetId } = (await request.json()) as {
      publicId?: string;
      assetId?: string;
    };

    if (!publicId) {
      return NextResponse.json({ error: 'publicId is required' }, { status: 400 });
    }

    await deleteCloudinaryAsset(publicId);

    const supabase = await createServerSupabaseClient();
    if (supabase && assetId) {
      await supabase.from('media_assets').delete().eq('id', assetId);
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    if (err instanceof Error && err.message === 'UNAUTHORISED') {
      return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to delete media asset.' },
      { status: 500 }
    );
  }
}
