'use client';

import * as React from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Service } from '@/types/cms';

interface ContactFormProps {
  services: Service[];
  defaultService?: string;
}

export function ContactForm({ services, defaultService }: ContactFormProps) {
  const [submitting, setSubmitting] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);
  const [serverMessage, setServerMessage] = React.useState('');
  const [fieldErrors, setFieldErrors] = React.useState<Record<string, string[]>>({});

  const [formData, setFormData] = React.useState({
    full_name: '',
    email: '',
    phone: '',
    organisation: '',
    service_interest: defaultService || services[0]?.title || 'General Question / Not Sure Yet',
    subject: '',
    project_description: '',
    website_honeypot: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          source_page: '/contact',
        }),
      });

      const payload = await response.json();

      if (!response.ok) {
        if (payload.fieldErrors) {
          setFieldErrors(payload.fieldErrors);
        }
        toast.error(payload.error || 'Please check the form fields and try again.');
        return;
      }

      setSubmitted(true);
      setServerMessage(
        payload.message || 'Your enquiry has been received. Our team will respond shortly.'
      );
      toast.success('Enquiry submitted successfully.');
    } catch {
      toast.error('Network error while submitting your enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[var(--radius-feature)] border border-border bg-card p-8 sm:p-10 space-y-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-[var(--radius-button)] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Enquiry Received
        </h2>
        <p className="text-sm leading-relaxed text-foreground-secondary">{serverMessage}</p>
        <div className="pt-2">
          <Button
            type="button"
            variant="secondary"
            onClick={() => {
              setSubmitted(false);
              setFormData((prev) => ({
                ...prev,
                subject: '',
                project_description: '',
              }));
            }}
          >
            Submit Another Enquiry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-feature)] border border-border bg-card p-7 sm:p-10 space-y-6 shadow-[var(--shadow-xs)]"
      noValidate
    >
      {/* Honeypot spam trap */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_honeypot">Leave this empty</label>
        <input
          id="website_honeypot"
          name="website_honeypot"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website_honeypot}
          onChange={(e) => setFormData({ ...formData, website_honeypot: e.target.value })}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="full_name">Full Name *</Label>
          <Input
            id="full_name"
            required
            placeholder="Adaeze Okafor"
            value={formData.full_name}
            onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
          />
          {fieldErrors.full_name?.[0] && (
            <p className="text-xs text-destructive">{fieldErrors.full_name[0]}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Work Email *</Label>
          <Input
            id="email"
            type="email"
            required
            placeholder="name@organisation.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
          {fieldErrors.email?.[0] && (
            <p className="text-xs text-destructive">{fieldErrors.email[0]}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number (Optional)</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+234 800 000 0000"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="organisation">Organisation (Optional)</Label>
          <Input
            id="organisation"
            placeholder="Company or Institution"
            value={formData.organisation}
            onChange={(e) => setFormData({ ...formData, organisation: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="service_interest">How Can We Help? *</Label>
          <select
            id="service_interest"
            value={formData.service_interest}
            onChange={(e) => setFormData({ ...formData, service_interest: e.target.value })}
            className="flex h-11 w-full rounded-[var(--radius-button)] border border-input bg-background px-3.5 text-sm text-foreground shadow-[var(--shadow-xs)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {services.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title}
              </option>
            ))}
            <option value="General Question / Not Sure Yet">General Question / Not Sure Yet</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="subject">Subject *</Label>
          <Input
            id="subject"
            required
            placeholder="e.g., New Website, App Upgrade, or Cloud Help"
            value={formData.subject}
            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          />
          {fieldErrors.subject?.[0] && (
            <p className="text-xs text-destructive">{fieldErrors.subject[0]}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="project_description">Tell Us About Your Project *</Label>
        <Textarea
          id="project_description"
          required
          rows={5}
          placeholder="Tell us what you are trying to do, what problem you want to solve, and when you would like to start..."
          value={formData.project_description}
          onChange={(e) => setFormData({ ...formData, project_description: e.target.value })}
        />
        {fieldErrors.project_description?.[0] && (
          <p className="text-xs text-destructive">{fieldErrors.project_description[0]}</p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <p className="text-xs text-muted-foreground">
          Your details stay private, and our team replies within one business day.
        </p>
        <Button type="submit" size="lg" loading={submitting}>
          <Send className="h-4 w-4" aria-hidden="true" />
          <span>Send Enquiry</span>
        </Button>
      </div>
    </form>
  );
}
