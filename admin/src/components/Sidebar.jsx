import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderKanban,
  GitPullRequest,
  FolderGit2,
  UserCircle2,
  Cpu,
  Compass,
  FileText,
  Image as ImageIcon,
  Inbox,
  Settings,
  Activity,
  ExternalLink,
  LogOut,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';

export const NAV_GROUPS = [
  {
    label: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
      { id: 'projects', label: 'Projects', Icon: FolderKanban },
      { id: 'open-source', label: 'Open Source', Icon: GitPullRequest },
      { id: 'github', label: 'GitHub Import', Icon: FolderGit2 },
    ],
  },
  {
    label: 'Content',
    items: [
      { id: 'profile', label: 'Profile & About', Icon: UserCircle2 },
      { id: 'skills', label: 'Skills', Icon: Cpu },
      { id: 'journey', label: 'My Journey', Icon: Compass },
      { id: 'resume', label: 'Resume & Assets', Icon: FileText },
      { id: 'media', label: 'Media Library', Icon: ImageIcon },
    ],
  },
  {
    label: 'Management',
    items: [
      { id: 'inbox', label: 'Inquiries Inbox', Icon: Inbox },
      { id: 'settings', label: 'Settings', Icon: Settings },
      { id: 'activity', label: 'Activity Log', Icon: Activity },
    ],
  },
];

function SidebarContent({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  unreadCount = 0,
  adminUser,
  onLogout,
  onCloseMobile,
}) {
  const publicUrl =
    typeof window !== 'undefined' && window.location.hostname === 'localhost'
      ? 'http://localhost:5173/'
      : 'https://portfolio-shrj.vercel.app/';

  return (
    <div
      className="flex flex-col h-full select-none border-r"
      style={{ backgroundColor: 'var(--st-sidebar)', borderColor: 'var(--st-border)' }}
    >
      {/* Brand Header */}
      <div
        className={`h-14 px-3.5 flex items-center border-b shrink-0 ${
          collapsed ? 'justify-center' : 'justify-between'
        }`}
        style={{ borderColor: 'var(--st-border)' }}
      >
        <button
          type="button"
          onClick={() => {
            onSelectTab('overview');
            onCloseMobile?.();
          }}
          className="flex items-center gap-2.5 min-w-0 studio-focus rounded-lg cursor-pointer"
          title="harsh.world Studio"
        >
          <img
            src="/brand-logo.png"
            alt="harsh.world"
            width={28}
            height={28}
            className="w-7 h-7 rounded-lg object-contain shrink-0"
          />
          {!collapsed && (
            <div className="text-left truncate">
              <p className="text-sm font-bold leading-tight truncate" style={{ color: 'var(--st-text)' }}>
                harsh.world
              </p>
              <p className="text-[11px] leading-tight" style={{ color: 'var(--st-muted)' }}>
                Studio
              </p>
            </div>
          )}
        </button>

        {onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg studio-focus cursor-pointer"
            style={{ color: 'var(--st-muted)' }}
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          !collapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden lg:inline-flex p-1.5 rounded-lg hover:bg-white/5 studio-focus cursor-pointer"
              style={{ color: 'var(--st-muted)' }}
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          )
        )}
      </div>

      {collapsed && !onCloseMobile && (
        <div className="hidden lg:flex justify-center py-2 border-b" style={{ borderColor: 'var(--st-border)' }}>
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="p-1.5 rounded-lg hover:bg-white/5 studio-focus cursor-pointer"
            style={{ color: 'var(--st-muted)' }}
          >
            <PanelLeftOpen className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Navigation Groups */}
      <nav aria-label="Studio navigation" className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {!collapsed && (
              <p
                className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: 'var(--st-muted)' }}
              >
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map(({ id, label, Icon }) => {
                const isActive = activeTab === id;
                const badge = id === 'inbox' && unreadCount > 0 ? unreadCount : null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      onSelectTab(id);
                      onCloseMobile?.();
                    }}
                    title={collapsed ? label : undefined}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors studio-focus cursor-pointer ${
                      collapsed ? 'justify-center' : 'justify-between'
                    }`}
                    style={{
                      backgroundColor: isActive
                        ? 'color-mix(in srgb, var(--st-accent) 14%, transparent)'
                        : 'transparent',
                      color: isActive ? 'var(--st-accent)' : 'var(--st-secondary)',
                    }}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      {!collapsed && <span className="truncate">{label}</span>}
                    </span>
                    {!collapsed && badge !== null && (
                      <span
                        className="px-1.5 py-0.5 text-[11px] font-semibold rounded-full"
                        style={{
                          backgroundColor: 'color-mix(in srgb, var(--st-accent) 20%, transparent)',
                          color: 'var(--st-accent)',
                        }}
                      >
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Controls */}
      <div className="p-2.5 border-t space-y-1 shrink-0" style={{ borderColor: 'var(--st-border)' }}>
        <a
          href={publicUrl}
          target="_blank"
          rel="noreferrer"
          title="View Public Portfolio"
          className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-white/5 transition-colors studio-focus ${
            collapsed ? 'justify-center' : 'justify-between'
          }`}
          style={{ color: 'var(--st-secondary)' }}
        >
          <span className="flex items-center gap-2.5">
            <ExternalLink className="w-4 h-4 shrink-0" />
            {!collapsed && <span>View Public Portfolio</span>}
          </span>
        </a>

        <button
          type="button"
          onClick={() => {
            onSelectTab('settings');
            onCloseMobile?.();
          }}
          title={adminUser?.username || 'Account'}
          className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-white/5 transition-colors studio-focus cursor-pointer ${
            collapsed ? 'justify-center' : ''
          }`}
          style={{ color: 'var(--st-muted)' }}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
            style={{ backgroundColor: 'var(--st-elevated)', color: 'var(--st-text)' }}
          >
            {(adminUser?.username || 'H')[0].toUpperCase()}
          </span>
          {!collapsed && <span className="truncate">{adminUser?.username || 'Account'}</span>}
        </button>

        <button
          type="button"
          onClick={onLogout}
          title="Sign Out"
          className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium hover:bg-white/5 transition-colors studio-focus cursor-pointer ${
            collapsed ? 'justify-center' : ''
          }`}
          style={{ color: 'var(--st-danger)' }}
        >
          <LogOut className="w-4 h-4 shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );
}

export default function Sidebar({
  activeTab,
  onSelectTab,
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
  unreadCount = 0,
  adminUser,
  onLogout,
}) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 transition-[width] duration-200 ${
          collapsed ? 'w-[68px]' : 'w-[244px]'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent
            activeTab={activeTab}
            onSelectTab={onSelectTab}
            collapsed={collapsed}
            onToggleCollapse={onToggleCollapse}
            unreadCount={unreadCount}
            adminUser={adminUser}
            onLogout={onLogout}
          />
        </div>
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 w-[260px] h-full"
            >
              <SidebarContent
                activeTab={activeTab}
                onSelectTab={onSelectTab}
                collapsed={false}
                unreadCount={unreadCount}
                adminUser={adminUser}
                onLogout={onLogout}
                onCloseMobile={onCloseMobile}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
