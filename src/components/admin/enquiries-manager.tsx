'use client';

import * as React from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/input';
import { EmptyState } from '@/components/ui/states';
import { deleteEnquiry, updateEnquiryStatus } from '@/lib/cms/actions';
import { formatDate } from '@/lib/utils';
import type { Enquiry, EnquiryStatus } from '@/types/cms';

const STATUS_OPTIONS: EnquiryStatus[] = [
  'new',
  'in_review',
  'contacted',
  'qualified',
  'closed',
  'spam',
];

export function EnquiriesManager({ initialEnquiries }: { initialEnquiries: Enquiry[] }) {
  const [enquiries, setEnquiries] = React.useState<Enquiry[]>(initialEnquiries);
  const [savingId, setSavingId] = React.useState<string | null>(null);

  const handleUpdate = async (item: Enquiry) => {
    setSavingId(item.id);
    try {
      const res = await updateEnquiryStatus(item.id, item.status, item.internal_notes || '');
      if (!res.success) {
        toast.error(res.error || 'Failed to update enquiry.');
        return;
      }
      toast.success('Enquiry updated.');
    } finally {
      setSavingId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Delete this enquiry permanently?')) return;
    const res = await deleteEnquiry(id);
    if (!res.success) {
      toast.error(res.error || 'Failed to delete enquiry.');
      return;
    }
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    toast.success('Enquiry deleted.');
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Enquiries</h1>
        <p className="text-sm text-foreground-secondary">
          Review incoming project enquiries, update triage status, and record internal notes.
        </p>
      </div>

      {enquiries.length === 0 ? (
        <EmptyState
          title="No enquiries recorded yet"
          description="Submissions from the public Contact page will appear here automatically."
        />
      ) : (
        <div className="space-y-4">
          {enquiries.map((item) => (
            <div
              key={item.id}
              className="rounded-[var(--radius-card)] border border-border bg-card p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-base font-semibold text-foreground">{item.subject}</h2>
                    <Badge variant={item.status === 'new' ? 'accent' : 'neutral'}>
                      {item.status.replace('_', ' ')}
                    </Badge>
                    <Badge variant="default">{item.service_interest}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.full_name} · {item.email}
                    {item.organisation ? ` · ${item.organisation}` : ''}
                    {item.phone ? ` · ${item.phone}` : ''} · {formatDate(item.created_at)}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      setEnquiries((prev) =>
                        prev.map((q) =>
                          q.id === item.id
                            ? { ...q, status: e.target.value as EnquiryStatus }
                            : q
                        )
                      )
                    }
                    className="h-9 rounded-[var(--radius-control)] border border-input bg-background px-2.5 text-xs font-medium"
                  >
                    {STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st.replace('_', ' ')}
                      </option>
                    ))}
                  </select>
                  <Button
                    size="sm"
                    loading={savingId === item.id}
                    onClick={() => handleUpdate(item)}
                  >
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-destructive"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete enquiry"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-foreground-secondary whitespace-pre-wrap">
                {item.project_description}
              </p>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Internal Notes
                </label>
                <Textarea
                  rows={2}
                  placeholder="Add internal triage or follow-up notes..."
                  value={item.internal_notes || ''}
                  onChange={(e) =>
                    setEnquiries((prev) =>
                      prev.map((q) =>
                        q.id === item.id ? { ...q, internal_notes: e.target.value } : q
                      )
                    )
                  }
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
