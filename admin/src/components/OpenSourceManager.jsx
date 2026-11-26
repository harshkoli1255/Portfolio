import React, { useState } from 'react';
import { 
  GitPullRequest, GitMerge, Plus, Search, ExternalLink, ArrowUp, ArrowDown, 
  Edit3, Trash2, Globe, Lock, Star, DownloadCloud, CheckSquare, Square, AlertCircle, CheckCircle2 
} from 'lucide-react';
import { 
  fetchGitHubPRs, importOpenSourcePRs, createOpenSourceContribution, 
  updateOpenSourceContribution, toggleOpenSourcePublish, toggleOpenSourceFeature, 
  reorderOpenSource, deleteOpenSourceContribution 
} from '../services/api';

export default function OpenSourceManager({ contributions = [], onRefresh, defaultUsername = 'harshkoli1255' }) {
  const [activeSubTab, setActiveSubTab] = useState('inventory'); // 'inventory' | 'import'
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // GitHub Import state
  const [username, setUsername] = useState(defaultUsername);
  const [fetchingPRs, setFetchingPRs] = useState(false);
  const [fetchedPRs, setFetchedPRs] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [publishImmediately, setPublishImmediately] = useState(false); // drafts by default
  const [importing, setImporting] = useState(false);
  const [importNotice, setImportNotice] = useState(null);

  // Edit / Create modal state
  const [editingPR, setEditingPR] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formState, setFormState] = useState({
    title: '', org: '', repo: '', pr_number: 1, pr_url: '', issue_url: '',
    language: 'TypeScript', description: '', date: '', status: 'merged',
    featured: false, published: true
  });

  // Filtered contributions
  const filtered = contributions.filter(c => {
    const matchesSearch = 
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.org.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.repo.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = 
      statusFilter === 'ALL' ||
      (statusFilter === 'MERGED' && c.status === 'merged') ||
      (statusFilter === 'PUBLISHED' && c.published) ||
      (statusFilter === 'DRAFT' && !c.published);

    return matchesSearch && matchesStatus;
  });

  const handleFetchPRs = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;

    setFetchingPRs(true);
    setImportNotice(null);
    try {
      const data = await fetchGitHubPRs(username.trim());
      setFetchedPRs(data);
      // Preselect unimported PRs
      const unimported = data.filter(d => !d.already_imported);
      setSelectedIds(new Set(unimported.slice(0, 5).map(p => p.github_pr_id)));
      setImportNotice({
        success: true,
        text: `Found ${data.length} pull requests authored by @${username}`
      });
    } catch (err) {
      setImportNotice({ success: false, text: err.message || 'Failed to fetch PRs' });
      setFetchedPRs([]);
    } finally {
      setFetchingPRs(false);
    }
  };

  const toggleSelectPR = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const handleImportPRs = async () => {
    const toImport = fetchedPRs.filter(p => selectedIds.has(p.github_pr_id));
    if (toImport.length === 0) {
      alert('Select at least one pull request to import.');
      return;
    }

    setImporting(true);
    try {
      const res = await importOpenSourcePRs(toImport, publishImmediately);
      setImportNotice({
        success: true,
        text: `Successfully imported ${res.importedCount} pull requests! (${res.skippedCount} duplicates skipped)`
      });
      setSelectedIds(new Set());
      if (onRefresh) onRefresh();
    } catch (err) {
      setImportNotice({ success: false, text: err.message });
    } finally {
      setImporting(false);
    }
  };

  const handleMovePR = async (id, direction) => {
    const idx = contributions.findIndex(c => c.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'UP' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= contributions.length) return;

    const next = [...contributions];
    const temp = next[idx];
    next[idx] = next[targetIdx];
    next[targetIdx] = temp;

    const payload = next.map((item, i) => ({ id: item.id, order_index: i + 1 }));
    try {
      await reorderOpenSource(payload);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Failed to reorder: ' + err.message);
    }
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    try {
      if (editingPR?.id) {
        await updateOpenSourceContribution(editingPR.id, formState);
      } else {
        await createOpenSourceContribution(formState);
      }
      setEditingPR(null);
      setIsCreating(false);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Operation failed: ' + err.message);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Header & Subtabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div>
          <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
            <GitPullRequest size={20} className="text-primary" />
            <span>Open Source Contributions & PR Management</span>
          </h2>
          <p className="text-xs text-base-content/50 font-mono mt-0.5">
            Manage upstream pull requests, ecosystem impact metrics, and organization affiliations.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <button
            onClick={() => setActiveSubTab('inventory')}
            className={`btn btn-sm ${activeSubTab === 'inventory' ? 'btn-primary text-black font-bold' : 'btn-ghost'}`}
          >
            Contributions List ({contributions.length})
          </button>
          <button
            onClick={() => setActiveSubTab('import')}
            className={`btn btn-sm ${activeSubTab === 'import' ? 'btn-primary text-black font-bold' : 'btn-ghost'}`}
          >
            <DownloadCloud size={14} /> Import from GitHub
          </button>
        </div>
      </div>

      {/* INVENTORY TAB */}
      {activeSubTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by PR title, org, or repository..."
                className="input input-bordered w-full pl-10 text-xs font-sans bg-base-200"
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="select select-bordered text-xs font-mono bg-base-200"
              >
                <option value="ALL">All Statuses</option>
                <option value="MERGED">Merged Only</option>
                <option value="PUBLISHED">Published Online</option>
                <option value="DRAFT">Drafts (Unpublished)</option>
              </select>

              <button
                onClick={() => {
                  setFormState({
                    title: '', org: '', repo: '', pr_number: 1, pr_url: '', issue_url: '',
                    language: 'TypeScript', description: '', date: new Date().toISOString().substring(0, 10),
                    status: 'merged', featured: false, published: true
                  });
                  setIsCreating(true);
                }}
                className="btn btn-sm btn-primary text-black font-semibold text-xs gap-1.5 font-mono"
              >
                <Plus size={15} /> Add Manual PR
              </button>
            </div>
          </div>

          {/* Contributions Table */}
          <div className="admin-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="table table-zebra w-full text-xs">
                <thead className="bg-base-300/60 font-mono text-[11px] uppercase text-base-content/70">
                  <tr>
                    <th className="w-14 text-center">Rank</th>
                    <th>Pull Request & Organization</th>
                    <th>Status</th>
                    <th>Language</th>
                    <th>Featured</th>
                    <th>Published</th>
                    <th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((pr, idx) => (
                    <tr key={pr.id} className="hover:bg-base-300/40 transition-colors">
                      {/* Reorder */}
                      <td className="text-center font-mono">
                        <div className="flex flex-col items-center gap-0.5">
                          <button
                            onClick={() => handleMovePR(pr.id, 'UP')}
                            disabled={idx === 0}
                            className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-primary disabled:opacity-20"
                          >
                            <ArrowUp size={12} />
                          </button>
                          <span className="font-bold text-[11px]">{pr.order_index}</span>
                          <button
                            onClick={() => handleMovePR(pr.id, 'DOWN')}
                            disabled={idx === filtered.length - 1}
                            className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-primary disabled:opacity-20"
                          >
                            <ArrowDown size={12} />
                          </button>
                        </div>
                      </td>

                      {/* Info */}
                      <td>
                        <div className="font-bold text-sm text-base-content flex items-center gap-1.5">
                          <span>{pr.title}</span>
                          <span className="font-mono text-xs text-base-content/40">#{pr.pr_number}</span>
                          <a href={pr.pr_url} target="_blank" rel="noreferrer" className="text-base-content/40 hover:text-primary">
                            <ExternalLink size={12} />
                          </a>
                        </div>
                        <div className="text-xs text-primary/80 font-mono mt-0.5">
                          @{pr.org}/{pr.repo}
                        </div>
                        {pr.description && (
                          <div className="text-xs text-base-content/60 line-clamp-1 mt-1">
                            {pr.description}
                          </div>
                        )}
                      </td>

                      {/* Status */}
                      <td>
                        <span className={`badge badge-xs font-mono uppercase ${
                          pr.status === 'merged' ? 'badge-success text-black font-bold' : 'badge-neutral'
                        }`}>
                          {pr.status}
                        </span>
                      </td>

                      {/* Language */}
                      <td className="font-mono text-[11px] text-base-content/70">
                        {pr.language}
                      </td>

                      {/* Featured */}
                      <td>
                        <button
                          onClick={async () => {
                            await toggleOpenSourceFeature(pr.id, pr.featured);
                            if (onRefresh) onRefresh();
                          }}
                          className={`btn btn-xs font-mono ${pr.featured ? 'btn-warning text-black font-bold' : 'btn-ghost text-base-content/40'}`}
                        >
                          <Star size={11} className={pr.featured ? 'fill-current' : ''} />
                          <span>{pr.featured ? 'Featured' : 'Standard'}</span>
                        </button>
                      </td>

                      {/* Published */}
                      <td>
                        <button
                          onClick={async () => {
                            await toggleOpenSourcePublish(pr.id, pr.published);
                            if (onRefresh) onRefresh();
                          }}
                          className={`btn btn-xs font-mono ${pr.published ? 'btn-success text-black font-bold' : 'btn-outline btn-error text-error'}`}
                        >
                          {pr.published ? <Globe size={11} /> : <Lock size={11} />}
                          <span>{pr.published ? 'Live' : 'Draft'}</span>
                        </button>
                      </td>

                      {/* Actions */}
                      <td className="text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => {
                              setFormState({
                                title: pr.title, org: pr.org, repo: pr.repo, pr_number: pr.pr_number,
                                pr_url: pr.pr_url, issue_url: pr.issue_url || '', language: pr.language || 'TypeScript',
                                description: pr.description || '', date: pr.date || '', status: pr.status || 'merged',
                                featured: Boolean(pr.featured), published: Boolean(pr.published)
                              });
                              setEditingPR(pr);
                            }}
                            className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-primary"
                          >
                            <Edit3 size={13} />
                          </button>
                          <button
                            onClick={async () => {
                              if (!window.confirm(`Delete contribution "${pr.title}"?`)) return;
                              await deleteOpenSourceContribution(pr.id);
                              if (onRefresh) onRefresh();
                            }}
                            className="btn btn-xs btn-ghost btn-square text-base-content/70 hover:text-error"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filtered.length === 0 && (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-base-content/50 font-mono">
                        No contributions cataloged yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* GITHUB IMPORT SUBTAB */}
      {activeSubTab === 'import' && (
        <div className="space-y-6">
          <form onSubmit={handleFetchPRs} className="admin-card p-6 flex flex-col sm:flex-row items-stretch sm:items-end gap-4">
            <div className="flex-1">
              <label className="label text-xs font-mono text-base-content/70 pb-1">
                GITHUB USERNAME (SEARCHES ALL PUBLIC PULL REQUESTS ACROSS ALL REPOS)
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. saadeghi"
                className="input input-bordered w-full text-sm font-mono bg-base-100"
              />
            </div>
            <button
              type="submit"
              disabled={fetchingPRs}
              className="btn btn-primary text-black font-semibold text-xs gap-2 font-mono"
            >
              {fetchingPRs ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : (
                <>
                  <Search size={14} />
                  <span>Fetch Upstream PRs</span>
                </>
              )}
            </button>
          </form>

          {importNotice && (
            <div className={`p-4 rounded-xl font-mono text-xs flex items-center gap-2 ${
              importNotice.success ? 'bg-success/15 border border-success/40 text-success' : 'bg-error/15 border border-error/40 text-error'
            }`}>
              {importNotice.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{importNotice.text}</span>
            </div>
          )}

          {fetchedPRs.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-base-200 border border-white/5 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <span className="text-base-content/70">
                    Selected PRs: <strong className="text-primary">{selectedIds.size}</strong> of {fetchedPRs.length}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <label className="cursor-pointer label gap-2 py-0">
                    <input
                      type="checkbox"
                      checked={publishImmediately}
                      onChange={(e) => setPublishImmediately(e.target.checked)}
                      className="checkbox checkbox-xs checkbox-success"
                    />
                    <span className="text-xs">Publish Immediately (otherwise saved as Draft)</span>
                  </label>

                  <button
                    onClick={handleImportPRs}
                    disabled={importing || selectedIds.size === 0}
                    className="btn btn-xs btn-primary text-black font-semibold gap-1.5 font-mono"
                  >
                    {importing ? <span className="loading loading-spinner loading-xs"></span> : <DownloadCloud size={13} />}
                    <span>Import Selected ({selectedIds.size})</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {fetchedPRs.map(pr => {
                  const isSelected = selectedIds.has(pr.github_pr_id);
                  const isAlreadyImported = pr.already_imported;

                  return (
                    <div
                      key={pr.github_pr_id}
                      onClick={() => !isAlreadyImported && toggleSelectPR(pr.github_pr_id)}
                      className={`admin-card p-5 border transition-all ${
                        isAlreadyImported 
                          ? 'opacity-50 cursor-not-allowed border-white/5 bg-base-300/30'
                          : isSelected 
                          ? 'border-primary/60 bg-primary/5 cursor-pointer shadow-sm' 
                          : 'border-white/5 hover:border-white/20 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={isSelected}
                            disabled={isAlreadyImported}
                            onChange={() => {}}
                            className="checkbox checkbox-xs checkbox-primary"
                          />
                          <h4 className="font-bold text-sm text-base-content line-clamp-1">
                            {pr.title}
                          </h4>
                        </div>
                        <span className="font-mono text-xs text-base-content/40">#{pr.pr_number}</span>
                      </div>

                      <div className="text-xs text-primary font-mono mb-2">
                        @{pr.org}/{pr.repo}
                      </div>

                      {pr.description && (
                        <p className="text-xs text-base-content/60 line-clamp-2 mb-3">
                          {pr.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between font-mono text-[11px] text-base-content/50 pt-2 border-t border-white/5">
                        <span className={`badge badge-xs uppercase ${pr.status === 'merged' ? 'badge-success text-black' : 'badge-neutral'}`}>
                          {pr.status}
                        </span>
                        {isAlreadyImported ? (
                          <span className="text-warning font-mono">Already Imported</span>
                        ) : (
                          <span>{pr.date}</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* CREATE / EDIT MODAL */}
      {(isCreating || editingPR) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-base-200 border border-white/10 rounded-2xl w-full max-w-xl shadow-2xl p-6 flex flex-col max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-base-content mb-4">
              {editingPR ? 'Edit Contribution Record' : 'Add Manual Open Source Contribution'}
            </h3>

            <form onSubmit={handleSaveModal} className="space-y-4">
              <div>
                <label className="label text-xs font-mono text-base-content/70 pb-1">PR TITLE *</label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="input input-bordered w-full text-sm bg-base-100"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label text-xs font-mono text-base-content/70 pb-1">ORGANIZATION / OWNER *</label>
                  <input
                    type="text"
                    required
                    value={formState.org}
                    onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                    placeholder="e.g. facebook"
                    className="input input-bordered w-full text-sm bg-base-100 font-mono"
                  />
                </div>
                <div>
                  <label className="label text-xs font-mono text-base-content/70 pb-1">REPOSITORY *</label>
                  <input
                    type="text"
                    required
                    value={formState.repo}
                    onChange={(e) => setFormState({ ...formState, repo: e.target.value })}
                    placeholder="e.g. react"
                    className="input input-bordered w-full text-sm bg-base-100 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label text-xs font-mono text-base-content/70 pb-1">PR NUMBER *</label>
                  <input
                    type="number"
                    required
                    value={formState.pr_number}
                    onChange={(e) => setFormState({ ...formState, pr_number: parseInt(e.target.value) || 1 })}
                    className="input input-bordered w-full text-sm bg-base-100 font-mono"
                  />
                </div>
                <div>
                  <label className="label text-xs font-mono text-base-content/70 pb-1">STATUS</label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="select select-bordered w-full text-sm bg-base-100 font-mono"
                  >
                    <option value="merged">Merged</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="label text-xs font-mono text-base-content/70 pb-1">PULL REQUEST URL *</label>
                <input
                  type="url"
                  required
                  value={formState.pr_url}
                  onChange={(e) => setFormState({ ...formState, pr_url: e.target.value })}
                  placeholder="https://github.com/..."
                  className="input input-bordered w-full text-sm bg-base-100 font-mono"
                />
              </div>

              <div>
                <label className="label text-xs font-mono text-base-content/70 pb-1">TECHNICAL DESCRIPTION</label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="textarea textarea-bordered w-full text-sm bg-base-100"
                ></textarea>
              </div>

              <div className="flex gap-4 pt-2">
                <label className="cursor-pointer label gap-2">
                  <input
                    type="checkbox"
                    checked={formState.published}
                    onChange={(e) => setFormState({ ...formState, published: e.target.checked })}
                    className="checkbox checkbox-sm checkbox-success"
                  />
                  <span className="text-xs font-bold">Publish Online (Port 5173)</span>
                </label>
                <label className="cursor-pointer label gap-2">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                    className="checkbox checkbox-sm checkbox-warning"
                  />
                  <span className="text-xs font-bold">Feature on Spotlight</span>
                </label>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => { setIsCreating(false); setEditingPR(null); }}
                  className="btn btn-sm btn-ghost font-mono text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-sm btn-primary text-black font-semibold font-mono text-xs"
                >
                  Save Contribution
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
