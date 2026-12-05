import { NextResponse } from 'next/server';
import { enquirySchema } from '@/lib/validations';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { sendEnquiryNotification } from '@/lib/email/resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Please review the highlighted fields and try again.',
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Silent honeypot spam check
    if (data.website_honeypot && data.website_honeypot.length > 0) {
      return NextResponse.json({ success: true, message: 'Thank you for your enquiry.' });
    }

    let storedInDatabase = false;

    if (isSupabaseConfigured()) {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { error: dbError } = await supabase.from('enquiries').insert({
          full_name: data.full_name,
          email: data.email,
          phone: data.phone || null,
          organisation: data.organisation || null,
          service_interest: data.service_interest,
          subject: data.subject,
          project_description: data.project_description,
          source_page: data.source_page || '/contact',
          status: 'new',
        });

        if (dbError) {
          return NextResponse.json(
            { error: 'Unable to record your enquiry right now. Please try again shortly.' },
            { status: 500 }
          );
        }
        storedInDatabase = true;
      }
    }

    const emailResult = await sendEnquiryNotification({
      full_name: data.full_name,
      email: data.email,
      phone: data.phone,
      organisation: data.organisation,
      service_interest: data.service_interest,
      subject: data.subject,
      project_description: data.project_description,
    });

    return NextResponse.json(
      {
        success: true,
        storedInDatabase,
        emailSent: emailResult.sent,
        message: storedInDatabase
          ? 'Your enquiry has been received. Our team will respond shortly.'
          : 'Your enquiry passed validation (development mode — connect Supabase & Resend in .env.local to persist and send email notifications).',
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Invalid request payload. Please try again.' },
      { status: 400 }
    );
  }
}
