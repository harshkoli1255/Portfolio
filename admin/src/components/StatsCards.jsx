import React from 'react';
import { Layers, Globe, Star, Mail, CheckCircle2, AlertCircle } from 'lucide-react';

export default function StatsCards({ stats }) {
  if (!stats) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {/* Total Projects */}
      <div className="admin-card p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-base-content/60 uppercase">Total Inventory</span>
          <div className="w-8 h-8 rounded-lg bg-base-300 flex items-center justify-center text-primary">
            <Layers size={16} />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-base-content">
          {stats.totalProjects}
        </div>
        <div className="text-xs text-base-content/50 mt-1">
          Cataloged in SQLite
        </div>
      </div>

      {/* Published Projects */}
      <div className="admin-card p-5 border-l-4 border-l-success">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-success uppercase">Published Online</span>
          <div className="w-8 h-8 rounded-lg bg-success/15 flex items-center justify-center text-success">
            <Globe size={16} />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-success">
          {stats.publishedProjects}
        </div>
        <div className="text-xs text-base-content/50 mt-1">
          Visible on Public Portfolio
        </div>
      </div>

      {/* Featured Projects */}
      <div className="admin-card p-5 border-l-4 border-l-warning">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-warning uppercase">Featured Spotlight</span>
          <div className="w-8 h-8 rounded-lg bg-warning/15 flex items-center justify-center text-warning">
            <Star size={16} />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-warning">
          {stats.featuredProjects}
        </div>
        <div className="text-xs text-base-content/50 mt-1">
          Highlighted on Hero Grid
        </div>
      </div>

      {/* Unread Inquiries */}
      <div className="admin-card p-5 border-l-4 border-l-info">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-mono text-info uppercase">Inquiries / Inbox</span>
          <div className="w-8 h-8 rounded-lg bg-info/15 flex items-center justify-center text-info">
            <Mail size={16} />
          </div>
        </div>
        <div className="text-2xl sm:text-3xl font-extrabold font-mono text-base-content flex items-center gap-2">
          <span>{stats.totalMessages}</span>
          {stats.unreadMessages > 0 && (
            <span className="badge badge-sm badge-error font-mono font-semibold">
              {stats.unreadMessages} NEW
            </span>
          )}
        </div>
        <div className="text-xs text-base-content/50 mt-1">
          Transmitted via Contact Matrix
        </div>
      </div>
    </div>
  );
}
