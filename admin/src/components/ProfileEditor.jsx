import React, { useState, useEffect } from 'react';
import { Save, User, Globe, Mail, MapPin, CheckCircle2 } from 'lucide-react';
import { updateProfile } from '../services/api';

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
    resume_url: ''
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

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
        resume_url: initialProfile.resume_url || ''
      });
    }
  }, [initialProfile]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    try {
      await updateProfile(formData);
      setSaved(true);
      if (onSaveSuccess) onSaveSuccess();
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      alert('Failed to update profile: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-base-content">Developer Identity & Global Settings</h2>
        <p className="text-xs text-base-content/50 font-mono">
          Configures the live copy, contact channels, and status beacons across your public portfolio.
        </p>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-success/15 border border-success/40 text-success font-mono text-xs flex items-center gap-2">
          <CheckCircle2 size={16} />
          <span>Profile configuration successfully persisted to SQLite database!</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="admin-card p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">FULL NAME *</label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100"
            />
          </div>
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">PROFESSIONAL TITLE *</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100"
            />
          </div>
        </div>

        <div>
          <label className="label text-xs font-mono text-base-content/70 pb-1">AVAILABILITY STATUS BEACON</label>
          <input
            type="text"
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            placeholder="AVAILABLE FOR HIGH-IMPACT ARCHITECTURE"
            className="input input-bordered w-full text-sm bg-base-100 font-mono"
          />
        </div>

        <div>
          <label className="label text-xs font-mono text-base-content/70 pb-1">HERO TAGLINE</label>
          <input
            type="text"
            value={formData.tagline}
            onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
            className="input input-bordered w-full text-sm bg-base-100"
          />
        </div>

        <div>
          <label className="label text-xs font-mono text-base-content/70 pb-1">EXTENDED BIOGRAPHY</label>
          <textarea
            rows={3}
            value={formData.bio}
            onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            className="textarea textarea-bordered w-full text-sm bg-base-100"
          ></textarea>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">PRIMARY EMAIL *</label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100 font-mono"
            />
          </div>
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">LOCATIONS</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">GITHUB PROFILE URL</label>
            <input
              type="url"
              value={formData.github}
              onChange={(e) => setFormData({ ...formData, github: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100 font-mono"
            />
          </div>
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">TWITTER / X URL</label>
            <input
              type="url"
              value={formData.twitter}
              onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100 font-mono"
            />
          </div>
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">LINKEDIN URL</label>
            <input
              type="url"
              value={formData.linkedin}
              onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
              className="input input-bordered w-full text-sm bg-base-100 font-mono"
            />
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-white/10">
          <button
            type="submit"
            disabled={saving}
            className="btn btn-primary text-black font-semibold text-xs gap-1.5 font-mono shadow-sm"
          >
            {saving ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <>
                <Save size={15} />
                <span>Save Profile Settings</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
