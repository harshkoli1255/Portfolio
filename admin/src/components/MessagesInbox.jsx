import React, { useMemo, useState } from 'react';
import {
  Search,
  Star,
  Archive,
  Mail,
  Trash2,
  Copy,
  Check,
  CheckCircle2,
  Circle,
  ExternalLink,
} from 'lucide-react';

export default function MessagesInbox({
  messages = [],
  onToggleRead,
  onToggleStar,
  onToggleArchive,
  onDeleteMessage,
}) {
  const [filter, setFilter] = useState('all'); // all | unread | starred | archived
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState(messages[0]?.id || null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === 'unread' && (m.read || m.archived)) return false;
      if (filter === 'starred' && (!m.starred || m.archived)) return false;
      if (filter === 'archived' && !m.archived) return false;
      if (filter === 'all' && m.archived) return false;
      if (!q) return true;
      return (
        String(m.name || '').toLowerCase().includes(q) ||
        String(m.email || '').toLowerCase().includes(q) ||
        String(m.subject || '').toLowerCase().includes(q) ||
        String(m.message || '').toLowerCase().includes(q)
      );
    });
  }, [messages, filter, search]);

  const activeMessage =
    filtered.find((m) => m.id === selectedId) || filtered[0] || null;

  const copyEmail = async (email) => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {}
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold" style={{ color: 'var(--st-text)' }}>
            Inquiries Inbox
          </h1>
          <p className="text-sm" style={{ color: 'var(--st-muted)' }}>
            {messages.filter((m) => !m.read && !m.archived).length} unread of {messages.length} total inquiries
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: 'all', label: 'Inbox' },
            { id: 'unread', label: 'Unread' },
            { id: 'starred', label: 'Starred' },
            { id: 'archived', label: 'Archived' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer studio-focus"
              style={{
                backgroundColor: filter === tab.id ? 'var(--st-accent)' : 'var(--st-surface)',
                borderColor: filter === tab.id ? 'var(--st-accent)' : 'var(--st-border)',
                color: filter === tab.id ? 'var(--st-accent-fg)' : 'var(--st-secondary)',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Split Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* List */}
        <div className="lg:col-span-5 studio-card overflow-hidden flex flex-col">
          <div className="p-3 border-b" style={{ borderColor: 'var(--st-border)' }}>
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--st-muted)' }} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search sender, subject, or message..."
                className="studio-input w-full pl-9 pr-3 py-1.5 text-sm"
              />
            </div>
          </div>

          <div className="divide-y max-h-[540px] overflow-y-auto" style={{ borderColor: 'var(--st-border)' }}>
            {filtered.length === 0 ? (
              <p className="p-8 text-center text-xs" style={{ color: 'var(--st-muted)' }}>
                No inquiries match the selected filter.
              </p>
            ) : (
              filtered.map((m) => {
                const isSelected = activeMessage?.id === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className="w-full p-3.5 text-left transition-colors hover:bg-white/5 cursor-pointer flex items-start justify-between gap-2"
                    style={{
                      backgroundColor: isSelected
                        ? 'color-mix(in srgb, var(--st-accent) 12%, transparent)'
                        : 'transparent',
                      borderColor: 'var(--st-border)',
                    }}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        {!m.read && (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: 'var(--st-accent)' }}
                          />
                        )}
                        <p className="text-sm font-semibold truncate" style={{ color: 'var(--st-text)' }}>
                          {m.name}
                        </p>
                      </div>
                      <p className="text-xs font-medium truncate mt-0.5" style={{ color: 'var(--st-secondary)' }}>
                        {m.subject || 'General Inquiry'}
                      </p>
                      <p className="text-xs truncate mt-0.5" style={{ color: 'var(--st-muted)' }}>
                        {m.message}
                      </p>
                    </div>
                    <span className="text-[11px] shrink-0" style={{ color: 'var(--st-muted)' }}>
                      {new Date(m.created_at).toLocaleDateString()}
                    </span>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Detail */}
        <div className="lg:col-span-7 studio-card p-5 sm:p-6 min-h-[360px] flex flex-col justify-between">
          {!activeMessage ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
              <Mail className="w-8 h-8 mb-2" style={{ color: 'var(--st-muted)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--st-text)' }}>
                Select an inquiry to inspect
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b" style={{ borderColor: 'var(--st-border)' }}>
                <div className="min-w-0">
                  <h2 className="text-lg font-bold" style={{ color: 'var(--st-text)' }}>
                    {activeMessage.subject || 'General Inquiry'}
                  </h2>
                  <p className="text-sm mt-1" style={{ color: 'var(--st-secondary)' }}>
                    From <span className="font-semibold">{activeMessage.name}</span> ({activeMessage.email})
                  </p>
                  <p className="text-xs mt-0.5 font-mono" style={{ color: 'var(--st-muted)' }}>
                    {new Date(activeMessage.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleRead(activeMessage.id, activeMessage.read)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium cursor-pointer"
                    style={{ borderColor: 'var(--st-border)', color: 'var(--st-text)' }}
                  >
                    {activeMessage.read ? <Circle className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                    <span>{activeMessage.read ? 'Mark Unread' : 'Mark Read'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleStar?.(activeMessage.id, activeMessage.starred)}
                    aria-label="Star inquiry"
                    className="p-1.5 rounded-lg border cursor-pointer"
                    style={{
                      borderColor: 'var(--st-border)',
                      color: activeMessage.starred ? 'var(--st-warning)' : 'var(--st-muted)',
                    }}
                  >
                    <Star className={`w-4 h-4 ${activeMessage.starred ? 'fill-current' : ''}`} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleArchive?.(activeMessage.id, activeMessage.archived)}
                    aria-label={activeMessage.archived ? 'Unarchive inquiry' : 'Archive inquiry'}
                    className="p-1.5 rounded-lg border cursor-pointer"
                    style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
                  >
                    <Archive className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onDeleteMessage(activeMessage.id)}
                    aria-label="Delete inquiry"
                    className="p-1.5 rounded-lg border cursor-pointer"
                    style={{ borderColor: 'var(--st-border)', color: 'var(--st-danger)' }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Plain text rendering to prevent XSS */}
              <div
                className="p-4 rounded-xl text-sm leading-relaxed whitespace-pre-wrap break-words"
                style={{ backgroundColor: 'var(--st-elevated)', color: 'var(--st-text)' }}
              >
                {activeMessage.message}
              </div>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <a
                  href={`mailto:${activeMessage.email}?subject=${encodeURIComponent(
                    `Re: ${activeMessage.subject || 'Portfolio Inquiry'}`
                  )}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold"
                  style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Reply in Email Client</span>
                </a>
                <button
                  type="button"
                  onClick={() => copyEmail(activeMessage.email)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border text-xs font-medium cursor-pointer"
                  style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Email Copied' : 'Copy Sender Email'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
