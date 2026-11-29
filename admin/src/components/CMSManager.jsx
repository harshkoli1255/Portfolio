import React, { useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Award,
  GraduationCap,
  Trophy,
  BookmarkCheck,
  Cpu,
  Briefcase,
  ExternalLink,
  X,
} from 'lucide-react';
import { createCMSItem, updateCMSItem, deleteCMSItem } from '../services/api';
import {
  PageHeader,
  Button,
  SearchInput,
  StatusBadge,
  EmptyState,
} from './ui/StudioPrimitives';

const JOURNEY_SECTIONS = [
  { id: 'experiences', label: 'Experience', icon: Briefcase },
  { id: 'education', label: 'Education', icon: GraduationCap },
  { id: 'achievements', label: 'Awards', icon: Award },
  { id: 'hackathons', label: 'Hackathons', icon: Trophy },
  { id: 'certifications', label: 'Certifications', icon: BookmarkCheck },
];

export default function CMSManager({ contentData, onRefresh, initialSection = 'skills' }) {
  const isSkillsView = initialSection === 'skills';
  const [activeSection, setActiveSection] = useState(
    isSkillsView ? 'skills' : initialSection === 'journey' ? 'experiences' : initialSection
  );

  useEffect(() => {
    if (initialSection === 'skills') {
      setActiveSection('skills');
    } else if (initialSection === 'journey') {
      setActiveSection((prev) =>
        prev === 'skills' ? 'experiences' : prev
      );
    } else if (initialSection) {
      setActiveSection(initialSection);
    }
  }, [initialSection]);

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [modalItem, setModalItem] = useState(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({});

  const skillsList = contentData?.skills || [];
  const skillCategories = useMemo(
    () => ['ALL', ...new Set(skillsList.map((s) => s.category).filter(Boolean))],
    [skillsList]
  );

  const currentList = useMemo(() => {
    const raw = contentData?.[activeSection] || [];
    const q = searchTerm.trim().toLowerCase();
    return raw.filter((item) => {
      if (isSkillsView && categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        item.name,
        item.category,
        item.role,
        item.company,
        item.degree,
        item.institution,
        item.title,
        item.organization,
        item.project_name,
        item.hackathon,
        item.issuer,
        item.description,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [contentData, activeSection, searchTerm, isSkillsView, categoryFilter]);

  const handleOpenAdd = () => {
    setIsNew(true);
    let defaults = {};
    if (activeSection === 'skills') {
      defaults = { name: '', category: 'Frontend & Creative', level: 90 };
    } else if (activeSection === 'experiences') {
      defaults = { role: '', company: '', period: '', description: '' };
    } else if (activeSection === 'education') {
      defaults = { degree: '', institution: '', period: '', description: '' };
    } else if (activeSection === 'achievements') {
      defaults = { title: '', organization: '', date: '', description: '', proof_url: '' };
    } else if (activeSection === 'hackathons') {
      defaults = { project_name: '', hackathon: '', award: '', date: '', link: '', description: '' };
    } else if (activeSection === 'certifications') {
      defaults = { name: '', issuer: '', issue_date: '', credential_id: '', credential_url: '' };
    }
    setFormData(defaults);
    setModalItem({});
  };

  const handleOpenEdit = (item) => {
    setIsNew(false);
    setFormData({ ...item });
    setModalItem(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (isNew) {
        await createCMSItem(activeSection, formData);
      } else {
        await updateCMSItem(activeSection, modalItem.id, formData);
      }
      setModalItem(null);
      onRefresh?.();
    } catch (err) {
      alert('Save failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await deleteCMSItem(activeSection, id);
      onRefresh?.();
    } catch (err) {
      alert('Delete failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={isSkillsView ? 'Skills' : 'My Journey'}
        description={
          isSkillsView
            ? 'Organize technologies and categories displayed in your Interactive Technology Directory.'
            : 'Manage your education, experience, awards, hackathons, and certifications.'
        }
        actions={
          <Button variant="primary" size="md" onClick={handleOpenAdd}>
            <Plus className="w-4 h-4" aria-hidden="true" />
            {isSkillsView ? 'Add Technology' : 'Add Milestone'}
          </Button>
        }
      />

      {!isSkillsView ? (
        <div className="flex flex-wrap items-center gap-2 border-b border-[var(--st-border)] pb-3">
          {JOURNEY_SECTIONS.map((sec) => {
            const Icon = sec.icon;
            const active = activeSection === sec.id;
            const count = (contentData?.[sec.id] || []).length;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  setActiveSection(sec.id);
                  setSearchTerm('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors studio-focus ${
                  active
                    ? 'bg-[var(--st-accent-soft)] text-[var(--st-accent)] border border-[var(--st-accent)]/35'
                    : 'text-[var(--st-text-secondary)] hover:bg-[var(--st-elevated)] border border-transparent'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{sec.label}</span>
                <span className="text-[11px] opacity-75 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      ) : null}

      {/* Filter Bar */}
      <div className="studio-card p-3.5 flex flex-col sm:flex-row sm:items-center gap-3">
        <SearchInput
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onClear={() => setSearchTerm('')}
          placeholder={isSkillsView ? 'Search technologies…' : 'Search milestones…'}
          ariaLabel={isSkillsView ? 'Search technologies' : 'Search milestones'}
          className="flex-1 min-w-0"
        />
        {isSkillsView ? (
          <select
            aria-label="Filter by technology category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="studio-input px-3 h-9 text-xs"
          >
            {skillCategories.map((c) => (
              <option key={c} value={c}>
                {c === 'ALL' ? 'All Categories' : c}
              </option>
            ))}
          </select>
        ) : null}
      </div>

      {/* Cards Grid */}
      {currentList.length === 0 ? (
        <EmptyState
          icon={isSkillsView ? Cpu : Award}
          title={isSkillsView ? 'No technologies found' : 'No milestones in this category'}
          description={
            isSkillsView
              ? 'Add a technology or clear your active filter.'
              : 'Add a verified milestone, degree, award, or certification.'
          }
          action={
            <Button variant="secondary" size="sm" onClick={handleOpenAdd}>
              {isSkillsView ? 'Add Technology' : 'Add Milestone'}
            </Button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentList.map((item) => {
            const title =
              item.name || item.role || item.degree || item.title || item.project_name || 'Untitled';
            const subtitle =
              item.category ||
              item.company ||
              item.institution ||
              item.organization ||
              item.hackathon ||
              item.issuer ||
              '';
            const dateLabel = item.period || item.date || item.issue_date || '';
            const link = item.proof_url || item.link || item.credential_url || '';

            return (
              <div
                key={item.id}
                className="studio-card p-4 flex flex-col justify-between gap-3 hover:border-[var(--st-border-hover)] transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[var(--st-text)] leading-snug">
                      {title}
                    </h3>
                    {item.is_demo ? <StatusBadge tone="warning">Sample</StatusBadge> : null}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--st-text-muted)]">
                    {subtitle ? <span>{subtitle}</span> : null}
                    {subtitle && dateLabel ? <span>·</span> : null}
                    {dateLabel ? <span className="tabular-nums">{dateLabel}</span> : null}
                  </div>
                  {item.description ? (
                    <p className="text-xs text-[var(--st-text-secondary)] leading-relaxed line-clamp-2 pt-1">
                      {item.description}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[var(--st-border)]">
                  <div>
                    {link ? (
                      <a
                        href={link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-[var(--st-accent)] hover:underline"
                      >
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>View Credential</span>
                      </a>
                    ) : (
                      <span className="text-xs text-[var(--st-text-muted)]">
                        {isSkillsView ? 'Active in directory' : 'Recorded'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(item)}
                      aria-label={`Edit ${title}`}
                      className="p-1.5 rounded-lg text-[var(--st-text-secondary)] hover:text-[var(--st-text)] hover:bg-[var(--st-elevated)] cursor-pointer studio-focus"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, title)}
                      aria-label={`Delete ${title}`}
                      className="p-1.5 rounded-lg text-[var(--st-text-muted)] hover:text-[var(--st-danger)] hover:bg-[var(--st-elevated)] cursor-pointer studio-focus"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal */}
      {modalItem ? (
        <div
          className="modal"
          role="dialog"
          aria-modal="true"
          aria-label={isNew ? 'Add Record' : 'Edit Record'}
        >
          <div className="modal-box">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--st-border)]">
              <h2 className="text-base font-semibold text-[var(--st-text)]">
                {isNew ? (isSkillsView ? 'Add Technology' : 'Add Milestone') : 'Edit Record'}
              </h2>
              <button
                type="button"
                onClick={() => setModalItem(null)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-[var(--st-text-muted)] hover:text-[var(--st-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-4">
              {activeSection === 'skills' ? (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                      Technology Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g., React, Python, PostgreSQL…"
                      className="studio-input w-full px-3"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                      Category *
                    </label>
                    <input
                      required
                      type="text"
                      value={formData.category || ''}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      placeholder="Frontend & Creative, Backend & Systems…"
                      className="studio-input w-full px-3"
                    />
                  </div>
                </>
              ) : null}

              {activeSection === 'experiences' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Role *</label>
                      <input required type="text" value={formData.role || ''} onChange={(e) => setFormData({ ...formData, role: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Company *</label>
                      <input required type="text" value={formData.company || ''} onChange={(e) => setFormData({ ...formData, company: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Period</label>
                    <input type="text" value={formData.period || ''} onChange={(e) => setFormData({ ...formData, period: e.target.value })} placeholder="2024 – Present" className="studio-input w-full px-3" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Description</label>
                    <textarea rows={3} value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="studio-input w-full p-3" />
                  </div>
                </>
              ) : null}

              {activeSection === 'education' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Degree / Program *</label>
                      <input required type="text" value={formData.degree || ''} onChange={(e) => setFormData({ ...formData, degree: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Institution *</label>
                      <input required type="text" value={formData.institution || ''} onChange={(e) => setFormData({ ...formData, institution: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Period</label>
                    <input type="text" value={formData.period || ''} onChange={(e) => setFormData({ ...formData, period: e.target.value })} className="studio-input w-full px-3" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Notes</label>
                    <textarea rows={3} value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="studio-input w-full p-3" />
                  </div>
                </>
              ) : null}

              {activeSection === 'achievements' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Award Title *</label>
                      <input required type="text" value={formData.title || ''} onChange={(e) => setFormData({ ...formData, title: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Organization</label>
                      <input type="text" value={formData.organization || ''} onChange={(e) => setFormData({ ...formData, organization: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Date</label>
                      <input type="text" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Proof URL</label>
                      <input type="url" value={formData.proof_url || ''} onChange={(e) => setFormData({ ...formData, proof_url: e.target.value })} className="studio-input w-full px-3 font-mono text-xs" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Description</label>
                    <textarea rows={3} value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="studio-input w-full p-3" />
                  </div>
                </>
              ) : null}

              {activeSection === 'hackathons' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Project Name *</label>
                      <input required type="text" value={formData.project_name || ''} onChange={(e) => setFormData({ ...formData, project_name: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Hackathon *</label>
                      <input required type="text" value={formData.hackathon || ''} onChange={(e) => setFormData({ ...formData, hackathon: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Award / Placement</label>
                      <input type="text" value={formData.award || ''} onChange={(e) => setFormData({ ...formData, award: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Date</label>
                      <input type="text" value={formData.date || ''} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Link</label>
                      <input type="url" value={formData.link || ''} onChange={(e) => setFormData({ ...formData, link: e.target.value })} className="studio-input w-full px-3 font-mono text-xs" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Description</label>
                    <textarea rows={3} value={formData.description || ''} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="studio-input w-full p-3" />
                  </div>
                </>
              ) : null}

              {activeSection === 'certifications' ? (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Certification Name *</label>
                      <input required type="text" value={formData.name || ''} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Issuer *</label>
                      <input required type="text" value={formData.issuer || ''} onChange={(e) => setFormData({ ...formData, issuer: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Issue Date</label>
                      <input type="text" value={formData.issue_date || ''} onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })} className="studio-input w-full px-3" />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">Credential URL</label>
                      <input type="url" value={formData.credential_url || ''} onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })} className="studio-input w-full px-3 font-mono text-xs" />
                    </div>
                  </div>
                </>
              ) : null}

              <div className="flex justify-end gap-2 pt-3 border-t border-[var(--st-border)]">
                <Button variant="ghost" onClick={() => setModalItem(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" loading={saving}>
                  Save Record
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
