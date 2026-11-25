import React, { useState, useEffect } from 'react';
import { X, Save, Image, Link, Tag, Layers, CheckCircle } from 'lucide-react';

export default function ProjectEditorModal({ project, onSave, onClose }) {
  const isEditing = Boolean(project?.id);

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
    status: 'Production'
  });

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
        status: project.metrics?.status || 'Production'
      });
    }
  }, [project]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const tagsArray = formData.tags
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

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
      published: formData.published ? 1 : 0,
      metrics: {
        stars: Number(formData.stars) || 0,
        performance: formData.performance,
        status: formData.status
      }
    };

    onSave(payload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
      <div className="bg-base-200 border border-white/10 rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-y-auto shadow-2xl p-6 sm:p-8 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
          <div>
            <h2 className="text-xl font-bold text-base-content">
              {isEditing ? `Edit Project: ${project.title}` : 'Create New Project'}
            </h2>
            <p className="text-xs text-base-content/50 font-mono">
              Changes reflect immediately on backend and public portfolio.
            </p>
          </div>
          <button onClick={onClose} className="btn btn-sm btn-circle btn-ghost">
            <X size={18} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="label text-xs font-mono text-base-content/70 pb-1">PROJECT TITLE *</label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Yugaantar Nexus"
                className="input input-bordered w-full text-sm bg-base-100"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">DOMAIN / CATEGORY</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="select select-bordered w-full text-sm bg-base-100 font-mono"
              >
                <option value="Full-Stack">Full-Stack</option>
                <option value="AI & Systems">AI & Systems</option>
                <option value="Creative Tech">Creative Tech</option>
                <option value="Backend & Systems">Backend & Systems</option>
                <option value="FinTech">FinTech</option>
                <option value="DevOps & Cloud">DevOps & Cloud</option>
              </select>
            </div>
          </div>

          {/* Slug & Tags */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">CUSTOM SLUG (OPTIONAL)</label>
              <input
                type="text"
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                placeholder="yugaantar-nexus"
                className="input input-bordered w-full text-sm bg-base-100 font-mono"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">TAGS (COMMA SEPARATED)</label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                placeholder="React 19, TypeScript, WebGPU, daisyUI"
                className="input input-bordered w-full text-sm bg-base-100 font-mono"
              />
            </div>
          </div>

          {/* URLs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">COVER IMAGE URL</label>
              <input
                type="url"
                value={formData.cover_image}
                onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                placeholder="https://images.unsplash.com/..."
                className="input input-bordered w-full text-sm bg-base-100 font-mono"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">GITHUB REPO URL</label>
              <input
                type="url"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                placeholder="https://github.com/..."
                className="input input-bordered w-full text-sm bg-base-100 font-mono"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">LIVE DEMO URL</label>
              <input
                type="url"
                value={formData.live_url}
                onChange={(e) => setFormData({ ...formData, live_url: e.target.value })}
                placeholder="https://project.mirai.dev"
                className="input input-bordered w-full text-sm bg-base-100 font-mono"
              />
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-base-100/60 border border-white/5">
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">STARS</label>
              <input
                type="number"
                value={formData.stars}
                onChange={(e) => setFormData({ ...formData, stars: e.target.value })}
                className="input input-bordered w-full text-sm bg-base-200 font-mono"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">PERFORMANCE SPEC</label>
              <input
                type="text"
                value={formData.performance}
                onChange={(e) => setFormData({ ...formData, performance: e.target.value })}
                placeholder="120 FPS / 50ms"
                className="input input-bordered w-full text-sm bg-base-200 font-mono"
              />
            </div>
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">STATUS</label>
              <input
                type="text"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                placeholder="Production / Active"
                className="input input-bordered w-full text-sm bg-base-200 font-mono"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">SHORT SUMMARY *</label>
            <textarea
              required
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="High-level architecture and mission description..."
              className="textarea textarea-bordered w-full text-sm bg-base-100"
            ></textarea>
          </div>

          {/* Long Content / Markdown */}
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">DEEP DIVE / TECHNICAL SPECIFICATION</label>
            <textarea
              rows={5}
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="### Architecture & Highlights&#10;- Sub-millisecond latency...&#10;- WebGPU rendering pipeline..."
              className="textarea textarea-bordered w-full text-sm bg-base-100 font-mono"
            ></textarea>
          </div>

          {/* Toggles */}
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <label className="cursor-pointer label gap-3">
              <input
                type="checkbox"
                checked={formData.published}
                onChange={(e) => setFormData({ ...formData, published: e.target.checked })}
                className="checkbox checkbox-success"
              />
              <span className="label-text font-bold text-sm">Publish on Public Portfolio (Port 5173)</span>
            </label>

            <label className="cursor-pointer label gap-3">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="checkbox checkbox-warning"
              />
              <span className="label-text font-bold text-sm">Feature on Showcase Spotlight</span>
            </label>
          </div>

          {/* Footer buttons */}
          <div className="pt-4 border-t border-white/10 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="btn btn-ghost text-xs font-mono">
              Cancel
            </button>
            <button type="submit" className="btn btn-primary text-black font-semibold text-xs gap-1.5 font-mono shadow-sm">
              <Save size={15} />
              <span>{isEditing ? 'Save Changes' : 'Create Project'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
