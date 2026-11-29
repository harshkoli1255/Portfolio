import React from 'react';
import { Menu, Search, Sun, Moon, RefreshCw, Inbox } from 'lucide-react';
import { NAV_GROUPS } from './Sidebar';

function getPageMeta(activeTab) {
  for (const group of NAV_GROUPS) {
    const found = group.items.find((i) => i.id === activeTab);
    if (found) return { group: group.label, title: found.label };
  }
  return { group: 'Workspace', title: 'Overview' };
}

export default function Header({
  activeTab,
  onSelectTab,
  onOpenMobileMenu,
  onOpenCommandPalette,
  theme = 'dark',
  onToggleTheme,
  onRefresh,
  refreshing = false,
  unreadCount = 0,
  adminUser,
}) {
  const { group, title } = getPageMeta(activeTab);

  return (
    <header
      className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-3 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--st-bg) 88%, transparent)',
        borderColor: 'var(--st-border)',
      }}
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border studio-focus cursor-pointer"
          style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs" style={{ color: 'var(--st-muted)' }}>
            <span>{group}</span>
            <span>/</span>
            <span className="font-semibold truncate" style={{ color: 'var(--st-text)' }}>
              {title}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors studio-focus cursor-pointer"
          style={{
            backgroundColor: 'var(--st-surface)',
            borderColor: 'var(--st-border)',
            color: 'var(--st-secondary)',
          }}
          aria-label="Open command palette"
        >
          <Search className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Search</span>
          <kbd
            className="hidden md:inline text-[10px] font-mono px-1.5 py-0.5 rounded"
            style={{ backgroundColor: 'var(--st-elevated)', color: 'var(--st-muted)' }}
          >
            ⌘K
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => onSelectTab('inbox')}
          aria-label={`Inquiries Inbox (${unreadCount} unread)`}
          className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors studio-focus cursor-pointer"
          style={{
            backgroundColor: 'var(--st-surface)',
            borderColor: 'var(--st-border)',
            color: 'var(--st-secondary)',
          }}
        >
          <Inbox className="w-4 h-4" />
          {unreadCount > 0 && (
            <span
              className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center"
              style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
            >
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onRefresh}
          disabled={refreshing}
          aria-label="Refresh workspace data"
          title="Refresh data"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors studio-focus cursor-pointer disabled:opacity-50"
          style={{
            backgroundColor: 'var(--st-surface)',
            borderColor: 'var(--st-border)',
            color: 'var(--st-secondary)',
          }}
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg border transition-colors studio-focus cursor-pointer"
          style={{
            backgroundColor: 'var(--st-surface)',
            borderColor: 'var(--st-border)',
            color: 'var(--st-secondary)',
          }}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-[#EAC580]" /> : <Moon className="w-4 h-4" />}
        </button>

        <div
          className="hidden sm:flex items-center gap-2 pl-2 ml-1 border-l"
          style={{ borderColor: 'var(--st-border)' }}
        >
          <span
            className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
            style={{ backgroundColor: 'var(--st-elevated)', color: 'var(--st-text)' }}
          >
            {(adminUser?.username || 'H')[0].toUpperCase()}
          </span>
        </div>
      </div>
    </header>
  );
}
