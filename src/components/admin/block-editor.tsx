'use client';

import * as React from 'react';
import {
  ArrowDown,
  ArrowUp,
  Code,
  Heading2,
  Image as ImageIcon,
  Link2,
  List,
  Quote,
  Trash2,
  Type,
  Video,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input, Textarea } from '@/components/ui/input';
import { CloudinaryUploadButton } from '@/components/admin/cloudinary-upload-button';
import type { ArticleBlock } from '@/types/cms';

interface BlockEditorProps {
  blocks: ArticleBlock[];
  onChange: (blocks: ArticleBlock[]) => void;
}

function makeId() {
  return `blk_${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Custom CMS-independent block-based article editor (no Tiptap dependency).
 * Supports headings, paragraphs, ordered/unordered lists, quotes, images,
 * code blocks, link cards, and embedded media.
 */
export function BlockEditor({ blocks, onChange }: BlockEditorProps) {
  const addBlock = (type: ArticleBlock['type']) => {
    let next: ArticleBlock;
    switch (type) {
      case 'heading':
        next = { id: makeId(), type: 'heading', level: 2, text: '' };
        break;
      case 'paragraph':
        next = { id: makeId(), type: 'paragraph', text: '' };
        break;
      case 'list':
        next = { id: makeId(), type: 'list', style: 'unordered', items: [''] };
        break;
      case 'quote':
        next = { id: makeId(), type: 'quote', text: '', attribution: '' };
        break;
      case 'image':
        next = { id: makeId(), type: 'image', url: '', alt: '', caption: '' };
        break;
      case 'code':
        next = { id: makeId(), type: 'code', language: 'typescript', code: '', filename: '' };
        break;
      case 'link_card':
        next = { id: makeId(), type: 'link_card', title: '', url: '', description: '' };
        break;
      case 'embed':
        next = { id: makeId(), type: 'embed', title: '', url: '' };
        break;
    }
    onChange([...blocks, next]);
  };

  const updateBlock = (index: number, updated: ArticleBlock) => {
    const copy = [...blocks];
    copy[index] = updated;
    onChange(copy);
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    [copy[index], copy[target]] = [copy[target], copy[index]];
    onChange(copy);
  };

  const removeBlock = (index: number) => {
    onChange(blocks.filter((_, idx) => idx !== index));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 rounded-[var(--radius-button)] border border-border bg-background-secondary p-2.5">
        <span className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Add Block:
        </span>
        {[
          { type: 'heading' as const, label: 'Heading', icon: Heading2 },
          { type: 'paragraph' as const, label: 'Paragraph', icon: Type },
          { type: 'list' as const, label: 'List', icon: List },
          { type: 'quote' as const, label: 'Quote', icon: Quote },
          { type: 'image' as const, label: 'Image', icon: ImageIcon },
          { type: 'code' as const, label: 'Code', icon: Code },
          { type: 'link_card' as const, label: 'Link', icon: Link2 },
          { type: 'embed' as const, label: 'Embed', icon: Video },
        ].map(({ type, label, icon: Icon }) => (
          <Button
            key={type}
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => addBlock(type)}
          >
            <Icon className="h-3.5 w-3.5" />
            <span>{label}</span>
          </Button>
        ))}
      </div>

      {blocks.length === 0 ? (
        <div className="rounded-[var(--radius-card)] border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No content blocks yet. Use the toolbar above to add headings, paragraphs, lists, quotes, images, or code blocks.
        </div>
      ) : (
        <div className="space-y-3">
          {blocks.map((block, index) => (
            <div
              key={block.id}
              className="rounded-[var(--radius-card)] border border-border bg-card p-4 space-y-3"
            >
              <div className="flex items-center justify-between border-b border-border pb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-blue">
                  {block.type.replace('_', ' ')} #{index + 1}
                </span>
                <div className="flex items-center gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    disabled={index === 0}
                    onClick={() => moveBlock(index, -1)}
                    aria-label="Move block up"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    disabled={index === blocks.length - 1}
                    onClick={() => moveBlock(index, 1)}
                    aria-label="Move block down"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive"
                    onClick={() => removeBlock(index)}
                    aria-label="Remove block"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {block.type === 'heading' && (
                <div className="flex gap-2">
                  <select
                    value={block.level}
                    onChange={(e) =>
                      updateBlock(index, {
                        ...block,
                        level: Number(e.target.value) as 2 | 3 | 4,
                      })
                    }
                    className="h-11 rounded-[var(--radius-button)] border border-input bg-background px-3 text-xs font-medium"
                  >
                    <option value={2}>H2</option>
                    <option value={3}>H3</option>
                    <option value={4}>H4</option>
                  </select>
                  <Input
                    placeholder="Section heading..."
                    value={block.text}
                    onChange={(e) => updateBlock(index, { ...block, text: e.target.value })}
                  />
                </div>
              )}

              {block.type === 'paragraph' && (
                <Textarea
                  rows={3}
                  placeholder="Write paragraph text..."
                  value={block.text}
                  onChange={(e) => updateBlock(index, { ...block, text: e.target.value })}
                />
              )}

              {block.type === 'list' && (
                <div className="space-y-2">
                  <select
                    value={block.style}
                    onChange={(e) =>
                      updateBlock(index, {
                        ...block,
                        style: e.target.value as 'unordered' | 'ordered',
                      })
                    }
                    className="h-9 rounded-[var(--radius-control)] border border-input bg-background px-3 text-xs font-medium"
                  >
                    <option value="unordered">Bulleted List</option>
                    <option value="ordered">Numbered List</option>
                  </select>
                  <Textarea
                    rows={4}
                    placeholder="One list item per line..."
                    value={block.items.join('\n')}
                    onChange={(e) =>
                      updateBlock(index, {
                        ...block,
                        items: e.target.value.split('\n'),
                      })
                    }
                  />
                </div>
              )}

              {block.type === 'quote' && (
                <div className="space-y-2">
                  <Textarea
                    rows={2}
                    placeholder="Quote text..."
                    value={block.text}
                    onChange={(e) => updateBlock(index, { ...block, text: e.target.value })}
                  />
                  <Input
                    placeholder="Attribution (optional)"
                    value={block.attribution || ''}
                    onChange={(e) =>
                      updateBlock(index, { ...block, attribution: e.target.value })
                    }
                  />
                </div>
              )}

              {block.type === 'image' && (
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Image URL (or upload via Cloudinary)"
                      value={block.url}
                      onChange={(e) => updateBlock(index, { ...block, url: e.target.value })}
                    />
                    <CloudinaryUploadButton
                      folder="niforix/blog"
                      label="Upload"
                      onUploaded={(asset) =>
                        updateBlock(index, { ...block, url: asset.secure_url })
                      }
                    />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Input
                      placeholder="Alt text (required for accessibility)"
                      value={block.alt}
                      onChange={(e) => updateBlock(index, { ...block, alt: e.target.value })}
                    />
                    <Input
                      placeholder="Caption (optional)"
                      value={block.caption || ''}
                      onChange={(e) =>
                        updateBlock(index, { ...block, caption: e.target.value })
                      }
                    />
                  </div>
                </div>
              )}

              {block.type === 'code' && (
                <div className="space-y-2">
                  <div className="grid gap-2 sm:grid-cols-2">
                    <Input
                      placeholder="Language (e.g., typescript, sql)"
                      value={block.language}
                      onChange={(e) =>
                        updateBlock(index, { ...block, language: e.target.value })
                      }
                    />
                    <Input
                      placeholder="Filename (optional)"
                      value={block.filename || ''}
                      onChange={(e) =>
                        updateBlock(index, { ...block, filename: e.target.value })
                      }
                    />
                  </div>
                  <Textarea
                    rows={5}
                    className="font-mono text-xs"
                    placeholder="Paste code snippet..."
                    value={block.code}
                    onChange={(e) => updateBlock(index, { ...block, code: e.target.value })}
                  />
                </div>
              )}

              {block.type === 'link_card' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <Input
                    placeholder="Link title"
                    value={block.title}
                    onChange={(e) => updateBlock(index, { ...block, title: e.target.value })}
                  />
                  <Input
                    placeholder="https://..."
                    value={block.url}
                    onChange={(e) => updateBlock(index, { ...block, url: e.target.value })}
                  />
                  <Input
                    className="sm:col-span-2"
                    placeholder="Short description (optional)"
                    value={block.description || ''}
                    onChange={(e) =>
                      updateBlock(index, { ...block, description: e.target.value })
                    }
                  />
                </div>
              )}

              {block.type === 'embed' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  <Input
                    placeholder="Embed title (accessibility)"
                    value={block.title}
                    onChange={(e) => updateBlock(index, { ...block, title: e.target.value })}
                  />
                  <Input
                    placeholder="Embed iframe URL"
                    value={block.url}
                    onChange={(e) => updateBlock(index, { ...block, url: e.target.value })}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
