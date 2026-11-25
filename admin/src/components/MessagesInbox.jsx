import React, { useState } from 'react';
import { Mail, CheckCircle2, Circle, Trash2, Calendar, Reply, User } from 'lucide-react';

export default function MessagesInbox({ messages, onToggleRead, onDeleteMessage }) {
  const [selectedMessage, setSelectedMessage] = useState(null);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-base-content">Contact Inquiries Inbox</h2>
          <p className="text-xs text-base-content/50 font-mono">
            Messages transmitted directly from your public portfolio contact matrix.
          </p>
        </div>
      </div>

      <div className="admin-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table table-zebra w-full text-xs sm:text-sm">
            <thead className="bg-base-300/60 font-mono text-xs uppercase text-base-content/70">
              <tr>
                <th className="w-12 text-center">Status</th>
                <th>Sender</th>
                <th>Subject & Snippet</th>
                <th>Transmitted</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr 
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`cursor-pointer hover:bg-base-300/40 transition-colors ${
                    !msg.read ? 'font-bold bg-base-200/50' : 'text-base-content/70'
                  }`}
                >
                  {/* Read indicator */}
                  <td className="text-center" onClick={(e) => { e.stopPropagation(); onToggleRead(msg.id, msg.read); }}>
                    <button className="btn btn-xs btn-ghost btn-circle" title={msg.read ? 'Mark as Unread' : 'Mark as Read'}>
                      {msg.read ? (
                        <CheckCircle2 size={15} className="text-base-content/30" />
                      ) : (
                        <Circle size={15} className="text-primary fill-primary" />
                      )}
                    </button>
                  </td>

                  {/* Sender */}
                  <td>
                    <div className="font-bold text-base-content">{msg.name}</div>
                    <div className="text-xs text-base-content/50 font-mono">{msg.email}</div>
                  </td>

                  {/* Subject and snippet */}
                  <td>
                    <div className="font-semibold text-base-content">{msg.subject || 'General Inquiry'}</div>
                    <div className="text-xs text-base-content/60 truncate max-w-md font-normal">
                      {msg.message}
                    </div>
                  </td>

                  {/* Timestamp */}
                  <td className="font-mono text-xs text-base-content/50 whitespace-nowrap">
                    {new Date(msg.created_at).toLocaleDateString()} {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>

                  {/* Actions */}
                  <td className="text-right" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center justify-end gap-1">
                      <a
                        href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || 'Inquiry')}`}
                        className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-primary"
                        title="Reply via Email"
                      >
                        <Reply size={15} />
                      </a>
                      <button
                        onClick={() => onDeleteMessage(msg.id)}
                        className="btn btn-sm btn-ghost btn-square text-base-content/60 hover:text-error"
                        title="Delete Message"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {messages.length === 0 && (
                <tr>
                  <td colSpan={5} className="text-center py-16 text-base-content/50 font-mono">
                    No inquiries received yet. Submit a test message on Port 5173!
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Message Reader Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-base-200 border border-white/10 rounded-2xl w-full max-w-xl shadow-2xl p-6 sm:p-8 flex flex-col">
            <div className="flex items-start justify-between pb-4 border-b border-white/10 mb-6">
              <div>
                <span className="badge badge-sm badge-outline font-mono mb-2">INCOMING TRANSMISSION</span>
                <h3 className="text-xl font-bold text-base-content">
                  {selectedMessage.subject || 'General Inquiry'}
                </h3>
                <div className="text-xs text-base-content/60 font-mono mt-1">
                  From: {selectedMessage.name} &lt;{selectedMessage.email}&gt;
                </div>
              </div>
              <button onClick={() => setSelectedMessage(null)} className="btn btn-sm btn-circle btn-ghost">
                ✕
              </button>
            </div>

            <div className="bg-base-100 p-5 rounded-xl border border-white/5 font-sans text-sm text-base-content/85 whitespace-pre-wrap leading-relaxed max-h-80 overflow-y-auto mb-6">
              {selectedMessage.message}
            </div>

            <div className="flex justify-between items-center pt-2">
              <span className="font-mono text-xs text-base-content/40">
                {new Date(selectedMessage.created_at).toLocaleString()}
              </span>
              <div className="flex gap-2">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject || 'Inquiry')}`}
                  className="btn btn-sm btn-primary text-black font-semibold text-xs gap-1.5"
                >
                  <Reply size={14} /> Reply
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
