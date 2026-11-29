import React, { useEffect, useState } from 'react';
import { Activity, RefreshCw } from 'lucide-react';
import { fetchActivityLogs } from '../services/api';

export default function ActivityLogView() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchActivityLogs();
      setItems(res.items || []);
    } catch {
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--st-text)' }}>
            Activity Log
          </h1>
          <p className="text-sm" style={{ color: 'var(--st-muted)' }}>
            Audit trail of administrative actions across projects, media, and settings.
          </p>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium studio-focus cursor-pointer"
          style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      <div className="studio-card overflow-hidden">
        {loading ? (
          <p className="p-8 text-center text-sm" style={{ color: 'var(--st-muted)' }}>
            Loading activity logs...
          </p>
        ) : items.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Activity className="w-6 h-6 mx-auto" style={{ color: 'var(--st-muted)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--st-text)' }}>
              No logged events yet
            </p>
            <p className="text-xs" style={{ color: 'var(--st-muted)' }}>
              Project updates, bulk actions, media uploads, and resume changes are recorded here.
            </p>
          </div>
        ) : (
          <div className="divide-y" style={{ borderColor: 'var(--st-border)' }}>
            {items.map((log) => (
              <div
                key={log.id}
                className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                style={{ borderColor: 'var(--st-border)' }}
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium" style={{ color: 'var(--st-text)' }}>
                    {log.summary}
                  </p>
                  <p className="text-xs font-mono mt-0.5" style={{ color: 'var(--st-muted)' }}>
                    {log.action} · entity #{log.entity_id || '—'} · by {log.actor || 'admin'}
                  </p>
                </div>
                <span className="text-xs font-mono shrink-0" style={{ color: 'var(--st-muted)' }}>
                  {new Date(log.created_at).toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
