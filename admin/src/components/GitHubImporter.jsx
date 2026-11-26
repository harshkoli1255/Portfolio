import React, { useState } from 'react';
import { 
  DownloadCloud, Star, GitFork, ExternalLink, CheckSquare, Square, 
  FileJson, Sparkles, AlertCircle, CheckCircle2, Search, Filter, Layers, GitBranch, User 
} from 'lucide-react';
import { GithubIcon } from './Icons';
import { fetchGitHubRepos, fetchMultiGitHubRepos, importGitHubRepos, importManualProjects } from '../services/api';

export default function GitHubImporter({ onImportSuccess, defaultUsername = 'harshkoli1255' }) {
  const [activeTab, setActiveTab] = useState('github');
  const [accountMode, setAccountMode] = useState('BOTH'); // BOTH, harshkoli1255, harshkolicool, CUSTOM
  const [username, setUsername] = useState(defaultUsername);
  const [loading, setLoading] = useState(false);
  const [repos, setRepos] = useState([]);
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [publishImmediately, setPublishImmediately] = useState(false); // REQUIREMENT: drafts by default
  const [importing, setImporting] = useState(false);
  const [status, setStatus] = useState(null);

  // Search & Filter state for fetched repos
  const [repoSearch, setRepoSearch] = useState('');
  const [languageFilter, setLanguageFilter] = useState('ALL');
  const [forkFilter, setForkFilter] = useState('ALL'); // ALL, SOURCES_ONLY, FORKS_ONLY
  const [accountFilter, setAccountFilter] = useState('ALL'); // ALL, harshkoli1255, harshkolicool

  // Manual JSON state
  const [jsonText, setJsonText] = useState(`[
  {
    "title": "QuantumPulse Microkernel",
    "description": "Zero-copy lock-free message ring buffer with deterministic microsecond latency bounds.",
    "category": "Backend & Systems",
    "tags": ["Rust", "Systems", "Networking", "Zero-Copy"],
    "github_url": "https://github.com/example/quantumpulse",
    "live_url": "https://pulse.example.dev",
    "featured": 1,
    "published": 0
  }
]`);

  const handleFetchRepos = async (e) => {
    if (e && e.preventDefault) e.preventDefault();

    setLoading(true);
    setStatus(null);
    try {
      let data = [];
      let accountLabel = '';
      if (accountMode === 'BOTH') {
        data = await fetchMultiGitHubRepos('harshkoli1255,harshkolicool');
        accountLabel = '@harshkoli1255 & @harshkolicool';
      } else if (accountMode === 'harshkoli1255') {
        data = await fetchGitHubRepos('harshkoli1255');
        accountLabel = '@harshkoli1255';
      } else if (accountMode === 'harshkolicool') {
        data = await fetchGitHubRepos('harshkolicool');
        accountLabel = '@harshkolicool';
      } else {
        if (!username.trim()) return;
        data = await fetchGitHubRepos(username.trim());
        accountLabel = `@${username}`;
      }

      setRepos(data);
      // Preselect unimported repositories
      const unimported = data.filter(r => !r.already_imported);
      setSelectedIds(new Set(unimported.slice(0, 3).map(r => r.github_id)));
      setStatus({ 
        success: true, 
        msg: `Retrieved ${data.length} repositories from GitHub ${accountLabel}. Ready for inspection & import.` 
      });
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Failed to fetch repositories' });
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

  // Extract distinct languages from repos
  const languages = ['ALL', ...new Set(repos.map(r => r.language).filter(Boolean))];
  const accounts = ['ALL', ...new Set(repos.map(r => r.account_owner || r.full_name?.split('/')[0]).filter(Boolean))];

  // Filtered repositories based on search, language, forks, and account
  const filteredRepos = repos.filter(repo => {
    const matchesSearch = 
      repo.name.toLowerCase().includes(repoSearch.toLowerCase()) ||
      repo.description.toLowerCase().includes(repoSearch.toLowerCase());

    const matchesLang = 
      languageFilter === 'ALL' || repo.language === languageFilter;

    const matchesFork = 
      forkFilter === 'ALL' ||
      (forkFilter === 'SOURCES_ONLY' && !repo.is_fork) ||
      (forkFilter === 'FORKS_ONLY' && repo.is_fork);

    const repoOwner = repo.account_owner || repo.full_name?.split('/')[0];
    const matchesAccount = 
      accountFilter === 'ALL' || repoOwner === accountFilter;

    return matchesSearch && matchesLang && matchesFork && matchesAccount;
  });

  const toggleSelectAll = () => {
    const selectable = filteredRepos.filter(r => !r.already_imported);
    if (selectedIds.size === selectable.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(selectable.map(r => r.github_id)));
    }
  };

  const handleImportSelected = async () => {
    const selectedRepos = repos.filter(r => selectedIds.has(r.github_id));
    if (selectedRepos.length === 0) {
      alert('Please select at least one unimported repository.');
      return;
    }

    setImporting(true);
    setStatus(null);
    try {
      const res = await importGitHubRepos(selectedRepos, publishImmediately);
      setStatus({
        success: true,
        msg: `Successfully imported ${res.importedCount} projects as ${publishImmediately ? 'Published' : 'Drafts'}. (${res.skippedCount} duplicates skipped)`
      });
      setSelectedIds(new Set());
      if (onImportSuccess) onImportSuccess();
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Import operation failed' });
    } finally {
      setImporting(false);
    }
  };

  const handleManualImport = async (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(jsonText);
      if (!Array.isArray(parsed)) throw new Error('Root JSON must be an array of project objects.');

      setImporting(true);
      const res = await importManualProjects(parsed);
      setStatus({ success: true, msg: `Successfully imported ${res.count} manual projects!` });
      if (onImportSuccess) onImportSuccess();
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Invalid JSON format' });
    } finally {
      setImporting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex border-b border-white/10 gap-4 font-mono text-xs">
        <button
          onClick={() => setActiveTab('github')}
          className={`pb-3 flex items-center gap-2 font-bold cursor-pointer transition-all ${
            activeTab === 'github'
              ? 'text-primary border-b-2 border-primary'
              : 'text-base-content/60 hover:text-base-content'
          }`}
        >
          <GithubIcon size={16} />
          <span>GitHub API Importer</span>
        </button>
        <button
          onClick={() => setActiveTab('manual')}
          className={`pb-3 flex items-center gap-2 font-bold cursor-pointer transition-all ${
            activeTab === 'manual'
              ? 'text-primary border-b-2 border-primary'
              : 'text-base-content/60 hover:text-base-content'
          }`}
        >
          <FileJson size={16} />
          <span>Manual JSON Batch Ingest</span>
        </button>
      </div>

      {status && (
        <div className={`p-4 rounded-xl font-mono text-xs flex items-center gap-3 ${
          status.success ? 'bg-success/15 border border-success/40 text-success' : 'bg-error/15 border border-error/40 text-error'
        }`}>
          {status.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{status.msg}</span>
        </div>
      )}

      {activeTab === 'github' && (
        <div className="space-y-6">
          {/* Username Fetch Form with Account Mode Selector */}
          <form onSubmit={handleFetchRepos} className="admin-card p-6 space-y-4">
            <div>
              <label className="label text-xs font-mono text-base-content/70 pb-1">
                SELECT GITHUB ACCOUNT SOURCE
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => setAccountMode('BOTH')}
                  className={`btn btn-sm text-xs font-mono justify-start ${
                    accountMode === 'BOTH' ? 'btn-primary text-black font-bold' : 'btn-ghost border border-base-content/10'
                  }`}
                >
                  <span>✨ Both Accounts</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountMode('harshkoli1255')}
                  className={`btn btn-sm text-xs font-mono justify-start ${
                    accountMode === 'harshkoli1255' ? 'btn-primary text-black font-bold' : 'btn-ghost border border-base-content/10'
                  }`}
                >
                  <span>@harshkoli1255 (Primary)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountMode('harshkolicool')}
                  className={`btn btn-sm text-xs font-mono justify-start ${
                    accountMode === 'harshkolicool' ? 'btn-primary text-black font-bold' : 'btn-ghost border border-base-content/10'
                  }`}
                >
                  <span>@harshkolicool</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAccountMode('CUSTOM')}
                  className={`btn btn-sm text-xs font-mono justify-start ${
                    accountMode === 'CUSTOM' ? 'btn-primary text-black font-bold' : 'btn-ghost border border-base-content/10'
                  }`}
                >
                  <span>Custom Username...</span>
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-end gap-4 pt-1">
              {accountMode === 'CUSTOM' && (
                <div className="flex-1">
                  <label className="label text-xs font-mono text-base-content/70 pb-1">
                    CUSTOM GITHUB USERNAME
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-sm text-base-content/40">@</span>
                    <input
                      type="text"
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="e.g. octocat"
                      className="input input-bordered w-full pl-8 text-sm font-mono bg-base-100"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary text-black font-semibold text-xs gap-2 font-mono w-full sm:w-auto"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-xs"></span>
                ) : (
                  <>
                    <Search size={14} />
                    <span>Fetch Repositories</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Filtering & Action Bar for Fetched Repositories */}
          {repos.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                {/* Search */}
                <div className="relative flex-1 max-w-sm">
                  <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
                  <input
                    type="text"
                    value={repoSearch}
                    onChange={(e) => setRepoSearch(e.target.value)}
                    placeholder="Search fetched repositories..."
                    className="input input-bordered w-full pl-9 text-xs bg-base-200"
                  />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={languageFilter}
                    onChange={(e) => setLanguageFilter(e.target.value)}
                    className="select select-bordered text-xs font-mono bg-base-200"
                  >
                    {languages.map(l => (
                      <option key={l} value={l}>{l === 'ALL' ? 'All Languages' : l}</option>
                    ))}
                  </select>

                  <select
                    value={forkFilter}
                    onChange={(e) => setForkFilter(e.target.value)}
                    className="select select-bordered text-xs font-mono bg-base-200"
                  >
                    <option value="ALL">All Sources</option>
                    <option value="SOURCES_ONLY">Original Sources</option>
                    <option value="FORKS_ONLY">Forks Only</option>
                  </select>
                </div>
              </div>

              {/* Selection Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-base-200 border border-white/5 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <button
                    onClick={toggleSelectAll}
                    className="btn btn-xs btn-ghost gap-1.5 font-mono"
                  >
                    <CheckSquare size={13} className="text-primary" />
                    <span>Select Unimported ({filteredRepos.filter(r => !r.already_imported).length})</span>
                  </button>
                  <span className="text-base-content/60">
                    Selected: <strong className="text-primary">{selectedIds.size}</strong>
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
                    <span className="text-xs">Publish Immediately (Default is Draft)</span>
                  </label>

                  <button
                    onClick={handleImportSelected}
                    disabled={importing || selectedIds.size === 0}
                    className="btn btn-xs btn-primary text-black font-semibold gap-1.5 font-mono"
                  >
                    {importing ? (
                      <span className="loading loading-spinner loading-xs"></span>
                    ) : (
                      <>
                        <DownloadCloud size={13} />
                        <span>Import Selected ({selectedIds.size})</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Repos Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredRepos.map(repo => {
                  const isSelected = selectedIds.has(repo.github_id);
                  const isAlreadyImported = repo.already_imported;

                  return (
                    <div
                      key={repo.github_id}
                      onClick={() => !isAlreadyImported && toggleSelect(repo.github_id)}
                      className={`admin-card p-5 transition-all border ${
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
                            {repo.name}
                          </h4>
                        </div>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-base-content/40 hover:text-primary"
                        >
                          <ExternalLink size={13} />
                        </a>
                      </div>

                      <p className="text-xs text-base-content/70 line-clamp-2 mb-3">
                        {repo.description}
                      </p>

                      <div className="flex items-center justify-between text-[11px] font-mono text-base-content/50 pt-3 border-t border-white/5">
                        <div className="flex items-center gap-1.5">
                          <span className="badge badge-xs badge-outline">
                            {repo.language}
                          </span>
                          {repo.is_fork && (
                            <span className="badge badge-xs badge-ghost text-base-content/50">Fork</span>
                          )}
                        </div>

                        {isAlreadyImported ? (
                          <span className="text-warning font-mono">Already in Portfolio</span>
                        ) : (
                          <div className="flex items-center gap-3">
                            <span className="flex items-center gap-1">
                              <Star size={11} className="text-warning" /> {repo.stars}
                            </span>
                            <span className="flex items-center gap-1">
                              <GitFork size={11} /> {repo.forks}
                            </span>
                          </div>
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

      {/* Manual JSON Flow */}
      {activeTab === 'manual' && (
        <form onSubmit={handleManualImport} className="admin-card p-6 space-y-4">
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">
              PASTE PROJECTS JSON ARRAY
            </label>
            <textarea
              rows={12}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
              className="textarea textarea-bordered w-full font-mono text-xs bg-base-100"
              spellCheck="false"
            ></textarea>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={importing}
              className="btn btn-primary text-black font-semibold text-xs gap-1.5 font-mono shadow-sm"
            >
              {importing ? (
                <span className="loading loading-spinner loading-xs"></span>
              ) : (
                <>
                  <DownloadCloud size={14} />
                  <span>Parse & Import Array</span>
                </>
              )}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
