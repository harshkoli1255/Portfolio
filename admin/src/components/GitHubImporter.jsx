import React, { useMemo, useState } from 'react';
import {
  DownloadCloud,
  Star,
  GitFork,
  ExternalLink,
  CheckSquare,
  Square,
  FileJson,
  AlertCircle,
  CheckCircle2,
  GitBranch,
  User,
  Users,
} from 'lucide-react';
import {
  fetchGitHubRepos,
  fetchMultiGitHubRepos,
  importGitHubRepos,
  importManualProjects,
} from '../services/api';
import {
  PageHeader,
  Button,
  SearchInput,
  StatusBadge,
  EmptyState,
} from './ui/StudioPrimitives';

export default function GitHubImporter({ onImportSuccess, defaultUsername = 'harshkoli1255' }) {
  const [activeTab, setActiveTab] = useState('github'); // github | json
  const [accountMode, setAccountMode] = useState('BOTH'); // BOTH | harshkoli1255 | harshkolicool | CUSTOM
  const [username, setUsername] = useState(defaultUsername);
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [publishImmediately, setPublishImmediately] = useState(false);
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState(null);

  const [repoSearch, setRepoSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('ALL');
  const [forkFilter, setForkFilter] = useState('ALL');
  const [accountFilter, setAccountFilter] = useState('ALL');

  const [jsonText, setJsonText] = useState(`[
  {
    "title": "Example Project",
    "description": "Concise architectural summary.",
    "category": "Backend & Systems",
    "tags": ["Node.js", "MongoDB"],
    "github_url": "https://github.com/harshkoli1255/example",
    "live_url": "",
    "featured": 0,
    "published": 0
  }
]`);

  const handleFetchRepos = async (e) => {
    e?.preventDefault?.();
    setLoading(true);
    setStatus(null);
    try {
      let data = [];
      let accountLabel = '';
      if (accountMode === 'BOTH') {
        data = await fetchMultiGitHubRepos('harshkoli1255,harshkolicool');
        accountLabel = '@harshkoli1255 and @harshkolicool';
      } else if (accountMode === 'harshkoli1255') {
        data = await fetchGitHubRepos('harshkoli1255');
        accountLabel = '@harshkoli1255';
      } else if (accountMode === 'harshkolicool') {
        data = await fetchGitHubRepos('harshkolicool');
        accountLabel = '@harshkolicool';
      } else {
        if (!username.trim()) return;
        data = await fetchGitHubRepos(username.trim());
        accountLabel = `@${username.trim()}`;
      }

      setRepos(data);
      const unimported = data.filter((r) => !r.already_imported);
      setSelectedIds(new Set(unimported.slice(0, 3).map((r) => r.github_id)));
      setStatus({
        success: true,
        msg: `Loaded ${data.length} repositories from ${accountLabel}.`,
      });
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Failed to fetch repositories.' });
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelect = (id) => {
    const next = new Set(selectedIds);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedIds(next);
  };

  const languages = useMemo(
    () => ['ALL', ...new Set(repos.map((r) => r.language).filter(Boolean))],
    [repos]
  );
  const accounts = useMemo(
    () => [
      'ALL',
      ...new Set(repos.map((r) => r.account_owner || r.full_name?.split('/')[0]).filter(Boolean)),
    ],
    [repos]
  );

  const filteredRepos = useMemo(() => {
    const q = repoSearch.trim().toLowerCase();
    return repos.filter((repo) => {
      const matchesSearch =
        !q ||
        (repo.name || '').toLowerCase().includes(q) ||
        (repo.description || '').toLowerCase().includes(q);
      const matchesLang = languageFilter === 'ALL' || repo.language === languageFilter;
      const matchesFork =
        forkFilter === 'ALL' ||
        (forkFilter === 'SOURCES_ONLY' && !repo.is_fork) ||
        (forkFilter === 'FORKS_ONLY' && repo.is_fork);
      const owner = repo.account_owner || repo.full_name?.split('/')[0];
      const matchesAcc = accountFilter === 'ALL' || owner === accountFilter;
      return matchesSearch && matchesLang && matchesFork && matchesAcc;
    });
  }, [repos, repoSearch, languageFilter, forkFilter, accountFilter]);

  const handleImportSelected = async () => {
    const toImport = repos.filter((r) => selectedIds.has(r.github_id));
    if (toImport.length === 0) return;
    setImporting(true);
    setStatus(null);
    try {
      const res = await importGitHubRepos(toImport, publishImmediately);
      setStatus({
        success: true,
        msg: `Imported ${res.importedCount} repositories (${res.skippedCount} duplicates skipped).`,
      });
      setSelectedIds(new Set());
      onImportSuccess?.();
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Import failed.' });
    } finally {
      setImporting(false);
    }
  };

  const handleImportJson = async () => {
    setImporting(true);
    setStatus(null);
    try {
      const parsed = JSON.parse(jsonText);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      const res = await importManualProjects(items);
      setStatus({
        success: true,
        msg: `Imported ${res.importedCount ?? items.length} project records from JSON.`,
      });
      onImportSuccess?.();
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Invalid JSON payload.' });
    } finally {
      setImporting(false);
    }
  };

  const accountOptions = [
    { id: 'BOTH', label: 'Both Accounts', Icon: Users },
    { id: 'harshkoli1255', label: '@harshkoli1255', Icon: User },
    { id: 'harshkolicool', label: '@harshkolicool', Icon: User },
    { id: 'CUSTOM', label: 'Custom Username', Icon: GitBranch },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="GitHub Import"
        description="Fetch repositories from connected GitHub accounts and import them as draft projects."
        actions={
          <div className="inline-flex rounded-lg border border-[var(--st-border)] bg-[var(--st-card)] p-1">
            <button
              type="button"
              onClick={() => setActiveTab('github')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                activeTab === 'github'
                  ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                  : 'text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
              }`}
            >
              GitHub Repositories
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('json')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-colors ${
                activeTab === 'json'
                  ? 'bg-[var(--st-elevated)] text-[var(--st-text)]'
                  : 'text-[var(--st-text-muted)] hover:text-[var(--st-text)]'
              }`}
            >
              JSON Batch Import
            </button>
          </div>
        }
      />

      {activeTab === 'github' ? (
        <div className="space-y-5">
          {/* Source Selector Card */}
          <div className="studio-card p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-sm font-semibold text-[var(--st-text)]">Repository Source</h2>
                <p className="text-xs text-[var(--st-text-muted)] mt-0.5">
                  Select an account to inspect repositories. Existing projects are automatically flagged.
                </p>
              </div>
              <StatusBadge tone="success" dot>
                GitHub API Connected
              </StatusBadge>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
              {accountOptions.map(({ id, label, Icon }) => {
                const active = accountMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setAccountMode(id)}
                    className={`h-10 px-3.5 rounded-lg border text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors studio-focus ${
                      active
                        ? 'bg-[var(--st-accent-soft)] border-[var(--st-accent)] text-[var(--st-accent)]'
                        : 'bg-[var(--st-input)] border-[var(--st-border)] text-[var(--st-text-secondary)] hover:border-[var(--st-border-hover)]'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>

            <form onSubmit={handleFetchRepos} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {accountMode === 'CUSTOM' ? (
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter GitHub username…"
                  aria-label="Custom GitHub username"
                  className="studio-input px-3 flex-1 sm:max-w-xs"
                  spellCheck={false}
                />
              ) : null}
              <Button type="submit" variant="primary" loading={loading}>
                <DownloadCloud className="w-4 h-4" aria-hidden="true" />
                {loading ? 'Fetching Repositories…' : 'Fetch Repositories'}
              </Button>
            </form>

            {status ? (
              <div
                className="p-3 rounded-lg border text-xs flex items-center gap-2"
                style={{
                  borderColor: status.success
                    ? 'color-mix(in srgb, var(--st-success) 40%, transparent)'
                    : 'color-mix(in srgb, var(--st-danger) 40%, transparent)',
                  color: status.success ? 'var(--st-success)' : 'var(--st-danger)',
                }}
                role="status"
              >
                {status.success ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{status.msg}</span>
              </div>
            ) : null}
          </div>

          {/* Fetched Repositories */}
          {repos.length === 0 ? (
            <EmptyState
              icon={DownloadCloud}
              title="No repositories loaded yet"
              description="Choose an account source above and click Fetch Repositories to browse and import projects."
            />
          ) : (
            <div className="space-y-4">
              <div className="studio-card p-3.5 flex flex-col lg:flex-row lg:items-center gap-3">
                <SearchInput
                  value={repoSearch}
                  onChange={(e) => setRepoSearch(e.target.value)}
                  onClear={() => setRepoSearch('')}
                  placeholder="Filter repositories by name or description…"
                  ariaLabel="Filter repositories"
                  className="flex-1 min-w-0"
                />
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    aria-label="Filter by account"
                    value={accountFilter}
                    onChange={(e) => setAccountFilter(e.target.value)}
                    className="studio-input px-2.5 h-9 text-xs"
                  >
                    {accounts.map((a) => (
                      <option key={a} value={a}>
                        {a === 'ALL' ? 'All Accounts' : `@${a}`}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Filter by language"
                    value={languageFilter}
                    onChange={(e) => setLanguageFilter(e.target.value)}
                    className="studio-input px-2.5 h-9 text-xs"
                  >
                    {languages.map((l) => (
                      <option key={l} value={l}>
                        {l === 'ALL' ? 'All Languages' : l}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Filter forks"
                    value={forkFilter}
                    onChange={(e) => setForkFilter(e.target.value)}
                    className="studio-input px-2.5 h-9 text-xs"
                  >
                    <option value="ALL">Sources & Forks</option>
                    <option value="SOURCES_ONLY">Original Sources</option>
                    <option value="FORKS_ONLY">Forks Only</option>
                  </select>
                </div>
              </div>

              <div className="studio-card p-3.5 flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-xs text-[var(--st-text-secondary)] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={publishImmediately}
                    onChange={(e) => setPublishImmediately(e.target.checked)}
                  />
                  <span>Publish imported projects immediately (unchecked saves as Draft)</span>
                </label>
                <Button
                  variant="primary"
                  size="sm"
                  loading={importing}
                  disabled={selectedIds.size === 0}
                  onClick={handleImportSelected}
                >
                  Import Selected ({selectedIds.size})
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {filteredRepos.map((repo) => {
                  const isSelected = selectedIds.has(repo.github_id);
                  return (
                    <div
                      key={repo.github_id}
                      className={`studio-card p-4 flex flex-col justify-between gap-3 transition-colors ${
                        isSelected ? 'border-[var(--st-accent)]' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          type="button"
                          disabled={repo.already_imported}
                          onClick={() => toggleSelect(repo.github_id)}
                          aria-label={`Select ${repo.name}`}
                          className="mt-0.5 text-[var(--st-accent)] disabled:opacity-40 cursor-pointer"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4" />
                          ) : (
                            <Square className="w-4 h-4 text-[var(--st-text-muted)]" />
                          )}
                        </button>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[var(--st-text)] truncate">
                              {repo.name}
                            </h3>
                            {repo.already_imported ? (
                              <StatusBadge tone="success">Imported</StatusBadge>
                            ) : (
                              <StatusBadge>Available</StatusBadge>
                            )}
                          </div>
                          <p className="text-xs text-[var(--st-text-secondary)] mt-1 line-clamp-2 leading-relaxed">
                            {repo.description || 'No repository description provided.'}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[var(--st-border)] text-xs text-[var(--st-text-muted)]">
                        <div className="flex items-center gap-3 flex-wrap">
                          {repo.language ? <span>{repo.language}</span> : null}
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Star className="w-3.5 h-3.5" aria-hidden="true" />
                            {repo.stars ?? 0}
                          </span>
                          {repo.is_fork ? (
                            <span className="inline-flex items-center gap-1">
                              <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                              Fork
                            </span>
                          ) : null}
                        </div>
                        {repo.html_url ? (
                          <a
                            href={repo.html_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--st-accent)] hover:underline"
                          >
                            <span>GitHub</span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="studio-card p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-[var(--st-text)]">
            <FileJson className="w-4 h-4 text-[var(--st-accent)]" aria-hidden="true" />
            <span>Batch JSON Project Import</span>
          </div>
          <textarea
            rows={12}
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            aria-label="Project JSON array"
            className="studio-input w-full p-3 font-mono text-xs leading-relaxed"
            spellCheck={false}
          />
          <div className="flex justify-end">
            <Button variant="primary" loading={importing} onClick={handleImportJson}>
              Import JSON Records
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
