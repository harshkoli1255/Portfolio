import React, { useState } from 'react';
import { FileText, Upload, Image, CheckCircle2, AlertCircle, Copy, ExternalLink, Download } from 'lucide-react';
import { uploadResumeFile, uploadImageFile } from '../services/api';

export default function ResumeAssetManager({ profile, onRefresh }) {
  const [resumeUploading, setResumeUploading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [uploadedImageUrl, setUploadedImageUrl] = useState('');
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState(null);

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      alert('Only PDF files are supported for resume uploads.');
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('PDF file size cannot exceed 10MB.');
      return;
    }

    setResumeUploading(true);
    setNotice(null);
    try {
      const res = await uploadResumeFile(file);
      setNotice({ success: true, text: `Resume uploaded and linked to portfolio: ${res.filename}` });
      if (onRefresh) onRefresh();
    } catch (err) {
      setNotice({ success: false, text: err.message || 'Resume upload failed' });
    } finally {
      setResumeUploading(false);
      e.target.value = '';
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      alert('Image file size cannot exceed 5MB.');
      return;
    }

    setImageUploading(true);
    setNotice(null);
    try {
      const res = await uploadImageFile(file);
      setUploadedImageUrl(res.url);
      setNotice({ success: true, text: `Image uploaded successfully: ${res.filename}` });
    } catch (err) {
      setNotice({ success: false, text: err.message || 'Image upload failed' });
    } finally {
      setImageUploading(false);
      e.target.value = '';
    }
  };

  const copyImageUrl = () => {
    navigator.clipboard.writeText(uploadedImageUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
          <FileText size={20} className="text-primary" />
          <span>Resume & Asset Management</span>
        </h2>
        <p className="text-xs text-base-content/50 font-mono mt-0.5">
          Upload validated PDF documents and project cover images. Files are stored persistently in backend storage.
        </p>
      </div>

      {notice && (
        <div className={`p-4 rounded-xl font-mono text-xs flex items-center gap-2 ${
          notice.success ? 'bg-success/15 border border-success/40 text-success' : 'bg-error/15 border border-error/40 text-error'
        }`}>
          {notice.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{notice.text}</span>
        </div>
      )}

      {/* 1. Resume Document Upload Card */}
      <div className="admin-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-base-content flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              <span>Curriculum Vitae (PDF)</span>
            </h3>
            <p className="text-xs text-base-content/60 font-mono mt-0.5">
              Maximum file size: 10MB. Validated format: Application/PDF.
            </p>
          </div>

          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              className="btn btn-xs btn-outline btn-primary font-mono gap-1"
            >
              <Download size={13} /> View Current PDF
            </a>
          )}
        </div>

        <div className="border-2 border-dashed border-white/10 hover:border-primary/50 rounded-2xl p-8 text-center bg-base-100/50 transition-all">
          <Upload size={32} className="mx-auto text-primary/60 mb-3" />
          <p className="text-xs font-mono text-base-content/80 mb-2">
            Select or drag your latest resume PDF here
          </p>
          <input
            type="file"
            accept="application/pdf"
            onChange={handleResumeUpload}
            disabled={resumeUploading}
            className="file-input file-input-bordered file-input-primary file-input-sm max-w-xs font-mono text-xs"
          />
          {resumeUploading && <p className="text-xs font-mono text-primary mt-2">Uploading and validating PDF...</p>}
        </div>
      </div>

      {/* 2. Project Screenshot & Imagery Upload Card */}
      <div className="admin-card p-6 space-y-4">
        <div>
          <h3 className="font-bold text-base text-base-content flex items-center gap-2">
            <Image size={18} className="text-secondary" />
            <span>Project Screenshot & Image Assets</span>
          </h3>
          <p className="text-xs text-base-content/60 font-mono mt-0.5">
            Maximum file size: 5MB. Formats: PNG, JPG, WEBP, SVG.
          </p>
        </div>

        <div className="border-2 border-dashed border-white/10 hover:border-secondary/50 rounded-2xl p-8 text-center bg-base-100/50 transition-all">
          <Image size={32} className="mx-auto text-secondary/60 mb-3" />
          <p className="text-xs font-mono text-base-content/80 mb-2">
            Upload custom project graphics or hero avatars
          </p>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={imageUploading}
            className="file-input file-input-bordered file-input-secondary file-input-sm max-w-xs font-mono text-xs"
          />
          {imageUploading && <p className="text-xs font-mono text-secondary mt-2">Uploading and optimizing image...</p>}
        </div>

        {uploadedImageUrl && (
          <div className="p-4 rounded-xl bg-base-100 border border-white/10 flex items-center justify-between gap-4 font-mono text-xs">
            <div className="truncate flex-1">
              <span className="text-base-content/40 block text-[10px]">PUBLIC ASSET URL:</span>
              <a href={uploadedImageUrl} target="_blank" rel="noreferrer" className="text-primary hover:underline truncate block">
                {uploadedImageUrl}
              </a>
            </div>

            <button
              onClick={copyImageUrl}
              className="btn btn-xs btn-primary text-black font-semibold gap-1 font-mono shrink-0"
            >
              {copied ? <CheckCircle2 size={13} /> : <Copy size={13} />}
              <span>{copied ? 'Copied!' : 'Copy URL'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
