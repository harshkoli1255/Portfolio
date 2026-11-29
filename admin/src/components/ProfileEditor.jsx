import React, { useState, useEffect } from 'react';
import { Save, Mail, MapPin, CheckCircle2, AlertCircle, Globe, User } from 'lucide-react';
import { updateProfile } from '../services/api';
import { PageHeader, Button, StatusBadge } from './ui/StudioPrimitives';

export default function ProfileEditor({ initialProfile, onSaveSuccess }) {
  const [formData, setFormData] = useState({
    name: '',
    title: '',
    tagline: '',
    bio: '',
    location: '',
    email: '',
    github: '',
    twitter: '',
    linkedin: '',
    status: '',
    avatar_url: '',
    resume_url: '',
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [previewMode, setPreviewMode] = useState('quickview'); // quickview | town

  useEffect(() => {
    if (initialProfile) {
      setFormData({
        name: initialProfile.name || '',
        title: initialProfile.title || '',
        tagline: initialProfile.tagline || '',
        bio: initialProfile.bio || '',
        location: initialProfile.location || '',
        email: initialProfile.email || '',
        github: initialProfile.github || '',
        twitter: initialProfile.twitter || '',
        linkedin: initialProfile.linkedin || '',
        status: initialProfile.status || '',
        avatar_url: initialProfile.avatar_url || '',
        resume_url: initialProfile.resume_url || '',
      });
    }
  }, [initialProfile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError('');
    try {
      await updateProfile(formData);
      setSaved(true);
      onSaveSuccess?.();
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile & About"
        description="Manage your public identity, availability badge, biography, and contact links."
        actions={
          <Button type="submit" form="profile-editor-form" variant="primary" loading={saving}>
            <Save className="w-4 h-4" aria-hidden="true" />
            Save Profile
          </Button>
        }
      />

      {saved ? (
        <div
          role="status"
          className="p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2"
          style={{
            borderColor: 'color-mix(in srgb, var(--st-success) 40%, transparent)',
            color: 'var(--st-success)',
            backgroundColor: 'color-mix(in srgb, var(--st-success) 10%, transparent)',
          }}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Profile updated and synced with the public portfolio.</span>
        </div>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="p-3.5 rounded-xl border text-xs font-medium flex items-center gap-2"
          style={{
            borderColor: 'color-mix(in srgb, var(--st-danger) 40%, transparent)',
            color: 'var(--st-danger)',
          }}
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left: Editor Form */}
        <form
          id="profile-editor-form"
          onSubmit={handleSubmit}
          className="xl:col-span-7 studio-card p-6 space-y-6"
        >
          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-[var(--st-text)]">Identity &amp; Headline</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-name" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Full Name *
                </label>
                <input
                  id="prof-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Harsh Koli…"
                  className="studio-input w-full px-3"
                />
              </div>
              <div>
                <label htmlFor="prof-title" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Professional Title *
                </label>
                <input
                  id="prof-title"
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Software & AI Engineer…"
                  className="studio-input w-full px-3"
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-status" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Homepage Availability Badge
              </label>
              <input
                id="prof-status"
                type="text"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                placeholder="Open to Software & AI Engineering Roles…"
                className="studio-input w-full px-3"
              />
            </div>

            <div>
              <label htmlFor="prof-tagline" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Hero Tagline
              </label>
              <input
                id="prof-tagline"
                type="text"
                value={formData.tagline}
                onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                placeholder="Building resilient systems and interactive web experiences…"
                className="studio-input w-full px-3"
              />
            </div>

            <div>
              <label htmlFor="prof-bio" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Biography
              </label>
              <textarea
                id="prof-bio"
                rows={4}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Write a concise overview of your engineering background and focus…"
                className="studio-input w-full p-3 leading-relaxed"
              />
            </div>
          </section>

          <hr className="border-[var(--st-border)]" />

          <section className="space-y-4">
            <h2 className="text-sm font-semibold text-[var(--st-text)]">Contact &amp; Social Links</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="prof-email" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Public Email *
                </label>
                <input
                  id="prof-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="harshkoli1255@gmail.com"
                  className="studio-input w-full px-3"
                  spellCheck={false}
                />
              </div>
              <div>
                <label htmlFor="prof-location" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Location
                </label>
                <input
                  id="prof-location"
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="India"
                  className="studio-input w-full px-3"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="prof-gh" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  GitHub URL
                </label>
                <input
                  id="prof-gh"
                  type="url"
                  value={formData.github}
                  onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                  placeholder="https://github.com/…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
              <div>
                <label htmlFor="prof-li" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  LinkedIn URL
                </label>
                <input
                  id="prof-li"
                  type="url"
                  value={formData.linkedin}
                  onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                  placeholder="https://linkedin.com/in/…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
              <div>
                <label htmlFor="prof-x" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                  Twitter / X URL
                </label>
                <input
                  id="prof-x"
                  type="url"
                  value={formData.twitter}
                  onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                  placeholder="https://x.com/…"
                  className="studio-input w-full px-3 font-mono text-xs"
                  spellCheck={false}
                />
              </div>
            </div>

            <div>
              <label htmlFor="prof-avatar" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                Avatar Image URL
              </label>
              <input
                id="prof-avatar"
                type="text"
                value={formData.avatar_url}
                onChange={(e) => setFormData({ ...formData, avatar_url: e.target.value })}
                placeholder="/brand-logo.png or https://…"
                className="studio-input w-full px-3 font-mono text-xs"
                spellCheck={false}
              />
            </div>
          </section>
        </form>

        {/* Right: Live Preview */}
        <aside className="xl:col-span-5 studio-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-[var(--st-text)]">Live Portfolio Preview</h2>
            <div className="inline-flex rounded-lg border border-[var(--st-border)] bg-[var(--st-input)] p-0.5">
              <button
                type="button"
                onClick={() => setPreviewMode('quickview')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  previewMode === 'quickview'
                    ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                    : 'text-[var(--st-text-muted)]'
                }`}
              >
                Quick View
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('town')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer ${
                  previewMode === 'town'
                    ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                    : 'text-[var(--st-text-muted)]'
                }`}
              >
                Explore Town
              </button>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--st-border)] bg-[var(--st-sidebar)] p-5 space-y-4">
            <div className="flex items-center gap-3.5">
              {formData.avatar_url ? (
                <img
                  src={formData.avatar_url}
                  alt={formData.name || 'Profile avatar'}
                  className="w-12 h-12 rounded-xl object-cover border border-[var(--st-border)]"
                />
              ) : (
                <div className="w-12 h-12 rounded-xl bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center text-[var(--st-text-muted)]">
                  <User className="w-5 h-5" />
                </div>
              )}
              <div className="min-w-0">
                <h3 className="text-base font-semibold text-[var(--st-text)] truncate">
                  {formData.name || 'Your Name'}
                </h3>
                <p className="text-xs text-[var(--st-text-secondary)] truncate">
                  {formData.title || 'Professional Title'}
                </p>
              </div>
            </div>

            {formData.status ? (
              <StatusBadge tone="success" dot>
                {formData.status}
              </StatusBadge>
            ) : null}

            <p className="text-sm font-medium text-[var(--st-text)] leading-snug">
              {formData.tagline || 'Your hero tagline will appear here.'}
            </p>

            <p className="text-xs text-[var(--st-text-secondary)] leading-relaxed whitespace-pre-line">
              {formData.bio || 'Your extended biography will appear here in the About section.'}
            </p>

            <div className="pt-3 border-t border-[var(--st-border)] flex flex-wrap items-center gap-4 text-xs text-[var(--st-text-muted)]">
              {formData.location ? (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  {formData.location}
                </span>
              ) : null}
              {formData.email ? (
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  {formData.email}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1 ml-auto text-[var(--st-accent)]">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                {previewMode === 'quickview' ? 'Quick View Card' : 'Town Billboard'}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
