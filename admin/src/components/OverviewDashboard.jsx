import React, { useMemo } from 'react';
import {
  FolderKanban,
  CheckCircle2,
  FileEdit,
  Star,
  GitMerge,
  GitPullRequest,
  Compass,
  Mail,
  Plus,
  FolderGit2,
  FileText,
  ExternalLink,
  AlertTriangle,
  Copy,
  ImageOff,
} from 'lucide-react';

export default function OverviewDashboard({
  projects = [],
  openSourcePRs = [],
  contentData = null,
  messages = [],
  duplicates = { groups: [], totalDuplicates: 0 },
  activityLogs = [],
  onSelectTab,
  onNewProject,
  onEditProject,
}) {
  const metrics = useMemo(() => {
    const published = projects.filter((p) => p.published && !p.archived).length;
    const drafts = projects.filter((p) => !p.published && !p.archived).length;
    const featured = projects.filter((p) => p.featured).length;
    const missingImages = projects.filter((p) => !p.cover_image && !p.archived).length;
    const mergedPRs = openSourcePRs.filter((r) => String(r.status).toLowerCase() === 'merged').length;
    const openPRs = openSourcePRs.filter((r) => String(r.status).toLowerCase() === 'open').length;
    const journeyCount =
      (contentData?.education?.length || 0) +
      (contentData?.achievements?.length || 0) +
      (contentData?.hackathons?.length || 0) +
      (contentData?.certifications?.length || 0);
    const unreadInquiries = messages.filter((m) => !m.read && !m.archived).length;

    return {
      totalProjects: projects.length,
      published,
      drafts,
      featured,
      missingImages,
      mergedPRs,
      openPRs,
      journeyCount,
      unreadInquiries,
    };
  }, [projects, openSourcePRs, contentData, messages]);

  const recentProjects = useMemo(
    () =>
      [...projects]
        .sort((a, b) => new Date(b.updated_at || 0) - new Date(a.updated_at || 0))
        .slice(0, 5),
    [projects]
  );

  const latestInquiries = useMemo(() => messages.slice(0, 4), [messages]);

  const statCards = [
    { label: 'Total Projects', value: metrics.totalProjects, Icon: FolderKanban, color: 'var(--st-accent)' },
    { label: 'Published', value: metrics.published, Icon: CheckCircle2, color: 'var(--st-success)' },
    { label: 'Drafts', value: metrics.drafts, Icon: FileEdit, color: 'var(--st-warning)' },
    { label: 'Featured', value: metrics.featured, Icon: Star, color: 'var(--st-warning)' },
    { label: 'Merged PRs', value: metrics.mergedPRs, Icon: GitMerge, color: 'var(--st-purple)' },
    { label: 'Open PRs', value: metrics.openPRs, Icon: GitPullRequest, color: 'var(--st-success)' },
    { label: 'Journey Entries', value: metrics.journeyCount, Icon: Compass, color: 'var(--st-accent)' },
    { label: 'Unread Inquiries', value: metrics.unreadInquiries, Icon: Mail, color: 'var(--st-danger)' },
  ];

  const publicUrl =
    typeof window !== 'undefined' && window.location.hostname === 'localhost'
      ? 'http://localhost:5173/'
      : 'https://portfolio-shrj.vercel.app/';

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--st-text)' }}>
            Studio Overview
          </h1>
          <p className="text-sm mt-0.5" style={{ color: 'var(--st-muted)' }}>
            Live inventory, content health, and recent portfolio activity.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onNewProject}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-opacity hover:opacity-90 studio-focus cursor-pointer"
            style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>New Project</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('github')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium hover:bg-white/5 studio-focus cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Import Repository</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('journey')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium hover:bg-white/5 studio-focus cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Add Milestone</span>
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('resume')}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium hover:bg-white/5 studio-focus cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Upload Resume</span>
          </button>
          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium hover:bg-white/5 studio-focus"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Preview Portfolio</span>
          </a>
        </div>
      </div>

      {/* Genuine Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {statCards.map(({ label, value, Icon, color }) => (
          <div key={label} className="studio-card p-4 flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--st-muted)' }}>
                {label}
              </p>
              <p className="text-2xl font-bold mt-1 tabular-nums" style={{ color: 'var(--st-text)' }}>
                {value}
              </p>
            </div>
            <span
              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--st-elevated)', color }}
            >
              <Icon className="w-4 h-4" />
            </span>
          </div>
        ))}
      </div>

      {/* Content Health Alerts */}
      {(metrics.missingImages > 0 || duplicates.totalDuplicates > 0) && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {metrics.missingImages > 0 && (
            <div
              className="studio-card p-4 flex items-center justify-between gap-3"
              style={{ borderColor: 'color-mix(in srgb, var(--st-warning) 40%, transparent)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--st-warning) 14%, transparent)',
                    color: 'var(--st-warning)',
                  }}
                >
                  <ImageOff className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
                    {metrics.missingImages} project{metrics.missingImages === 1 ? '' : 's'} missing thumbnails
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--st-muted)' }}>
                    Upload or assign cover images from the Projects or Media Library tab.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab('projects')}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold shrink-0 studio-focus cursor-pointer"
                style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
              >
                Review
              </button>
            </div>
          )}

          {duplicates.totalDuplicates > 0 && (
            <div
              className="studio-card p-4 flex items-center justify-between gap-3"
              style={{ borderColor: 'color-mix(in srgb, var(--st-danger) 40%, transparent)' }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: 'color-mix(in srgb, var(--st-danger) 14%, transparent)',
                    color: 'var(--st-danger)',
                  }}
                >
                  <AlertTriangle className="w-4 h-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
                    {duplicates.totalDuplicates} potential duplicate project record
                    {duplicates.totalDuplicates === 1 ? '' : 's'}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--st-muted)' }}>
                    Detected across {duplicates.groups.length} repository group(s). Review before archiving.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectTab('projects')}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold shrink-0 studio-focus cursor-pointer"
                style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
              >
                Inspect
              </button>
            </div>
          )}
        </div>
      )}

      {/* Three-column Summary Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recently Updated Projects */}
        <div className="studio-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
              Recently Updated Projects
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab('projects')}
              className="text-xs font-medium cursor-pointer"
              style={{ color: 'var(--st-accent)' }}
            >
              View all
            </button>
          </div>
          <div className="space-y-2">
            {recentProjects.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onEditProject(p)}
                className="w-full flex items-center justify-between gap-3 p-2.5 rounded-lg hover:bg-white/5 transition-colors text-left studio-focus cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate" style={{ color: 'var(--st-text)' }}>
                    {p.title}
                  </p>
                  <p className="text-xs truncate" style={{ color: 'var(--st-muted)' }}>
                    {p.category || 'Uncategorized'}
                  </p>
                </div>
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0"
                  style={{
                    backgroundColor: p.published
                      ? 'color-mix(in srgb, var(--st-success) 15%, transparent)'
                      : 'var(--st-elevated)',
                    color: p.published ? 'var(--st-success)' : 'var(--st-muted)',
                  }}
                >
                  {p.published ? 'Published' : 'Draft'}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Latest Inquiries */}
        <div className="studio-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
              Latest Inquiries
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab('inbox')}
              className="text-xs font-medium cursor-pointer"
              style={{ color: 'var(--st-accent)' }}
            >
              Open Inbox
            </button>
          </div>
          <div className="space-y-2">
            {latestInquiries.length === 0 ? (
              <p className="text-xs py-6 text-center" style={{ color: 'var(--st-muted)' }}>
                No contact inquiries yet.
              </p>
            ) : (
              latestInquiries.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => onSelectTab('inbox')}
                  className="w-full flex items-start justify-between gap-2 p-2.5 rounded-lg hover:bg-white/5 transition-colors text-left studio-focus cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: 'var(--st-text)' }}>
                      {m.name}
                    </p>
                    <p className="text-xs truncate" style={{ color: 'var(--st-muted)' }}>
                      {m.subject || m.message}
                    </p>
                  </div>
                  {!m.read && (
                    <span
                      className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                      style={{ backgroundColor: 'var(--st-accent)' }}
                      title="Unread"
                    />
                  )}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Recent Admin Activity */}
        <div className="studio-card p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
              Recent Activity
            </h2>
            <button
              type="button"
              onClick={() => onSelectTab('activity')}
              className="text-xs font-medium cursor-pointer"
              style={{ color: 'var(--st-accent)' }}
            >
              Full log
            </button>
          </div>
          <div className="space-y-2">
            {activityLogs.length === 0 ? (
              <p className="text-xs py-6 text-center" style={{ color: 'var(--st-muted)' }}>
                Administrative actions will appear here.
              </p>
            ) : (
              activityLogs.slice(0, 5).map((log) => (
                <div key={log.id} className="p-2.5 rounded-lg" style={{ backgroundColor: 'var(--st-elevated)' }}>
                  <p className="text-xs font-medium" style={{ color: 'var(--st-text)' }}>
                    {log.summary}
                  </p>
                  <p className="text-[11px] mt-0.5 font-mono" style={{ color: 'var(--st-muted)' }}>
                    {log.action} · {new Date(log.created_at).toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
