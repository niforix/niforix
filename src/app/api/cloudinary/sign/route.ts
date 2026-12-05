import { NextResponse } from 'next/server';
import { assertAdminApi } from '@/lib/auth/admin';
import { generateUploadSignature } from '@/lib/cloudinary';
import { isCloudinaryConfigured } from '@/lib/supabase/config';

export async function POST(request: Request) {
  try {
    await assertAdminApi();

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            'Cloudinary is not configured. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to .env.local.',
        },
        { status: 503 }
      );
    }

    const body = (await request.json().catch(() => ({}))) as { folder?: string };
    const signed = generateUploadSignature(body.folder || 'niforix');

    return NextResponse.json(signed);
  } catch (err) {
    if (err instanceof Error && err.message === 'UNAUTHORISED') {
      return NextResponse.json({ error: 'Unauthorised' }, { status: 401 });
    }
    return NextResponse.json(
      { error: 'Failed to generate upload signature.' },
      { status: 500 }
    );
  }
}
