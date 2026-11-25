import React from 'react';
import { Shield, ExternalLink, RefreshCw, Layers, Database, CheckCircle } from 'lucide-react';

export default function Header({ onRefresh, refreshing }) {
  return (
    <header className="bg-base-200 border-b border-white/10 sticky top-0 z-40 px-4 sm:px-8 py-3.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Title & Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold shadow-sm">
            <Shield size={20} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-bold text-base sm:text-lg text-base-content tracking-tight">
                Mirai Control Console
              </h1>
              <span className="badge badge-sm badge-success font-mono text-[10px] gap-1">
                <CheckCircle size={10} /> v5.8.2 Dim
              </span>
            </div>
            <p className="text-xs text-base-content/50 font-mono hidden sm:block">
              Portfolio & Engine Orchestrator // Backend: 127.0.0.1:5000
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="btn btn-sm btn-ghost border border-white/10 gap-1.5 font-mono text-xs"
            title="Refresh System Data"
          >
            <RefreshCw size={14} className={refreshing ? 'animate-spin text-primary' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noreferrer"
            className="btn btn-sm btn-primary text-black font-semibold gap-1.5 font-mono text-xs shadow-sm"
            title="Open Public Portfolio (Port 5173)"
          >
            <ExternalLink size={14} />
            <span>View Public Site</span>
          </a>
        </div>
      </div>
    </header>
  );
}
