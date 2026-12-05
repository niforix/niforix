'use client';

import * as React from 'react';
import Image from 'next/image';
import { Copy, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { CloudinaryUploadButton } from '@/components/admin/cloudinary-upload-button';
import type { MediaAsset } from '@/types/cms';

export function MediaManager({ initialAssets }: { initialAssets: MediaAsset[] }) {
  const [assets, setAssets] = React.useState<MediaAsset[]>(initialAssets);

  const handleCopy = (url: string) => {
    navigator.clipboard.writeText(url);
    toast.success('Media URL copied to clipboard.');
  };

  const handleDelete = async (asset: MediaAsset) => {
    if (!window.confirm(`Delete "${asset.filename}" from Cloudinary and media library?`)) return;
    const res = await fetch('/api/cloudinary/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ publicId: asset.public_id, assetId: asset.id }),
    });
    if (!res.ok) {
      toast.error('Failed to delete media asset.');
      return;
    }
    setAssets((prev) => prev.filter((a) => a.id !== asset.id));
    toast.success('Media asset deleted.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            Media Library (Cloudinary)
          </h1>
          <p className="text-sm text-foreground-secondary">
            Upload, preview, copy optimised URLs, and manage corporate imagery stored in Cloudinary.
          </p>
        </div>
        <CloudinaryUploadButton
          folder="niforix/library"
          label="Upload Media Asset"
          onUploaded={() => window.location.reload()}
        />
      </div>

      {assets.length === 0 ? (
        <EmptyState
          title="No uploaded media assets yet"
          description="Upload images using the button above. Configure Cloudinary credentials in .env.local to enable signed uploads."
        />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {assets.map((asset) => (
            <div
              key={asset.id}
              className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-card"
            >
              <div className="relative aspect-[16/10] bg-background-secondary">
                <Image
                  src={asset.secure_url}
                  alt={asset.alt_text || asset.filename}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="p-3.5 space-y-2.5">
                <p className="truncate text-xs font-medium text-foreground">{asset.filename}</p>
                <div className="flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleCopy(asset.secure_url)}
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy URL</span>
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 text-destructive"
                    onClick={() => handleDelete(asset)}
                    aria-label={`Delete ${asset.filename}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
