import React from 'react';
import { 
  Layers, GitPullRequest, DownloadCloud, BookOpen, FileText, 
  Mail, Settings, LogOut, ExternalLink, ShieldCheck, User 
} from 'lucide-react';

export default function Sidebar({ activeTab, onSelectTab, stats, admin, onLogout }) {
  const navItems = [
    { id: 'projects', label: 'Projects Inventory', icon: Layers, badge: stats?.totalProjects },
    { id: 'opensource', label: 'Open Source PRs', icon: GitPullRequest, badge: stats?.totalPRs },
    { id: 'github', label: 'GitHub Importer', icon: DownloadCloud },
    { id: 'cms', label: 'Curriculum Vitae', icon: BookOpen },
    { id: 'assets', label: 'Resume & Assets', icon: FileText },
    { id: 'messages', label: 'Inquiries Inbox', icon: Mail, badge: stats?.unreadMessages, badgeColor: 'badge-error' },
    { id: 'settings', label: 'System & Identity', icon: Settings },
  ];

  return (
    <aside className="w-64 bg-base-200 border-r border-white/10 flex flex-col justify-between shrink-0 min-h-screen">
      <div>
        {/* Sidebar Brand Header */}
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold shadow-sm">
            <ShieldCheck size={18} />
          </div>
          <div>
            <div className="font-bold text-sm text-base-content tracking-tight">
              Mirai Console
            </div>
            <div className="text-[10px] font-mono text-base-content/50 uppercase">
              v5.8 Dim Cockpit
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 font-mono text-xs">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium transition-all text-left ${
                  isActive
                    ? 'bg-primary text-black font-bold shadow-sm'
                    : 'text-base-content/70 hover:text-base-content hover:bg-white/5'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={16} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`badge badge-xs font-mono font-bold ${
                    isActive ? 'bg-black text-primary' : (item.badgeColor || 'badge-neutral')
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer / User Profile & Logout */}
      <div className="p-4 border-t border-white/10 space-y-3">
        {/* Public Portfolio Quick Link */}
        <a
          href="http://localhost:5173"
          target="_blank"
          rel="noreferrer"
          className="btn btn-sm btn-outline border-white/10 w-full text-xs font-mono gap-1.5 hover:border-primary hover:text-primary"
        >
          <ExternalLink size={13} />
          <span>Launch Public Site</span>
        </a>

        {/* Authenticated Admin & Logout */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-base-300 flex items-center justify-center text-primary font-mono text-xs font-bold">
              <User size={13} />
            </div>
            <div className="text-xs font-mono truncate max-w-[100px] text-base-content/80">
              @{admin?.username || 'admin'}
            </div>
          </div>

          <button
            onClick={onLogout}
            title="Secure Logout"
            className="btn btn-xs btn-ghost btn-square text-base-content/60 hover:text-error"
          >
            <LogOut size={14} />
          </button>
        </div>
      </div>
    </aside>
  );
}
