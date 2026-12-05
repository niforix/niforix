'use client';

import * as React from 'react';
import { Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { registerMediaAsset } from '@/lib/cms/actions';

interface CloudinaryUploadButtonProps {
  folder?: string;
  label?: string;
  onUploaded: (asset: {
    secure_url: string;
    public_id: string;
    width?: number;
    height?: number;
  }) => void;
}

export function CloudinaryUploadButton({
  folder = 'niforix',
  label = 'Upload Image',
  onUploaded,
}: CloudinaryUploadButtonProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = React.useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const signRes = await fetch('/api/cloudinary/sign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ folder }),
      });

      const signData = await signRes.json();
      if (!signRes.ok) {
        toast.error(signData.error || 'Unable to sign upload.');
        return;
      }

      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', signData.apiKey);
      formData.append('timestamp', String(signData.timestamp));
      formData.append('signature', signData.signature);
      formData.append('folder', signData.folder);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/auto/upload`,
        {
          method: 'POST',
          body: formData,
        }
      );

      const uploaded = await uploadRes.json();
      if (!uploadRes.ok || !uploaded.secure_url) {
        toast.error(uploaded.error?.message || 'Cloudinary upload failed.');
        return;
      }

      await registerMediaAsset({
        public_id: uploaded.public_id,
        url: uploaded.url,
        secure_url: uploaded.secure_url,
        filename: file.name,
        format: uploaded.format,
        resource_type: uploaded.resource_type,
        width: uploaded.width,
        height: uploaded.height,
        bytes: uploaded.bytes,
        folder: signData.folder,
      });

      onUploaded({
        secure_url: uploaded.secure_url,
        public_id: uploaded.public_id,
        width: uploaded.width,
        height: uploaded.height,
      });
      toast.success('Media uploaded successfully.');
    } catch {
      toast.error('Upload failed. Check Cloudinary configuration.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*,.svg"
        className="hidden"
        onChange={handleFileChange}
      />
      <Button
        type="button"
        variant="secondary"
        size="sm"
        loading={uploading}
        onClick={() => inputRef.current?.click()}
      >
        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </Button>
    </>
  );
}
