import React, { useMemo, useState } from 'react';
import {
  GitPullRequest,
  GitMerge,
  Plus,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Edit3,
  Trash2,
  Globe,
  Lock,
  Star,
  DownloadCloud,
  CheckSquare,
  Square,
  AlertCircle,
  CheckCircle2,
  X,
} from 'lucide-react';
import {
  fetchGitHubPRs,
  importOpenSourcePRs,
  createOpenSourceContribution,
  updateOpenSourceContribution,
  toggleOpenSourcePublish,
  toggleOpenSourceFeature,
  reorderOpenSource,
  deleteOpenSourceContribution,
} from '../services/api';
import {
  PageHeader,
  StatCard,
  Button,
  SearchInput,
  StatusBadge,
  EmptyState,
  ActionMenu,
} from './ui/StudioPrimitives';

function isSampleContribution(item) {
  return Boolean(item?.is_demo || (item?.title && item.title.trim().startsWith('[Sample]')));
}

function getGitHubStatusBadge(status) {
  const s = (status || 'open').toLowerCase();
  if (s === 'merged') return { label: 'Merged', tone: 'merged' };
  if (s === 'open') return { label: 'Open', tone: 'success' };
  if (s === 'closed') return { label: 'Closed', tone: 'danger' };
  if (s === 'draft') return { label: 'GitHub Draft', tone: 'neutral' };
  return { label: status || 'Open', tone: 'neutral' };
}

export default function OpenSourceManager({
  contributions = [],
  onRefresh,
  defaultUsername = 'harshkoli1255',
}) {
  const [activeSubTab, setActiveSubTab] = useState('inventory'); // 'inventory' | 'import'
  const [searchTerm, setSearchTerm] = useState('');
  const [repoFilter, setRepoFilter] = useState('ALL');
  const [ghStatusFilter, setGhStatusFilter] = useState('ALL');
  const [pubFilter, setPubFilter] = useState('ALL');
  const [featuredFilter, setFeaturedFilter] = useState('ALL');
  const [languageFilter, setLanguageFilter] = useState('ALL');
  const [showSamples, setShowSamples] = useState(false);

  // GitHub Import state
  const [username, setUsername] = useState(defaultUsername);
  const [fetchingPRs, setFetchingPRs] = useState(false);
  const [fetchedPRs, setFetchedPRs] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [publishImmediately, setPublishImmediately] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importNotice, setImportNotice] = useState(null);

  // Edit / Create modal state
  const [editingPR, setEditingPR] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [savingForm, setSavingForm] = useState(false);
  const [formError, setFormError] = useState('');
  const [formState, setFormState] = useState({
    title: '',
    org: '',
    repo: '',
    pr_number: 1,
    pr_url: '',
    issue_url: '',
    language: 'TypeScript',
    description: '',
    date: '',
    status: 'merged',
    featured: false,
    published: true,
  });

  const genuineContributions = useMemo(
    () => contributions.filter((c) => !isSampleContribution(c)),
    [contributions]
  );
  const sampleCount = contributions.length - genuineContributions.length;

  const stats = useMemo(() => {
    const base = genuineContributions;
    return {
      total: base.length,
      merged: base.filter((c) => c.status === 'merged').length,
      open: base.filter((c) => c.status === 'open').length,
      closed: base.filter((c) => c.status === 'closed').length,
      draft: base.filter((c) => c.status === 'draft').length,
    };
  }, [genuineContributions]);

  const repos = useMemo(() => {
    const set = new Set();
    contributions.forEach((c) => {
      const label = c.org && c.repo ? `${c.org}/${c.repo}` : c.repo || c.org;
      if (label) set.add(label);
    });
    return Array.from(set).sort();
  }, [contributions]);

  const languages = useMemo(() => {
    const set = new Set();
    contributions.forEach((c) => {
      if (c.language) set.add(c.language);
    });
    return Array.from(set).sort();
  }, [contributions]);

  const filtered = useMemo(() => {
    return contributions.filter((c) => {
      if (!showSamples && isSampleContribution(c)) return false;

      const q = searchTerm.trim().toLowerCase();
      const matchesSearch =
        !q ||
        (c.title || '').toLowerCase().includes(q) ||
        (c.org || '').toLowerCase().includes(q) ||
        (c.repo || '').toLowerCase().includes(q) ||
        String(c.pr_number || '').includes(q);

      const repoLabel = c.org && c.repo ? `${c.org}/${c.repo}` : c.repo || c.org;
      const matchesRepo = repoFilter === 'ALL' || repoLabel === repoFilter;
      const matchesGh = ghStatusFilter === 'ALL' || (c.status || '').toLowerCase() === ghStatusFilter;
      const matchesPub =
        pubFilter === 'ALL' ||
        (pubFilter === 'LIVE' && c.published) ||
        (pubFilter === 'DRAFT' && !c.published);
      const matchesFeatured =
        featuredFilter === 'ALL' ||
        (featuredFilter === 'FEATURED' && c.featured) ||
        (featuredFilter === 'STANDARD' && !c.featured);
      const matchesLang = languageFilter === 'ALL' || c.language === languageFilter;

      return (
        matchesSearch &&
        matchesRepo &&
        matchesGh &&
        matchesPub &&
        matchesFeatured &&
        matchesLang
      );
    });
  }, [
    contributions,
    showSamples,
    searchTerm,
    repoFilter,
    ghStatusFilter,
    pubFilter,
    featuredFilter,
    languageFilter,
  ]);

  const openCreateModal = () => {
    setFormError('');
    setFormState({
      title: '',
      org: '',
      repo: '',
      pr_number: 1,
      pr_url: '',
      issue_url: '',
      language: 'TypeScript',
      description: '',
      date: new Date().toISOString().split('T')[0],
      status: 'merged',
      featured: false,
      published: false,
    });
    setEditingPR(null);
    setIsCreating(true);
  };

  const openEditModal = (pr) => {
    setFormError('');
    setEditingPR(pr);
    setFormState({
      title: pr.title || '',
      org: pr.org || '',
      repo: pr.repo || '',
      pr_number: pr.pr_number || 1,
      pr_url: pr.pr_url || '',
      issue_url: pr.issue_url || '',
      language: pr.language || 'TypeScript',
      description: pr.description || '',
      date: pr.date || '',
      status: pr.status || 'merged',
      featured: Boolean(pr.featured),
      published: Boolean(pr.published),
    });
    setIsCreating(true);
  };

  const handleFetchPRs = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    setFetchingPRs(true);
    setImportNotice(null);
    try {
      const data = await fetchGitHubPRs(username.trim());
      setFetchedPRs(data);
      const unimported = data.filter((d) => !d.already_imported);
      setSelectedIds(new Set(unimported.slice(0, 5).map((p) => p.github_pr_id)));
      setImportNotice({
        success: true,
        text: `Found ${data.length} pull requests authored by @${username.trim()}.`,
      });
    } catch (err) {
      setImportNotice({ success: false, text: err.message || 'Failed to fetch pull requests.' });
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
    const toImport = fetchedPRs.filter((p) => selectedIds.has(p.github_pr_id));
    if (toImport.length === 0) return;
    setImporting(true);
    try {
      const res = await importOpenSourcePRs(toImport, publishImmediately);
      setImportNotice({
        success: true,
        text: `Imported ${res.importedCount} pull requests (${res.skippedCount} duplicates skipped).`,
      });
      setSelectedIds(new Set());
      onRefresh?.();
    } catch (err) {
      setImportNotice({ success: false, text: err.message });
    } finally {
      setImporting(false);
    }
  };

  const handleMovePR = async (id, direction) => {
    const idx = contributions.findIndex((c) => c.id === id);
    if (idx === -1) return;
    const targetIdx = direction === 'UP' ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= contributions.length) return;
    const next = [...contributions];
    [next[idx], next[targetIdx]] = [next[targetIdx], next[idx]];
    const payload = next.map((item, i) => ({ id: item.id, order_index: i + 1 }));
    await reorderOpenSource(payload);
    onRefresh?.();
  };

  const handleSaveModal = async (e) => {
    e.preventDefault();
    setFormError('');
    setSavingForm(true);
    try {
      if (editingPR?.id) {
        await updateOpenSourceContribution(editingPR.id, formState);
      } else {
        await createOpenSourceContribution(formState);
      }
      setEditingPR(null);
      setIsCreating(false);
      onRefresh?.();
    } catch (err) {
      setFormError(err.message || 'Failed to save contribution.');
    } finally {
      setSavingForm(false);
    }
  };

  const handleDeletePR = async (pr) => {
    if (!window.confirm(`Delete "${pr.title}" from Open Source inventory?`)) return;
    await deleteOpenSourceContribution(pr.id);
    onRefresh?.();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Open Source"
        description="Manage and showcase your upstream contributions."
        actions={
          <>
            <Button
              variant={activeSubTab === 'import' ? 'primary' : 'secondary'}
              size="md"
              onClick={() =>
                setActiveSubTab((t) => (t === 'import' ? 'inventory' : 'import'))
              }
            >
              <DownloadCloud className="w-4 h-4" aria-hidden="true" />
              {activeSubTab === 'import' ? 'Back to Contributions' : 'Import PRs'}
            </Button>
            <Button variant="primary" size="md" onClick={openCreateModal}>
              <Plus className="w-4 h-4" aria-hidden="true" />
              Add Manual PR
            </Button>
          </>
        }
      />

      {/* Genuine Contribution Summary Cards (sample records excluded) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        <StatCard label="Genuine PRs" value={stats.total} icon={GitPullRequest} tone="accent" />
        <StatCard label="Merged" value={stats.merged} icon={GitMerge} tone="merged" />
        <StatCard label="Open" value={stats.open} icon={GitPullRequest} tone="success" />
        <StatCard label="Closed" value={stats.closed} icon={GitPullRequest} tone="danger" />
        <StatCard label="GitHub Draft" value={stats.draft} icon={GitPullRequest} tone="muted" />
      </div>

      {activeSubTab === 'inventory' ? (
        <>
          {/* Filter Toolbar */}
          <div className="studio-card p-3.5 flex flex-col gap-3">
            <div className="flex flex-col xl:flex-row xl:items-center gap-3">
              <SearchInput
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClear={() => setSearchTerm('')}
                placeholder="Search PR title, repo, or number…"
                ariaLabel="Search contributions"
                className="flex-1 min-w-[220px]"
              />
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by repository"
                  value={repoFilter}
                  onChange={(e) => setRepoFilter(e.target.value)}
                  className="studio-input px-2.5 h-9 text-xs"
                >
                  <option value="ALL">All Repositories</option>
                  {repos.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by GitHub status"
                  value={ghStatusFilter}
                  onChange={(e) => setGhStatusFilter(e.target.value)}
                  className="studio-input px-2.5 h-9 text-xs"
                >
                  <option value="ALL">All GitHub Statuses</option>
                  <option value="merged">Merged</option>
                  <option value="open">Open</option>
                  <option value="closed">Closed</option>
                  <option value="draft">GitHub Draft</option>
                </select>
                <select
                  aria-label="Filter by portfolio visibility"
                  value={pubFilter}
                  onChange={(e) => setPubFilter(e.target.value)}
                  className="studio-input px-2.5 h-9 text-xs"
                >
                  <option value="ALL">All Visibility</option>
                  <option value="LIVE">Live on Portfolio</option>
                  <option value="DRAFT">Hidden Draft</option>
                </select>
                <select
                  aria-label="Filter by featured state"
                  value={featuredFilter}
                  onChange={(e) => setFeaturedFilter(e.target.value)}
                  className="studio-input px-2.5 h-9 text-xs"
                >
                  <option value="ALL">All Priority</option>
                  <option value="FEATURED">Featured</option>
                  <option value="STANDARD">Standard</option>
                </select>
                <select
                  aria-label="Filter by language"
                  value={languageFilter}
                  onChange={(e) => setLanguageFilter(e.target.value)}
                  className="studio-input px-2.5 h-9 text-xs"
                >
                  <option value="ALL">All Languages</option>
                  {languages.map((lang) => (
                    <option key={lang} value={lang}>
                      {lang}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {sampleCount > 0 ? (
              <div className="flex items-center justify-between pt-2 border-t border-[var(--st-border)] text-xs">
                <span className="text-[var(--st-text-muted)]">
                  {sampleCount} sample contribution{sampleCount > 1 ? 's' : ''} excluded from professional statistics.
                </span>
                <label className="inline-flex items-center gap-2 cursor-pointer text-[var(--st-text-secondary)]">
                  <input
                    type="checkbox"
                    checked={showSamples}
                    onChange={(e) => setShowSamples(e.target.checked)}
                    className="rounded border-[var(--st-border)]"
                  />
                  <span>Show sample records</span>
                </label>
              </div>
            ) : null}
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              icon={GitPullRequest}
              title="No matching contributions"
              description="Adjust your search or filters, or import pull requests from GitHub."
              action={
                <Button variant="secondary" size="sm" onClick={() => setActiveSubTab('import')}>
                  Import from GitHub
                </Button>
              }
            />
          ) : (
            <>
              {/* Desktop Table */}
              <div className="hidden lg:block studio-card overflow-visible">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-[var(--st-border)] text-xs font-medium text-[var(--st-text-muted)]">
                      <th className="py-3 px-4 w-[44%]">Contribution</th>
                      <th className="py-3 px-4">GitHub Status</th>
                      <th className="py-3 px-4">Language</th>
                      <th className="py-3 px-4">Featured</th>
                      <th className="py-3 px-4">Portfolio</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--st-border)]">
                    {filtered.map((pr) => {
                      const gh = getGitHubStatusBadge(pr.status);
                      const sample = isSampleContribution(pr);
                      return (
                        <tr
                          key={pr.id}
                          className="hover:bg-[var(--st-elevated)]/40 transition-colors"
                        >
                          <td className="py-3.5 px-4 align-top">
                            <div className="flex items-start gap-3 min-w-0">
                              <span
                                className="w-8 h-8 rounded-lg bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center shrink-0 mt-0.5"
                                style={{
                                  color:
                                    pr.status === 'merged'
                                      ? 'var(--st-merged)'
                                      : pr.status === 'open'
                                      ? 'var(--st-success)'
                                      : 'var(--st-text-muted)',
                                }}
                                aria-hidden="true"
                              >
                                {pr.status === 'merged' ? (
                                  <GitMerge className="w-4 h-4" />
                                ) : (
                                  <GitPullRequest className="w-4 h-4" />
                                )}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start gap-2 flex-wrap">
                                  <span className="text-sm font-medium text-[var(--st-text)] leading-snug break-words">
                                    {pr.title}
                                  </span>
                                  {sample ? (
                                    <StatusBadge tone="warning">Sample</StatusBadge>
                                  ) : null}
                                </div>
                                <div className="mt-1 flex items-center gap-2 text-xs text-[var(--st-text-muted)] flex-wrap">
                                  <span className="font-mono">
                                    {pr.org}/{pr.repo}
                                  </span>
                                  <span>·</span>
                                  <span className="font-mono tabular-nums">#{pr.pr_number}</span>
                                  {pr.pr_url ? (
                                    <a
                                      href={pr.pr_url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="inline-flex items-center gap-1 text-[var(--st-accent)] hover:underline"
                                    >
                                      <span>View PR</span>
                                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                                    </a>
                                  ) : null}
                                </div>
                                {pr.description ? (
                                  <p className="mt-1 text-xs text-[var(--st-text-secondary)] line-clamp-1">
                                    {pr.description}
                                  </p>
                                ) : null}
                              </div>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 align-middle">
                            <StatusBadge tone={gh.tone} dot>
                              {gh.label}
                            </StatusBadge>
                          </td>
                          <td className="py-3.5 px-4 align-middle text-xs font-medium text-[var(--st-text-secondary)] whitespace-nowrap">
                            {pr.language || '—'}
                          </td>
                          <td className="py-3.5 px-4 align-middle">
                            <button
                              type="button"
                              onClick={async () => {
                                await toggleOpenSourceFeature(pr.id);
                                onRefresh?.();
                              }}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-colors studio-focus ${
                                pr.featured
                                  ? 'bg-[color-mix(in_srgb,var(--st-warning)_14%,transparent)] border-[color-mix(in_srgb,var(--st-warning)_35%,transparent)] text-[var(--st-warning)]'
                                  : 'bg-transparent border-[var(--st-border)] text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
                              }`}
                            >
                              <Star
                                className={`w-3.5 h-3.5 ${pr.featured ? 'fill-current' : ''}`}
                                aria-hidden="true"
                              />
                              <span>{pr.featured ? 'Featured' : 'Standard'}</span>
                            </button>
                          </td>
                          <td className="py-3.5 px-4 align-middle">
                            <button
                              type="button"
                              onClick={async () => {
                                await toggleOpenSourcePublish(pr.id);
                                onRefresh?.();
                              }}
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer transition-colors studio-focus ${
                                pr.published
                                  ? 'bg-[color-mix(in_srgb,var(--st-success)_14%,transparent)] border-[color-mix(in_srgb,var(--st-success)_35%,transparent)] text-[var(--st-success)]'
                                  : 'bg-transparent border-[var(--st-border)] text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
                              }`}
                            >
                              {pr.published ? (
                                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                              ) : (
                                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                              <span>{pr.published ? 'Live' : 'Draft'}</span>
                            </button>
                          </td>
                          <td className="py-3.5 px-4 align-middle text-right">
                            <ActionMenu
                              ariaLabel={`Actions for ${pr.title}`}
                              items={[
                                {
                                  label: 'Edit details',
                                  Icon: Edit3,
                                  onClick: () => openEditModal(pr),
                                },
                                {
                                  label: 'Move up',
                                  Icon: ArrowUp,
                                  onClick: () => handleMovePR(pr.id, 'UP'),
                                },
                                {
                                  label: 'Move down',
                                  Icon: ArrowDown,
                                  onClick: () => handleMovePR(pr.id, 'DOWN'),
                                },
                                ...(pr.pr_url
                                  ? [
                                      {
                                        label: 'Open on GitHub',
                                        Icon: ExternalLink,
                                        onClick: () => window.open(pr.pr_url, '_blank', 'noopener'),
                                      },
                                    ]
                                  : []),
                                { divider: true },
                                {
                                  label: 'Delete',
                                  Icon: Trash2,
                                  danger: true,
                                  onClick: () => handleDeletePR(pr),
                                },
                              ]}
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile / Tablet Cards */}
              <div className="lg:hidden space-y-3">
                {filtered.map((pr) => {
                  const gh = getGitHubStatusBadge(pr.status);
                  return (
                    <div key={pr.id} className="studio-card p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="text-sm font-medium text-[var(--st-text)] leading-snug">
                            {pr.title}
                          </h3>
                          <p className="text-xs font-mono text-[var(--st-text-muted)] mt-1">
                            {pr.org}/{pr.repo} #{pr.pr_number}
                          </p>
                        </div>
                        <ActionMenu
                          ariaLabel={`Actions for ${pr.title}`}
                          items={[
                            { label: 'Edit', Icon: Edit3, onClick: () => openEditModal(pr) },
                            {
                              label: pr.published ? 'Unpublish' : 'Publish',
                              Icon: pr.published ? Lock : Globe,
                              onClick: async () => {
                                await toggleOpenSourcePublish(pr.id);
                                onRefresh?.();
                              },
                            },
                            { divider: true },
                            {
                              label: 'Delete',
                              Icon: Trash2,
                              danger: true,
                              onClick: () => handleDeletePR(pr),
                            },
                          ]}
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge tone={gh.tone} dot>
                          {gh.label}
                        </StatusBadge>
                        <StatusBadge tone={pr.published ? 'success' : 'neutral'}>
                          {pr.published ? 'Live' : 'Draft'}
                        </StatusBadge>
                        {pr.language ? <StatusBadge>{pr.language}</StatusBadge> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </>
      ) : (
        /* GITHUB PR IMPORT VIEW */
        <div className="studio-card p-5 space-y-4">
          <form onSubmit={handleFetchPRs} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <label htmlFor="gh-pr-user" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
                GitHub Username
              </label>
              <input
                id="gh-pr-user"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="harshkoli1255…"
                className="studio-input w-full px-3"
                spellCheck={false}
              />
            </div>
            <div className="flex items-end">
              <Button type="submit" variant="primary" loading={fetchingPRs}>
                Fetch Pull Requests
              </Button>
            </div>
          </form>

          {importNotice ? (
            <div
              className="p-3 rounded-lg border text-xs flex items-center gap-2"
              style={{
                borderColor: importNotice.success
                  ? 'color-mix(in srgb, var(--st-success) 40%, transparent)'
                  : 'color-mix(in srgb, var(--st-danger) 40%, transparent)',
                color: importNotice.success ? 'var(--st-success)' : 'var(--st-danger)',
              }}
            >
              {importNotice.success ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{importNotice.text}</span>
            </div>
          ) : null}

          {fetchedPRs.length > 0 ? (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--st-border)]">
                <label className="inline-flex items-center gap-2 text-xs text-[var(--st-text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishImmediately}
                    onChange={(e) => setPublishImmediately(e.target.checked)}
                  />
                  <span>Publish imported PRs immediately</span>
                </label>
                <Button
                  variant="primary"
                  size="sm"
                  loading={importing}
                  disabled={selectedIds.size === 0}
                  onClick={handleImportPRs}
                >
                  Import Selected ({selectedIds.size})
                </Button>
              </div>
              <div className="divide-y divide-[var(--st-border)] border border-[var(--st-border)] rounded-xl overflow-hidden">
                {fetchedPRs.map((pr) => {
                  const selected = selectedIds.has(pr.github_pr_id);
                  return (
                    <button
                      key={pr.github_pr_id}
                      type="button"
                      disabled={pr.already_imported}
                      onClick={() => toggleSelectPR(pr.github_pr_id)}
                      className="w-full p-3.5 text-left flex items-start gap-3 hover:bg-[var(--st-elevated)]/50 disabled:opacity-50 cursor-pointer"
                    >
                      {selected ? (
                        <CheckSquare className="w-4 h-4 text-[var(--st-accent)] shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-[var(--st-text-muted)] shrink-0 mt-0.5" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-[var(--st-text)]">{pr.title}</div>
                        <div className="text-xs text-[var(--st-text-muted)] font-mono mt-0.5">
                          {pr.org}/{pr.repo} #{pr.pr_number} · {pr.status}
                        </div>
                      </div>
                      {pr.already_imported ? <StatusBadge>Imported</StatusBadge> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isCreating ? (
        <div className="modal" role="dialog" aria-modal="true" aria-label={editingPR ? 'Edit Pull Request' : 'Add Pull Request'}>
          <div className="modal-box">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--st-border)]">
              <h2 className="text-base font-semibold text-[var(--st-text)]">
                {editingPR ? 'Edit Contribution' : 'Add Manual Pull Request'}
              </h2>
              <button
                type="button"
                onClick={() => setIsCreating(false)}
                aria-label="Close modal"
                className="p-1 rounded-lg text-[var(--st-text-muted)] hover:text-[var(--st-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveModal} className="mt-4 space-y-4">
              {formError ? (
                <div className="p-3 rounded-lg border border-[var(--st-danger)]/40 text-xs text-[var(--st-danger)]">
                  {formError}
                </div>
              ) : null}
              <div>
                <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                  Pull Request Title *
                </label>
                <input
                  required
                  type="text"
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  className="studio-input w-full px-3"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                    Organization *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.org}
                    onChange={(e) => setFormState({ ...formState, org: e.target.value })}
                    className="studio-input w-full px-3 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                    Repository *
                  </label>
                  <input
                    required
                    type="text"
                    value={formState.repo}
                    onChange={(e) => setFormState({ ...formState, repo: e.target.value })}
                    className="studio-input w-full px-3 font-mono text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                    PR Number
                  </label>
                  <input
                    type="number"
                    value={formState.pr_number}
                    onChange={(e) =>
                      setFormState({ ...formState, pr_number: Number(e.target.value) })
                    }
                    className="studio-input w-full px-3 tabular-nums"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                    GitHub Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="studio-input w-full px-3"
                  >
                    <option value="merged">Merged</option>
                    <option value="open">Open</option>
                    <option value="closed">Closed</option>
                    <option value="draft">GitHub Draft</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                    Language
                  </label>
                  <input
                    type="text"
                    value={formState.language}
                    onChange={(e) => setFormState({ ...formState, language: e.target.value })}
                    className="studio-input w-full px-3"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                  PR URL
                </label>
                <input
                  type="url"
                  value={formState.pr_url}
                  onChange={(e) => setFormState({ ...formState, pr_url: e.target.value })}
                  className="studio-input w-full px-3 font-mono text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1">
                  Summary
                </label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  className="studio-input w-full p-3"
                />
              </div>
              <div className="flex flex-wrap items-center gap-5 pt-1">
                <label className="inline-flex items-center gap-2 text-xs text-[var(--st-text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.featured}
                    onChange={(e) => setFormState({ ...formState, featured: e.target.checked })}
                  />
                  <span>Featured contribution</span>
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-[var(--st-text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.published}
                    onChange={(e) => setFormState({ ...formState, published: e.target.checked })}
                  />
                  <span>Publish to portfolio</span>
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-[var(--st-border)]">
                <Button variant="ghost" onClick={() => setIsCreating(false)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" loading={savingForm}>
                  {editingPR ? 'Save Changes' : 'Create Contribution'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
