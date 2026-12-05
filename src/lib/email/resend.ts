import { Resend } from 'resend';
import { isResendConfigured } from '@/lib/supabase/config';

export interface EnquiryEmailPayload {
  full_name: string;
  email: string;
  phone?: string | null;
  organisation?: string | null;
  service_interest: string;
  subject: string;
  project_description: string;
}

export async function sendEnquiryNotification(payload: EnquiryEmailPayload): Promise<{
  sent: boolean;
  skipped?: boolean;
  error?: string;
}> {
  if (!isResendConfigured()) {
    return {
      sent: false,
      skipped: true,
    };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromEmail = process.env.RESEND_FROM_EMAIL || 'Niforix <noreply@niforix.com>';
    const toEmail = process.env.ENQUIRY_NOTIFICATION_EMAIL || 'hello@niforix.com';

    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: payload.email,
      subject: `[Niforix Enquiry] ${payload.subject}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #171717; max-width: 600px; margin: 0 auto;">
          <div style="border-bottom: 2px solid #1A1F71; padding-bottom: 12px; margin-bottom: 20px;">
            <h2 style="margin: 0; color: #1A1F71; font-size: 20px;">New Project Enquiry</h2>
          </div>
          <p><strong>Name:</strong> ${escapeHtml(payload.full_name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(payload.email)}</p>
          ${payload.phone ? `<p><strong>Phone:</strong> ${escapeHtml(payload.phone)}</p>` : ''}
          ${payload.organisation ? `<p><strong>Organisation:</strong> ${escapeHtml(payload.organisation)}</p>` : ''}
          <p><strong>Service of Interest:</strong> ${escapeHtml(payload.service_interest)}</p>
          <p><strong>Subject:</strong> ${escapeHtml(payload.subject)}</p>
          <div style="margin-top: 16px; padding: 16px; background: #F7F7F9; border-radius: 10px; border: 1px solid #E5E7EB;">
            <p style="margin: 0 0 8px 0; font-weight: 600;">Project Description</p>
            <p style="margin: 0; white-space: pre-wrap;">${escapeHtml(payload.project_description)}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return { sent: false, error: error.message };
    }

    return { sent: true };
  } catch (err) {
    return {
      sent: false,
      error: err instanceof Error ? err.message : 'Failed to send email notification',
    };
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}
