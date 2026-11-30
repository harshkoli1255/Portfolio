import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Upload, Search, Trash2, Copy, Check, FileText, Image as ImageIcon, LayoutGrid, List, ExternalLink } from 'lucide-react';
import { fetchMediaLibrary, uploadImageFile, deleteMediaAsset } from '../services/api';
import { Drawer, Button, StatusBadge } from './ui/StudioPrimitives';

function formatBytes(bytes = 0) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export default function MediaLibrary({ showToast }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [search, setSearch] = useState('');
  const [kindFilter, setKindFilter] = useState('all');
  const [copiedUrl, setCopiedUrl] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid | list
  const [selectedAsset, setSelectedAsset] = useState(null);
  const fileInputRef = useRef(null);

  const loadMedia = async () => {
    setLoading(true);
    try {
      const res = await fetchMediaLibrary();
      setItems(res.items || []);
    } catch (err) {
      showToast?.(err.message || 'Failed to load media library', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedia();
  }, []);

  const handleUploadFiles = async (files) => {
    const file = files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      await uploadImageFile(file);
      showToast?.(`Uploaded "${file.name}"`);
      await loadMedia();
    } catch (err) {
      showToast?.(err.message || 'Image upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleCopy = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(''), 1800);
    } catch {
      showToast?.('Could not copy URL', 'error');
    }
  };

  const handleDelete = async (item) => {
    if (item.source !== 'upload') {
      showToast?.('Static repository assets cannot be deleted here.', 'error');
      return;
    }
    const usedMsg =
      item.usedBy?.length > 0
        ? `This asset is currently used by ${item.usedBy.map((u) => u.title).join(', ')}. Delete anyway?`
        : `Permanently delete "${item.filename}"?`;
    if (!window.confirm(usedMsg)) return;

    try {
      await deleteMediaAsset(item.url, item.usedBy?.length > 0);
      showToast?.(`Deleted "${item.filename}"`);
      await loadMedia();
    } catch (err) {
      showToast?.(err.message || 'Failed to delete asset', 'error');
    }
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (kindFilter !== 'all' && item.kind !== kindFilter) return false;
      if (!q) return true;
      return (
        item.filename.toLowerCase().includes(q) ||
        item.url.toLowerCase().includes(q) ||
        (item.original_name || '').toLowerCase().includes(q)
      );
    });
  }, [items, search, kindFilter]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--st-text)' }}>
            Media Library
          </h1>
          <p className="text-sm" style={{ color: 'var(--st-text-muted)' }}>
            Upload, inspect usage, copy paths, and manage portfolio images & documents.
          </p>
        </div>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold studio-focus cursor-pointer disabled:opacity-50"
          style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
        >
          <Upload className="w-4 h-4" />
          <span>{uploading ? 'Uploading...' : 'Upload Image'}</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="hidden"
          onChange={(e) => handleUploadFiles(e.target.files)}
        />
      </div>

      {/* Drag and drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleUploadFiles(e.dataTransfer.files);
        }}
        className="studio-card p-6 border-dashed text-center transition-colors"
        style={{
          borderColor: dragActive ? 'var(--st-accent)' : 'var(--st-border)',
          backgroundColor: dragActive ? 'color-mix(in srgb, var(--st-accent) 8%, transparent)' : 'var(--st-surface)',
        }}
      >
        <p className="text-sm font-medium" style={{ color: 'var(--st-text)' }}>
          Drag and drop PNG, JPG, WebP, or GIF images here (max 5 MB)
        </p>
        <p className="text-xs mt-1" style={{ color: 'var(--st-text-muted)' }}>
          Note: Render free tier storage resets on redeploy unless a persistent disk or external object storage is attached. Static files in <code className="font-mono">portfolio/public/projects/</code> are always persisted in Git.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--st-text-muted)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search filename or path..."
            className="studio-input w-full pl-9 pr-3 py-2 text-sm"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {['all', 'image', 'resume'].map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium capitalize border studio-focus cursor-pointer"
              style={{
                backgroundColor: kindFilter === k ? 'var(--st-accent-soft)' : 'var(--st-card)',
                borderColor: kindFilter === k ? 'var(--st-accent)' : 'var(--st-border)',
                color: kindFilter === k ? 'var(--st-accent)' : 'var(--st-text-secondary)',
              }}
            >
              {k}
            </button>
          ))}
          <div className="inline-flex rounded-lg border border-[var(--st-border)] bg-[var(--st-input)] p-0.5 ml-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'grid' ? 'bg-[var(--st-elevated)] text-[var(--st-text)]' : 'text-[var(--st-text-muted)]'}`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`p-1.5 rounded-md cursor-pointer ${viewMode === 'list' ? 'bg-[var(--st-elevated)] text-[var(--st-text)]' : 'text-[var(--st-text-muted)]'}`}
            >
              <List className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid / List */}
      {loading ? (
        <p className="text-sm py-10 text-center" style={{ color: 'var(--st-text-muted)' }}>
          Loading media assets…
        </p>
      ) : filtered.length === 0 ? (
        <p className="text-sm py-10 text-center studio-card" style={{ color: 'var(--st-text-muted)' }}>
          No matching media assets found.
        </p>
      ) : viewMode === 'list' ? (
        <div className="studio-card divide-y divide-[var(--st-border)] overflow-hidden">
          {filtered.map((item) => (
            <div
              key={item.url}
              onClick={() => setSelectedAsset(item)}
              className="p-3.5 flex items-center justify-between gap-4 hover:bg-[var(--st-elevated)]/40 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-12 h-9 rounded-md overflow-hidden border border-[var(--st-border)] bg-[var(--st-elevated)] flex items-center justify-center shrink-0">
                  {item.kind === 'image' ? (
                    <img src={item.url} alt={item.alt_text || item.filename} className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <FileText className="w-4 h-4 text-[var(--st-text-muted)]" />
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--st-text)] truncate">{item.original_name || item.filename}</p>
                  <p className="text-xs font-mono text-[var(--st-text-muted)] truncate">{item.url}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 text-xs text-[var(--st-text-muted)]">
                <span className="tabular-nums">{formatBytes(item.size)}</span>
                {item.usedBy?.length > 0 ? <StatusBadge tone="success">In Use ({item.usedBy.length})</StatusBadge> : null}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((item) => (
            <div key={item.url} className="studio-card overflow-hidden flex flex-col">
              <button
                type="button"
                onClick={() => setSelectedAsset(item)}
                className="aspect-[16/10] w-full flex items-center justify-center overflow-hidden border-b cursor-pointer"
                style={{ backgroundColor: 'var(--st-elevated)', borderColor: 'var(--st-border)' }}
              >
                {item.kind === 'image' ? (
                  <img
                    src={item.url}
                    alt={item.alt_text || item.filename}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1.5" style={{ color: 'var(--st-text-muted)' }}>
                    <FileText className="w-8 h-8" />
                    <span className="text-xs font-mono">PDF Document</span>
                  </div>
                )}
              </button>

              <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                <div>
                  <p className="text-xs font-semibold truncate" style={{ color: 'var(--st-text)' }}>
                    {item.original_name || item.filename}
                  </p>
                  <p className="text-[11px] font-mono truncate mt-0.5" style={{ color: 'var(--st-text-muted)' }}>
                    {item.url}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5 text-[11px]" style={{ color: 'var(--st-text-muted)' }}>
                    <span>{formatBytes(item.size)}</span>
                    <span>·</span>
                    <span className="capitalize">{item.source}</span>
                  </div>
                  {item.usedBy?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {item.usedBy.map((u, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded text-[10px] font-semibold"
                          style={{
                            backgroundColor: 'color-mix(in srgb, var(--st-success) 15%, transparent)',
                            color: 'var(--st-success)',
                          }}
                        >
                          Used: {u.title}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--st-border)' }}>
                  <button
                    type="button"
                    onClick={() => handleCopy(item.url)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium border studio-focus cursor-pointer"
                    style={{ borderColor: 'var(--st-border)', color: 'var(--st-text-secondary)' }}
                  >
                    {copiedUrl === item.url ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedUrl === item.url ? 'Copied' : 'Copy Path'}</span>
                  </button>

                  {(item.source === 'upload' || item.source === 'cloudinary') && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      aria-label={`Delete ${item.filename}`}
                      className="p-1.5 rounded border studio-focus cursor-pointer"
                      style={{ borderColor: 'var(--st-border)', color: 'var(--st-danger)' }}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Asset Details Drawer */}
      <Drawer
        open={Boolean(selectedAsset)}
        onClose={() => setSelectedAsset(null)}
        title={selectedAsset?.original_name || selectedAsset?.filename || 'Asset Details'}
        subtitle={selectedAsset?.url}
        footer={
          selectedAsset ? (
            <>
              <Button variant="secondary" size="sm" onClick={() => handleCopy(selectedAsset.url)}>
                {copiedUrl === selectedAsset.url ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedUrl === selectedAsset.url ? 'Copied' : 'Copy Path'}
              </Button>
              {(selectedAsset.source === 'upload' || selectedAsset.source === 'cloudinary') ? (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={async () => {
                    await handleDelete(selectedAsset);
                    setSelectedAsset(null);
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </Button>
              ) : null}
            </>
          ) : null
        }
      >
        {selectedAsset ? (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden border border-[var(--st-border)] bg-[var(--st-elevated)] flex items-center justify-center min-h-[180px]">
              {selectedAsset.kind === 'image' ? (
                <img src={selectedAsset.url} alt={selectedAsset.alt_text || selectedAsset.filename} className="w-full max-h-72 object-contain" />
              ) : (
                <div className="py-8 flex flex-col items-center gap-2 text-[var(--st-text-muted)]">
                  <FileText className="w-10 h-10" />
                  <a href={selectedAsset.url} target="_blank" rel="noreferrer" className="text-xs text-[var(--st-accent)] inline-flex items-center gap-1 hover:underline">
                    <span>Open PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              )}
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-[var(--st-border)]">
                <span className="text-[var(--st-text-muted)]">File Size</span>
                <span className="text-[var(--st-text)] tabular-nums">{formatBytes(selectedAsset.size)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[var(--st-border)]">
                <span className="text-[var(--st-text-muted)]">Storage Source</span>
                <span className="text-[var(--st-text)] capitalize">{selectedAsset.source}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[var(--st-border)]">
                <span className="text-[var(--st-text-muted)]">Referenced By</span>
                <span className="text-[var(--st-text)]">
                  {selectedAsset.usedBy?.length ? selectedAsset.usedBy.map((u) => u.title).join(', ') : 'Unused'}
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </Drawer>
    </div>
  );
}
