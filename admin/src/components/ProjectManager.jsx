import React, { useState } from 'react';
import { 
  Plus, Search, ArrowUp, ArrowDown, Eye, Edit3, Trash2, Globe, Lock, 
  Sparkles, Star, ExternalLink, RefreshCw, CheckSquare, Square, Layers, ShieldCheck 
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { refreshRepoTelemetry } from '../services/api';

export default function ProjectManager({
  projects,
  onTogglePublish,
  onToggleFeature,
  onMoveProject,
  onEditProject,
  onDeleteProject,
  onCreateProject,
  onRefresh
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [bulkLoading, setBulkLoading] = useState(false);
  const [refreshingId, setRefreshingId] = useState(null);

  const categories = ['ALL', ...new Set(projects.map(p => p.category).filter(Boolean))];

  const filtered = projects.filter(p => {
    const matchesSearch = 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.tags || []).some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = 
      statusFilter === 'ALL' ||
      (statusFilter === 'PUBLISHED' && p.published) ||
      (statusFilter === 'DRAFT' && !p.published) ||
      (statusFilter === 'FEATURED' && p.featured);

    const matchesCategory = 
      categoryFilter === 'ALL' || p.category === categoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  const toggleSelect = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const toggleSelectAll = () => {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map(p => p.id)));
    }
  };

  const handleBulkPublish = async (shouldPublish) => {
    setBulkLoading(true);
    for (const id of selectedIds) {
      const p = projects.find(item => item.id === id);
      if (p && p.published !== shouldPublish) {
        await onTogglePublish(id, p.published);
      }
    }
    setBulkLoading(false);
    setSelectedIds(new Set());
  };

  const handleBulkDelete = async () => {
    if (!window.confirm(`Permanently delete ${selectedIds.size} selected projects?`)) return;
    setBulkLoading(true);
    for (const id of selectedIds) {
      const p = projects.find(item => item.id === id);
      if (p) {
        await onDeleteProject(id, p.title);
      }
    }
    setBulkLoading(false);
    setSelectedIds(new Set());
  };

  const handleRefreshTelemetry = async (id) => {
    setRefreshingId(id);
    try {
      await refreshRepoTelemetry(id);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Telemetry refresh failed: ' + err.message);
    } finally {
      setRefreshingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search projects by title, stack, or keywords..."
            className="input input-bordered w-full pl-10 text-xs font-sans bg-base-200"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="select select-bordered text-xs font-mono bg-base-200"
          >
            <option value="ALL">All Visibility</option>
            <option value="PUBLISHED">Published Only (Live)</option>
            <option value="DRAFT">Drafts (Unpublished)</option>
            <option value="FEATURED">Featured Spotlight</option>
          </select>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="select select-bordered text-xs font-mono bg-base-200"
          >
            {categories.map(c => (
              <option key={c} value={c}>{c === 'ALL' ? 'All Domains' : c}</option>
            ))}
          </select>

          <button
            onClick={onCreateProject}
            className="btn btn-sm btn-primary text-black font-semibold text-xs gap-1.5 font-mono shadow-sm"
          >
            <Plus size={15} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Bulk Action Controls Bar */}
      {selectedIds.size > 0 && (
        <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/30 flex flex-wrap items-center justify-between gap-3 font-mono text-xs animate-fade-in">
          <div className="flex items-center gap-2">
            <span className="font-bold text-primary">{selectedIds.size}</span>
            <span className="text-base-content/70">projects selected</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkPublish(true)}
              disabled={bulkLoading}
              className="btn btn-xs btn-success text-black font-bold font-mono"
            >
              Publish Selected
            </button>
            <button
              onClick={() => handleBulkPublish(false)}
              disabled={bulkLoading}
              className="btn btn-xs btn-ghost text-warning border border-warning/40 font-mono"
            >
              Unpublish (Draft)
            </button>
            <button
              onClick={handleBulkDelete}
              disabled={bulkLoading}
              className="btn btn-xs btn-error text-white font-mono"
            >
              Delete Selected
            </button>
          </div>
        </div>
      )}

      {/* Projects Table */}
      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-xs">
            <thead className="bg-base-300/60 font-mono text-[11px] uppercase text-base-content/70">
              <tr>
                <th className="w-10 text-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.size === filtered.length && filtered.length > 0}
                    onChange={toggleSelectAll}
                    className="checkbox checkbox-xs checkbox-primary"
                  />
                </th>
                <th className="w-14 text-center">Rank</th>
                <th>Project & Architecture</th>
                <th>Domain</th>
                <th>Featured</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((project, idx) => {
                const isSelected = selectedIds.has(project.id);
                const isRefreshing = refreshingId === project.id;

                return (
                  <tr key={project.id} className={`hover:bg-base-300/40 transition-colors ${isSelected ? 'bg-primary/5' : ''}`}>
                    {/* Bulk checkbox */}
                    <td className="text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => toggleSelect(project.id)}
                        className="checkbox checkbox-xs checkbox-primary"
                      />
                    </td>

                    {/* Order / Reorder */}
                    <td className="text-center font-mono">
                      <div className="flex flex-col items-center gap-0.5">
                        <button
                          onClick={() => onMoveProject(project.id, 'UP')}
                          disabled={idx === 0}
                          title="Promote Up"
                          className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-primary disabled:opacity-20"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <span className="font-bold text-[11px] text-base-content/80">
                          {project.order_index}
                        </span>
                        <button
                          onClick={() => onMoveProject(project.id, 'DOWN')}
                          disabled={idx === filtered.length - 1}
                          title="Demote Down"
                          className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-primary disabled:opacity-20"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </div>
                    </td>

                    {/* Info */}
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="mask mask-squircle h-11 w-11 bg-base-300">
                            <img
                              src={project.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80'}
                              alt={project.title}
                              className="object-cover"
                            />
                          </div>
                        </div>
                        <div>
                          <div className="font-bold text-sm text-base-content flex items-center gap-2">
                            <span>{project.title}</span>
                            {project.github_url && (
                              <a href={project.github_url} target="_blank" rel="noreferrer" className="text-base-content/40 hover:text-primary">
                                <GithubIcon size={13} />
                              </a>
                            )}
                            {project.live_url && (
                              <a href={project.live_url} target="_blank" rel="noreferrer" className="text-base-content/40 hover:text-primary">
                                <ExternalLink size={13} />
                              </a>
                            )}
                          </div>
                          <div className="text-xs text-base-content/60 max-w-sm truncate mt-0.5">
                            {project.description}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {project.is_demo ? (
                              <span className="badge badge-xs badge-warning font-mono">Sample Demo</span>
                            ) : null}
                            {(project.tags || []).slice(0, 3).map((tag, i) => (
                              <span key={i} className="badge badge-xs font-mono bg-base-300 text-base-content/70">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Domain */}
                    <td className="font-mono text-xs text-base-content/70">
                      <span className="badge badge-sm badge-outline font-mono">
                        {project.category}
                      </span>
                    </td>

                    {/* Featured */}
                    <td>
                      <button
                        onClick={() => onToggleFeature(project.id, project.featured)}
                        className={`btn btn-xs font-mono ${
                          project.featured 
                            ? 'btn-warning text-black font-semibold' 
                            : 'btn-ghost text-base-content/40 hover:text-warning'
                        }`}
                      >
                        <Star size={11} className={project.featured ? 'fill-current' : ''} />
                        <span>{project.featured ? 'Featured' : 'Standard'}</span>
                      </button>
                    </td>

                    {/* Published */}
                    <td>
                      <button
                        onClick={() => onTogglePublish(project.id, project.published)}
                        className={`btn btn-xs font-mono gap-1.5 ${
                          project.published 
                            ? 'btn-success text-black font-bold' 
                            : 'btn-outline btn-error text-error'
                        }`}
                        title={project.published ? 'Visible on Port 5173' : 'Hidden from public'}
                      >
                        {project.published ? <Globe size={11} /> : <Lock size={11} />}
                        <span>{project.published ? 'Published' : 'Draft'}</span>
                      </button>
                    </td>

                    {/* Actions */}
                    <td className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {project.github_url && (
                          <button
                            onClick={() => handleRefreshTelemetry(project.id)}
                            disabled={isRefreshing}
                            className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-primary"
                            title="Refresh GitHub Stars & Forks (preserves custom content)"
                          >
                            <RefreshCw size={13} className={isRefreshing ? 'animate-spin' : ''} />
                          </button>
                        )}
                        <button
                          onClick={() => onEditProject(project)}
                          className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-primary"
                          title="Edit Project"
                        >
                          <Edit3 size={13} />
                        </button>
                        <button
                          onClick={() => onDeleteProject(project.id, project.title)}
                          className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-error"
                          title="Delete Project"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-base-content/50 font-mono">
                    No matching projects found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
