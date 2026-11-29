import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  FolderGit2,
  Edit3,
  Trash2,
  Star,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  Archive,
  CheckSquare,
  ImageOff,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  ExternalLink,
  Globe,
  Lock,
} from 'lucide-react';
import { ActionMenu } from './ui/StudioPrimitives';

export default function ProjectManager({
  projects = [],
  duplicates = { groups: [], totalDuplicates: 0 },
  onNewProject,
  onOpenGitHub,
  onEditProject,
  onTogglePublish,
  onToggleFeature,
  onMoveProject,
  onDeleteProject,
  onBulkAction,
}) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all | published | draft | archived | missing-image
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('order'); // order | updated | title
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState([]);
  const [showDuplicates, setShowDuplicates] = useState(false);
  const [viewMode, setViewMode] = useState('table'); // table | grid

  const categories = useMemo(() => {
    const set = new Set(['all']);
    projects.forEach((p) => {
      if (p.category) set.add(p.category);
    });
    return Array.from(set);
  }, [projects]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = projects.filter((p) => {
      if (statusFilter === 'published' && (!p.published || p.archived)) return false;
      if (statusFilter === 'draft' && (p.published || p.archived)) return false;
      if (statusFilter === 'archived' && !p.archived) return false;
      if (statusFilter === 'missing-image' && (p.cover_image || p.archived)) return false;
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (featuredOnly && !p.featured) return false;
      if (!q) return true;
      return (
        String(p.title || '').toLowerCase().includes(q) ||
        String(p.description || '').toLowerCase().includes(q) ||
        String(p.github_url || '').toLowerCase().includes(q) ||
        (Array.isArray(p.tags) && p.tags.some((t) => String(t).toLowerCase().includes(q)))
      );
    });

    if (sortBy === 'title') {
      return [...list].sort((a, b) => String(a.title).localeCompare(String(b.title)));
    }
    if (sortBy === 'updated') {
      return [...list].sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0));
    }
    return list;
  }, [projects, search, statusFilter, categoryFilter, featuredOnly, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paginated = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safePage, pageSize]);

  const allOnPageSelected =
    paginated.length > 0 && paginated.every((p) => selectedIds.includes(p.id));

  const toggleSelectAllPage = () => {
    if (allOnPageSelected) {
      const pageSet = new Set(paginated.map((p) => p.id));
      setSelectedIds((prev) => prev.filter((id) => !pageSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...paginated.map((p) => p.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const runBulk = async (action) => {
    if (selectedIds.length === 0) return;
    if (action === 'delete') {
      if (!window.confirm(`Permanently delete ${selectedIds.length} selected project(s)?`)) return;
    }
    await onBulkAction?.({ ids: selectedIds, action });
    setSelectedIds([]);
  };

  return (
    <div className="space-y-4">
      {/* Header + Primary Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--st-text)' }}>
            Projects Inventory
          </h1>
          <p className="text-sm" style={{ color: 'var(--st-text-muted)' }}>
            {filtered.length} of {projects.length} project{projects.length === 1 ? '' : 's'} shown
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {duplicates.totalDuplicates > 0 && (
            <button
              type="button"
              onClick={() => setShowDuplicates((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-semibold studio-focus cursor-pointer"
              style={{
                borderColor: 'color-mix(in srgb, var(--st-warning) 50%, transparent)',
                backgroundColor: 'color-mix(in srgb, var(--st-warning) 12%, transparent)',
                color: 'var(--st-warning)',
              }}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{duplicates.totalDuplicates} Duplicates</span>
            </button>
          )}
          <button
            type="button"
            onClick={onOpenGitHub}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium hover:bg-white/5 studio-focus cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-text-secondary)' }}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Import from GitHub</span>
          </button>
          <button
            type="button"
            onClick={onNewProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold studio-focus cursor-pointer"
            style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
        </div>
      </div>

      {/* Duplicate Review Drawer */}
      {showDuplicates && duplicates.groups.length > 0 && (
        <div className="studio-card p-4 space-y-3" style={{ borderColor: 'var(--st-warning)' }}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
                Duplicate Repository Groups
              </h2>
              <p className="text-xs" style={{ color: 'var(--st-text-muted)' }}>
                Grouped by normalized repository URL. Review before archiving redundant entries.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowDuplicates(false)}
              className="text-xs px-2.5 py-1 rounded border cursor-pointer"
              style={{ borderColor: 'var(--st-border)', color: 'var(--st-text-muted)' }}
            >
              Close
            </button>
          </div>
          <div className="space-y-2.5">
            {duplicates.groups.map((grp) => {
              const duplicateIds = grp.items
                .filter((i) => i.id !== grp.recommendedId && !i.archived)
                .map((i) => i.id);
              return (
                <div
                  key={grp.key}
                  className="p-3 rounded-lg border flex flex-wrap items-center justify-between gap-3"
                  style={{ backgroundColor: 'var(--st-elevated)', borderColor: 'var(--st-border)' }}
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--st-text)' }}>
                      {grp.title} ({grp.count} records)
                    </p>
                    <p className="text-xs font-mono truncate" style={{ color: 'var(--st-text-muted)' }}>
                      {grp.repoUrl} · Recommended keep: #{grp.recommendedId}
                    </p>
                  </div>
                  {duplicateIds.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onBulkAction?.({ ids: duplicateIds, action: 'archive' })}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                      style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
                    >
                      <Archive className="w-3.5 h-3.5" />
                      <span>Archive {duplicateIds.length} Extra(s)</span>
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Compact Filter Toolbar */}
      <div className="studio-card p-3 flex flex-wrap items-center gap-2.5">
        <div className="relative flex-1 min-w-[200px]">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
            style={{ color: 'var(--st-text-muted)' }}
          />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search name, repo, tech..."
            className="studio-input w-full pl-9 pr-3 py-1.5 text-sm"
          />
        </div>

        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="studio-input px-3 py-1.5 text-xs font-medium"
        >
          <option value="all">All Status</option>
          <option value="published">Published</option>
          <option value="draft">Drafts</option>
          <option value="archived">Archived</option>
          <option value="missing-image">Missing Image</option>
        </select>

        <select
          aria-label="Filter by category"
          value={categoryFilter}
          onChange={(e) => {
            setCategoryFilter(e.target.value);
            setPage(1);
          }}
          className="studio-input px-3 py-1.5 text-xs font-medium"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === 'all' ? 'All Categories' : c}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => {
            setFeaturedOnly((v) => !v);
            setPage(1);
          }}
          aria-pressed={featuredOnly}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium cursor-pointer studio-focus"
          style={{
            backgroundColor: featuredOnly ? 'color-mix(in srgb, var(--st-warning) 18%, transparent)' : 'var(--st-input)',
            borderColor: featuredOnly ? 'var(--st-warning)' : 'var(--st-border)',
            color: featuredOnly ? 'var(--st-warning)' : 'var(--st-text-secondary)',
          }}
        >
          <Star className="w-3.5 h-3.5" />
          <span>Featured</span>
        </button>

        <select
          aria-label="Sort projects"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="studio-input px-3 py-1.5 text-xs font-medium"
        >
          <option value="order">Sort: Display Order</option>
          <option value="updated">Sort: Recently Updated</option>
          <option value="title">Sort: Name (A-Z)</option>
        </select>

        <div className="inline-flex rounded-lg border border-[var(--st-border)] bg-[var(--st-input)] p-0.5 shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            aria-label="Table view"
            aria-pressed={viewMode === 'table'}
            className={`p-1.5 rounded-md cursor-pointer transition-colors ${
              viewMode === 'table'
                ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                : 'text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
            }`}
          >
            <List className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            className={`p-1.5 rounded-md cursor-pointer transition-colors ${
              viewMode === 'grid'
                ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                : 'text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
            }`}
          >
            <LayoutGrid className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <div
          className="studio-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-2"
          style={{ borderColor: 'var(--st-accent)' }}
        >
          <span className="text-xs font-semibold flex items-center gap-2" style={{ color: 'var(--st-text)' }}>
            <CheckSquare className="w-4 h-4" style={{ color: 'var(--st-accent)' }} />
            {selectedIds.length} selected
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'publish', label: 'Publish' },
              { id: 'unpublish', label: 'Unpublish' },
              { id: 'feature', label: 'Feature' },
              { id: 'archive', label: 'Archive' },
              { id: 'delete', label: 'Delete', danger: true },
            ].map((act) => (
              <button
                key={act.id}
                type="button"
                onClick={() => runBulk(act.id)}
                className="px-2.5 py-1 rounded-md border text-xs font-medium cursor-pointer studio-focus"
                style={{
                  borderColor: 'var(--st-border)',
                  color: act.danger ? 'var(--st-danger)' : 'var(--st-text)',
                }}
              >
                {act.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Grid View */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {paginated.map((p) => (
            <div key={p.id} className="studio-card overflow-hidden flex flex-col">
              <div
                className="h-40 border-b flex items-center justify-center relative"
                style={{ backgroundColor: 'var(--st-elevated)', borderColor: 'var(--st-border)' }}
              >
                {p.cover_image ? (
                  <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                ) : (
                  <ImageOff className="w-6 h-6 text-[var(--st-text-muted)]" />
                )}
                <span
                  className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium"
                  style={{
                    backgroundColor: p.published ? 'var(--st-success)' : 'var(--st-card)',
                    color: p.published ? '#06281e' : 'var(--st-text-secondary)',
                    border: '1px solid var(--st-border)',
                  }}
                >
                  {p.archived ? 'Archived' : p.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--st-text)] truncate">{p.title}</h3>
                  <p className="text-xs text-[var(--st-text-muted)] mt-0.5">{p.category || 'Uncategorized'}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--st-border)]">
                  {p.github_url ? (
                    <a
                      href={p.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-[var(--st-accent)] hover:underline inline-flex items-center gap-1 truncate"
                    >
                      <ExternalLink className="w-3 h-3 shrink-0" />
                      <span className="truncate">Repository</span>
                    </a>
                  ) : (
                    <span className="text-xs text-[var(--st-text-muted)]">No repo</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onEditProject(p)}
                    className="px-2.5 py-1 rounded-md border border-[var(--st-border)] text-xs font-medium text-[var(--st-text)] hover:bg-[var(--st-elevated)] cursor-pointer"
                  >
                    Edit
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
      {/* Desktop Table */}
      <div className="hidden md:block studio-card overflow-visible">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b text-[11px] font-semibold uppercase tracking-wider" style={{ borderColor: 'var(--st-border)', color: 'var(--st-text-muted)' }}>
              <th className="py-3 px-3 w-10">
                <input
                  type="checkbox"
                  checked={allOnPageSelected}
                  onChange={toggleSelectAllPage}
                  aria-label="Select all on page"
                />
              </th>
              <th className="py-3 px-2 w-20">Order</th>
              <th className="py-3 px-3">Project</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Featured</th>
              <th className="py-3 px-3">Updated</th>
              <th className="py-3 px-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--st-border)' }}>
            {paginated.map((p) => (
              <tr key={p.id} className="hover:bg-white/[0.02] transition-colors" style={{ borderColor: 'var(--st-border)' }}>
                <td className="py-3 px-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(p.id)}
                    onChange={() => toggleSelectOne(p.id)}
                    aria-label={`Select ${p.title}`}
                  />
                </td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onMoveProject(p.id, 'UP')}
                      aria-label={`Move ${p.title} up`}
                      className="p-1 rounded hover:bg-white/5 cursor-pointer"
                      style={{ color: 'var(--st-text-muted)' }}
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onMoveProject(p.id, 'DOWN')}
                      aria-label={`Move ${p.title} down`}
                      className="p-1 rounded hover:bg-white/5 cursor-pointer"
                      style={{ color: 'var(--st-text-muted)' }}
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-12 h-8 rounded-md overflow-hidden border shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: 'var(--st-elevated)', borderColor: 'var(--st-border)' }}
                    >
                      {p.cover_image ? (
                        <img src={p.cover_image} alt={p.title} className="w-full h-full object-cover" loading="lazy" />
                      ) : (
                        <ImageOff className="w-3.5 h-3.5" style={{ color: 'var(--st-text-muted)' }} />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate max-w-[260px]" style={{ color: 'var(--st-text)' }}>
                        {p.title}
                      </p>
                      <p className="text-xs font-mono truncate max-w-[260px]" style={{ color: 'var(--st-text-muted)' }}>
                        {p.github_url ? p.github_url.replace(/^https?:\/\/github\.com\//, '') : p.slug}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-3 px-3 text-xs" style={{ color: 'var(--st-text-secondary)' }}>
                  {p.category || 'Uncategorized'}
                </td>
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => onTogglePublish(p.id, p.published)}
                    className="px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer"
                    style={{
                      backgroundColor: p.archived
                        ? 'var(--st-elevated)'
                        : p.published
                          ? 'color-mix(in srgb, var(--st-success) 16%, transparent)'
                          : 'color-mix(in srgb, var(--st-warning) 14%, transparent)',
                      color: p.archived
                        ? 'var(--st-text-muted)'
                        : p.published
                          ? 'var(--st-success)'
                          : 'var(--st-warning)',
                    }}
                  >
                    {p.archived ? 'Archived' : p.published ? 'Published' : 'Draft'}
                  </button>
                </td>
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => onToggleFeature(p.id, p.featured)}
                    aria-label={`Toggle featured for ${p.title}`}
                    className="p-1.5 rounded-lg hover:bg-[var(--st-elevated)] cursor-pointer"
                    style={{ color: p.featured ? 'var(--st-warning)' : 'var(--st-text-muted)' }}
                  >
                    <Star className={`w-4 h-4 ${p.featured ? 'fill-current' : ''}`} />
                  </button>
                </td>
                <td className="py-3 px-3 text-xs text-[var(--st-text-muted)] tabular-nums whitespace-nowrap">
                  {p.updated_at ? new Date(p.updated_at).toLocaleDateString() : '—'}
                </td>
                <td className="py-3 px-3 text-right">
                  <ActionMenu
                    ariaLabel={`Actions for ${p.title}`}
                    items={[
                      { label: 'Edit project', Icon: Edit3, onClick: () => onEditProject(p) },
                      {
                        label: p.published ? 'Unpublish' : 'Publish',
                        Icon: p.published ? Lock : Globe,
                        onClick: () => onTogglePublish(p.id, p.published),
                      },
                      {
                        label: p.featured ? 'Remove featured' : 'Mark featured',
                        Icon: Star,
                        onClick: () => onToggleFeature(p.id, p.featured),
                      },
                      ...(p.github_url
                        ? [
                            {
                              label: 'Open repository',
                              Icon: ExternalLink,
                              onClick: () => window.open(p.github_url, '_blank', 'noopener'),
                            },
                          ]
                        : []),
                      { divider: true },
                      {
                        label: 'Delete project',
                        Icon: Trash2,
                        danger: true,
                        onClick: () => onDeleteProject(p.id, p.title),
                      },
                    ]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {paginated.map((p) => (
          <div key={p.id} className="studio-card p-4 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(p.id)}
                  onChange={() => toggleSelectOne(p.id)}
                  aria-label={`Select ${p.title}`}
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--st-text)' }}>
                    {p.title}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--st-text-muted)' }}>
                    {p.category || 'Uncategorized'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onTogglePublish(p.id, p.published)}
                className="px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
                style={{
                  backgroundColor: p.published
                    ? 'color-mix(in srgb, var(--st-success) 16%, transparent)'
                    : 'var(--st-elevated)',
                  color: p.published ? 'var(--st-success)' : 'var(--st-warning)',
                }}
              >
                {p.published ? 'Published' : 'Draft'}
              </button>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--st-border)' }}>
              <button
                type="button"
                onClick={() => onEditProject(p)}
                className="px-3 py-1.5 rounded-lg border text-xs font-medium"
                style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
              >
                Edit Project
              </button>
              <button
                type="button"
                onClick={() => onDeleteProject(p.id, p.title)}
                className="p-2 rounded-lg border"
                style={{ borderColor: 'var(--st-border)', color: 'var(--st-danger)' }}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
        </>
      )}

      {/* Pagination */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--st-text-muted)' }}>
          <span>Rows per page:</span>
          <select
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            className="studio-input px-2 py-1 text-xs"
          >
            {[10, 25, 50, 100].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs" style={{ color: 'var(--st-text-muted)' }}>
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            aria-label="Previous page"
            className="p-1.5 rounded-lg border disabled:opacity-40 cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            aria-label="Next page"
            className="p-1.5 rounded-lg border disabled:opacity-40 cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
