import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { X, Save, ImageOff, ExternalLink } from 'lucide-react';
import { Button, StatusBadge } from './ui/StudioPrimitives';

const CATEGORIES = [
  'Full-Stack',
  'Full-Stack & AI',
  'Full-Stack & Security',
  'Full-Stack & Systems',
  'Backend & Systems',
  'AI & RAG',
  'AI & Voice',
  'Developer Tools',
  'Software',
  '3D & Creative',
];

export default function ProjectEditorModal({ project, onSave, onClose }) {
  const isEditing = Boolean(project?.id);
  const reduceMotion = useReducedMotion();

  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    category: 'Full-Stack',
    tags: '',
    cover_image: '',
    github_url: '',
    live_url: '',
    featured: false,
    published: true,
    stars: 0,
    performance: '99.9%',
    status: 'Production',
  });
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (project) {
      setFormData({
        title: project.title || '',
        slug: project.slug || '',
        description: project.description || '',
        content: project.content || '',
        category: project.category || 'Full-Stack',
        tags: Array.isArray(project.tags) ? project.tags.join(', ') : '',
        cover_image: project.cover_image || '',
        github_url: project.github_url || '',
        live_url: project.live_url || '',
        featured: Boolean(project.featured),
        published: project.published !== undefined ? Boolean(project.published) : true,
        stars: project.metrics?.stars || 0,
        performance: project.metrics?.performance || '99.9%',
        status: project.metrics?.status || 'Production',
      });
      setDirty(false);
    }
  }, [project]);

  const updateField = (key, value) => {
    setDirty(true);
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleRequestClose = () => {
    if (dirty && !window.confirm('Discard unsaved project changes?')) return;
    onClose();
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') handleRequestClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const submitWithPublish = async (publishOverride) => {
    setError('');
    if (!formData.title.trim()) {
      setError('Project title is required.');
      return;
    }
    const tagsArray = formData.tags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const nextPublished = publishOverride !== undefined ? publishOverride : formData.published;
    const payload = {
      title: formData.title.trim(),
      slug: formData.slug.trim() || undefined,
      description: formData.description.trim(),
      content: formData.content.trim(),
      category: formData.category,
      tags: tagsArray,
      cover_image: formData.cover_image.trim(),
      github_url: formData.github_url.trim(),
      live_url: formData.live_url.trim(),
      featured: formData.featured ? 1 : 0,
      published: nextPublished ? 1 : 0,
      metrics: {
        stars: Number(formData.stars) || 0,
        performance: formData.performance,
        status: formData.status,
      },
    };

    setSaving(true);
    try {
      await onSave(payload);
      setDirty(false);
    } catch (err) {
      setError(err?.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? `Edit ${project.title}` : 'Create New Project'}
    >
      <motion.div
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.18 }}
        className="w-full max-w-4xl max-h-[92vh] rounded-2xl bg-[var(--st-card)] border border-[var(--st-border)] shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[var(--st-border)] flex items-center justify-between gap-4 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-lg font-semibold text-[var(--st-text)] truncate">
                {isEditing ? project.title : 'Create New Project'}
              </h2>
              <StatusBadge tone={formData.published ? 'success' : 'warning'} dot>
                {formData.published ? 'Published' : 'Draft'}
              </StatusBadge>
            </div>
            <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
              Organize project metadata, links, media, and case study details.
            </p>
          </div>
          <button
            type="button"
            onClick={handleRequestClose}
            aria-label="Close editor"
            className="p-2 rounded-lg text-[var(--st-text-muted)] hover:text-[var(--st-text)] hover:bg-[var(--st-elevated)] cursor-pointer studio-focus"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {error ? (
            <div
              role="alert"
              className="p-3 rounded-lg border text-xs font-medium"
              style={{
                borderColor: 'color-mix(in srgb, var(--st-danger) 40%, transparent)',
                color: 'var(--st-danger)',
              }}
            >
              {error}
            </div>
          ) : null}

          {/* 1. General Information */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">1. General Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-title" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Project Title *
                </label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => updateField('title', e.target.value)}
                  placeholder="e.g., JioFiberCLI…"
                  className="studio-input w-full px-3"
                />
              </div>
              <div>
                <label htmlFor="proj-category" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Category
                </label>
                <select
                  id="proj-category"
                  value={formData.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="studio-input w-full px-3"
                >
                  {!CATEGORIES.includes(formData.category) ? (
                    <option value={formData.category}>{formData.category}</option>
                  ) : null}
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-slug" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  URL Slug
                </label>
                <input
                  id="proj-slug"
                  type="text"
                  value={formData.slug}
                  onChange={(e) => updateField('slug', e.target.value)}
                  placeholder="auto-generated-from-title…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
              <div>
                <label htmlFor="proj-status" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Lifecycle Stage
                </label>
                <input
                  id="proj-status"
                  type="text"
                  value={formData.status}
                  onChange={(e) => updateField('status', e.target.value)}
                  placeholder="Production, Beta, Archived…"
                  className="studio-input w-full px-3"
                />
              </div>
            </div>
            <div>
              <label htmlFor="proj-desc" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Summary Description
              </label>
              <textarea
                id="proj-desc"
                rows={2}
                value={formData.description}
                onChange={(e) => updateField('description', e.target.value)}
                placeholder="Concise summary shown on portfolio cards…"
                className="studio-input w-full p-3"
              />
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          {/* 2. Repository & Live Links */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">2. Repository &amp; Live Links</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="proj-gh" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  GitHub Repository URL
                </label>
                <input
                  id="proj-gh"
                  type="url"
                  value={formData.github_url}
                  onChange={(e) => updateField('github_url', e.target.value)}
                  placeholder="https://github.com/…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
              <div>
                <label htmlFor="proj-live" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Live Demo URL
                </label>
                <input
                  id="proj-live"
                  type="url"
                  value={formData.live_url}
                  onChange={(e) => updateField('live_url', e.target.value)}
                  placeholder="https://…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          {/* 3. Technologies */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">3. Technologies</h3>
            <div>
              <label htmlFor="proj-tags" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Tech Stack Tags (comma-separated)
              </label>
              <input
                id="proj-tags"
                type="text"
                value={formData.tags}
                onChange={(e) => updateField('tags', e.target.value)}
                placeholder="React, TypeScript, Node.js, MongoDB…"
                className="studio-input w-full px-3"
              />
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          {/* 4. Images & Media */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">4. Images &amp; Media</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
              <div className="sm:col-span-2">
                <label htmlFor="proj-cover" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Cover Image Path or URL
                </label>
                <input
                  id="proj-cover"
                  type="text"
                  value={formData.cover_image}
                  onChange={(e) => updateField('cover_image', e.target.value)}
                  placeholder="/projects/example.webp…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
                <p className="text-xs text-[var(--st-text-muted)] mt-1.5">
                  Use a path from Media Library (e.g. /projects/…) or an external HTTPS image URL.
                </p>
              </div>
              <div className="h-24 rounded-xl border border-[var(--st-border)] bg-[var(--st-elevated)] overflow-hidden flex items-center justify-center">
                {formData.cover_image ? (
                  <img
                    src={formData.cover_image}
                    alt={formData.title || 'Project cover preview'}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1 text-[var(--st-text-muted)]">
                    <ImageOff className="w-4 h-4" aria-hidden="true" />
                    <span className="text-[11px]">No preview</span>
                  </div>
                )}
              </div>
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          {/* 5. Case Study */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">5. Case Study</h3>
            <div>
              <label htmlFor="proj-content" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Architecture &amp; Implementation Notes (Markdown)
              </label>
              <textarea
                id="proj-content"
                rows={4}
                value={formData.content}
                onChange={(e) => updateField('content', e.target.value)}
                placeholder="Describe problem statement, system architecture, and outcomes…"
                className="studio-input w-full p-3"
              />
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          {/* 6. Publishing Settings */}
          <section className="space-y-3">
            <h3 className="text-sm font-semibold text-[var(--st-text)]">6. Publishing Settings</h3>
            <div className="flex flex-wrap items-center gap-6">
              <label className="inline-flex items-center gap-2 text-sm text-[var(--st-text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.published}
                  onChange={(e) => updateField('published', e.target.checked)}
                />
                <span>Published on public portfolio</span>
              </label>
              <label className="inline-flex items-center gap-2 text-sm text-[var(--st-text)] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => updateField('featured', e.target.checked)}
                />
                <span>Featured project</span>
              </label>
            </div>
          </section>
        </div>

        {/* Sticky Footer */}
        <div className="px-6 py-3.5 border-t border-[var(--st-border)] bg-[var(--st-sidebar)] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            {formData.live_url ? (
              <a
                href={formData.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--st-accent)] hover:underline"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Preview Live URL</span>
              </a>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" onClick={handleRequestClose}>
              Cancel
            </Button>
            <Button
              variant="secondary"
              loading={saving}
              onClick={() => submitWithPublish(false)}
            >
              Save Draft
            </Button>
            <Button
              variant="primary"
              loading={saving}
              onClick={() => submitWithPublish(true)}
            >
              <Save className="w-3.5 h-3.5" aria-hidden="true" />
              {isEditing ? 'Save & Publish' : 'Publish Project'}
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
