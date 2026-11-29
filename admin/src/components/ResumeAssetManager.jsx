import React, { useRef, useState } from 'react';
import {
  FileText,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Download,
} from 'lucide-react';
import { uploadResumeFile, uploadImageFile } from '../services/api';
import { PageHeader, Button, StatusBadge } from './ui/StudioPrimitives';

export default function ResumeAssetManager({ profile, onRefresh }) {
  const [resumeUploading, setResumeUploading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState(null);
  const resumeInputRef = useRef(null);
  const imageInputRef = useRef(null);

  const activeResumeUrl = profile?.resume_url || '';
  const activeResumeName = activeResumeUrl
    ? activeResumeUrl.split('/').pop()
    : 'No active resume linked';

  const processResumeFile = async (file) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setNotice({ success: false, text: 'Only PDF files are supported for resume uploads.' });
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setNotice({ success: false, text: 'Resume PDF size cannot exceed 10 MB.' });
      return;
    }

    setResumeUploading(true);
    setNotice(null);
    try {
      const res = await uploadResumeFile(file);
      setNotice({
        success: true,
        text: `Resume uploaded and linked to your portfolio: ${res.filename}`,
      });
      onRefresh?.();
    } catch (err) {
      setNotice({ success: false, text: err.message || 'Resume upload failed.' });
    } finally {
      setResumeUploading(false);
    }
  };

  const processImageFile = async (file) => {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setNotice({ success: false, text: 'Image file size cannot exceed 5 MB.' });
      return;
    }

    setImageUploading(true);
    setNotice(null);
    try {
      const res = await uploadImageFile(file);
      setUploadedImageUrl(res.url);
      setNotice({ success: true, text: `Image uploaded: ${res.filename}` });
      onRefresh?.();
    } catch (err) {
      setNotice({ success: false, text: err.message || 'Image upload failed.' });
    } finally {
      setImageUploading(false);
    }
  };

  const copyImageUrl = async () => {
    if (!uploadedImageUrl) return;
    await navigator.clipboard.writeText(uploadedImageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume & Assets"
        description="Manage your active portfolio resume PDF and upload raster image assets."
      />

      {notice ? (
        <div
          role="status"
          className="p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2"
          style={{
            borderColor: notice.success
              ? 'color-mix(in srgb, var(--st-success) 40%, transparent)'
              : 'color-mix(in srgb, var(--st-danger) 40%, transparent)',
            color: notice.success ? 'var(--st-success)' : 'var(--st-danger)',
          }}
        >
          {notice.success ? (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0" />
          )}
          <span>{notice.text}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Curriculum Vitae Card */}
        <section className="studio-card p-6 space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[var(--st-text)]">
                Curriculum Vitae (PDF)
              </h2>
              <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
                Maximum file size: 10 MB. Served directly from the public Resume button.
              </p>
            </div>
            <StatusBadge tone={activeResumeUrl ? 'success' : 'warning'} dot>
              {activeResumeUrl ? 'Active' : 'Missing'}
            </StatusBadge>
          </div>

          <div className="p-4 rounded-xl border border-[var(--st-border)] bg-[var(--st-sidebar)] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center text-[var(--st-accent)] shrink-0">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[var(--st-text)] truncate">
                  {activeResumeName}
                </p>
                <p className="text-xs text-[var(--st-text-muted)] font-mono truncate">
                  {activeResumeUrl || 'Upload a PDF to activate'}
                </p>
              </div>
            </div>
            {activeResumeUrl ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={activeResumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-2.5 py-1.5 rounded-lg border border-[var(--st-border)] bg-[var(--st-card)] hover:bg-[var(--st-elevated)] text-xs font-medium text-[var(--st-text)] inline-flex items-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View</span>
                </a>
                <a
                  href={activeResumeUrl}
                  download
                  aria-label="Download current resume"
                  className="p-1.5 rounded-lg border border-[var(--st-border)] bg-[var(--st-card)] hover:bg-[var(--st-elevated)] text-[var(--st-text-secondary)]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            ) : null}
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              processResumeFile(e.dataTransfer.files?.[0]);
            }}
            className="rounded-xl border border-dashed border-[var(--st-border)] bg-[var(--st-input)] p-6 text-center space-y-3"
          >
            <input
              ref={resumeInputRef}
              type="file"
              accept=".pdf,application/pdf"
              className="hidden"
              onChange={(e) => {
                processResumeFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <div className="w-10 h-10 rounded-xl bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center mx-auto text-[var(--st-accent)]">
              <Upload className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--st-text)]">
                Drop a new PDF here to replace your resume
              </p>
              <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
                PDF only, up to 10 MB
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              loading={resumeUploading}
              onClick={() => resumeInputRef.current?.click()}
            >
              {resumeUploading ? 'Uploading…' : 'Select PDF File'}
            </Button>
          </div>
        </section>

        {/* Project Image Uploader Card */}
        <section className="studio-card p-6 space-y-5">
          <div>
            <h2 className="text-base font-semibold text-[var(--st-text)]">
              Project Screenshot &amp; Image Upload
            </h2>
            <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
              Maximum file size: 5 MB. Supported formats: PNG, JPG, WebP, GIF.
            </p>
          </div>

          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              processImageFile(e.dataTransfer.files?.[0]);
            }}
            className="rounded-xl border border-dashed border-[var(--st-border)] bg-[var(--st-input)] p-6 text-center space-y-3"
          >
            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
              onChange={(e) => {
                processImageFile(e.target.files?.[0]);
                e.target.value = '';
              }}
            />
            <div className="w-10 h-10 rounded-xl bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center mx-auto text-[var(--st-accent)]">
              <ImageIcon className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[var(--st-text)]">
                Drop a project screenshot or cover image here
              </p>
              <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
                PNG, JPG, WebP, or GIF up to 5 MB
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              loading={imageUploading}
              onClick={() => imageInputRef.current?.click()}
            >
              {imageUploading ? 'Uploading…' : 'Select Image File'}
            </Button>
          </div>

          {uploadedImageUrl ? (
            <div className="p-3.5 rounded-xl border border-[var(--st-border)] bg-[var(--st-sidebar)] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={uploadedImageUrl}
                  alt="Uploaded preview"
                  className="w-12 h-9 rounded-lg object-cover border border-[var(--st-border)] shrink-0"
                />
                <span className="text-xs font-mono text-[var(--st-text-secondary)] truncate">
                  {uploadedImageUrl}
                </span>
              </div>
              <Button variant="secondary" size="xs" onClick={copyImageUrl}>
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy URL'}
              </Button>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}
