import React, { useState, useEffect } from 'react';
import { Settings, Save, Trash2, KeyRound, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw, Activity } from 'lucide-react';
import { updateSiteSettings, fetchSiteSettings, clearAllDemoData, changePassword, fetchSystemHealth } from '../services/api';

export default function SettingsManager({ contentData, onRefresh }) {
  const [settings, setSettings] = useState({
    github_username: 'harshkoli1255',
    portfolio_title: 'Harsh Koli — Software Developer & Open Source Contributor',
    accent_color: 'blue',
    show_terminal: true,
    show_open_source: true
  });
  const [health, setHealth] = useState(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [purgingDemo, setPurgingDemo] = useState(false);
  const [settingsNotice, setSettingsNotice] = useState(null);

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordNotice, setPasswordNotice] = useState(null);
  const [changingPass, setChangingPass] = useState(false);

  useEffect(() => {
    fetchSiteSettings().then(data => {
      if (data && Object.keys(data).length > 0) {
        setSettings(prev => ({ ...prev, ...data }));
      }
    }).catch(() => {});
    fetchSystemHealth().then(setHealth).catch(() => {});
  }, []);

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setSavingSettings(true);
    setSettingsNotice(null);
    try {
      await updateSiteSettings(settings);
      setSettingsNotice({ success: true, text: 'Settings updated successfully' });
      if (onRefresh) onRefresh();
      setTimeout(() => setSettingsNotice(null), 3000);
    } catch (err) {
      setSettingsNotice({ success: false, text: err.message });
    } finally {
      setSavingSettings(false);
    }
  };

  const handleClearDemoData = async () => {
    if (!window.confirm('Are you sure you want to purge all demonstration data? This will remove all seeded sample projects, skills, and PRs so you can start with a fresh slate.')) {
      return;
    }

    setPurgingDemo(true);
    try {
      const res = await clearAllDemoData();
      alert(`Purge Complete! Removed ${res.purged.projects} sample projects, ${res.purged.skills} sample skills, and ${res.purged.openSource} sample PRs.`);
      if (onRefresh) onRefresh();
    } catch (err) {
      alert('Failed to clear demo data: ' + err.message);
    } finally {
      setPurgingDemo(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPasswordNotice({ success: false, text: 'New password must be at least 8 characters long.' });
      return;
    }

    setChangingPass(true);
    setPasswordNotice(null);
    try {
      await changePassword(currentPassword, newPassword);
      setPasswordNotice({ success: true, text: 'Password changed successfully! Other sessions revoked.' });
      setCurrentPassword('');
      setNewPassword('');
    } catch (err) {
      setPasswordNotice({ success: false, text: err.message });
    } finally {
      setChangingPass(false);
    }
  };

  const hasDemo = contentData?.hasDemoData;

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="border-b border-white/10 pb-4">
        <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
          <Settings size={20} className="text-primary" />
          <span>System Settings & Configuration</span>
        </h2>
        <p className="text-xs text-base-content/50 font-mono mt-0.5">
          Configure external API identities, visual parameters, and manage sample database records.
        </p>
      </div>

      {/* 1. Demonstration Data Reset Card */}
      <div className="admin-card p-6 border-l-4 border-l-warning space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-bold text-base text-base-content flex items-center gap-2">
              <ShieldAlert size={18} className="text-warning" />
              <span>Sample Demonstration Data Management</span>
            </h3>
            <p className="text-xs text-base-content/70 mt-1 leading-relaxed">
              {hasDemo ? (
                <span className="text-warning font-semibold">
                  Sample records are currently active in the database.
                </span>
              ) : (
                <span className="text-success font-semibold">
                  Zero demonstration data active. All cataloged records are production.
                </span>
              )}
              {' '}You can permanently clear all initial sample projects, sample PRs, and sample CV items with a single click.
            </p>
          </div>

          <button
            onClick={handleClearDemoData}
            disabled={purgingDemo || !hasDemo}
            className="btn btn-sm btn-outline btn-warning font-mono text-xs gap-1.5 shrink-0"
          >
            <Trash2 size={13} />
            <span>Purge Sample Data</span>
          </button>
        </div>
      </div>

      {/* 2. Global Integration Settings Form */}
      <form onSubmit={handleSaveSettings} className="studio-card p-6 space-y-4">
        <h3 className="font-semibold text-base text-[var(--st-text)]">
          GitHub Integration &amp; Portfolio Header
        </h3>

        {settingsNotice && (
          <div className={`p-3 rounded-xl text-xs font-medium flex items-center gap-2 ${
            settingsNotice.success ? 'bg-success/15 border border-success/40 text-success' : 'bg-error/15 border border-error/40 text-error'
          }`}>
            {settingsNotice.success ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
            <span>{settingsNotice.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-gh-user" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
              Default GitHub Username
            </label>
            <input
              id="set-gh-user"
              type="text"
              required
              value={settings.github_username || ''}
              onChange={(e) => setSettings({ ...settings, github_username: e.target.value })}
              className="studio-input w-full px-3 text-sm font-mono"
            />
          </div>

          <div>
            <label htmlFor="set-title" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">
              Portfolio Title Header
            </label>
            <input
              id="set-title"
              type="text"
              value={settings.portfolio_title || ''}
              onChange={(e) => setSettings({ ...settings, portfolio_title: e.target.value })}
              className="studio-input w-full px-3 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={savingSettings}
            className="btn btn-sm btn-primary font-medium text-xs gap-1.5"
          >
            <Save size={14} />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      {/* 3. Security: Change Password Form */}
      <form onSubmit={handleChangePassword} className="studio-card p-6 space-y-4">
        <h3 className="font-semibold text-base text-[var(--st-text)] flex items-center gap-2">
          <KeyRound size={17} className="text-[var(--st-accent)]" />
          <span>Account Security</span>
        </h3>

        {passwordNotice && (
          <div className={`p-3 rounded-xl font-mono text-xs flex items-center gap-2 ${
            passwordNotice.success ? 'bg-success/15 border border-success/40 text-success' : 'bg-error/15 border border-error/40 text-error'
          }`}>
            {passwordNotice.success ? <CheckCircle2 size={15} /> : <AlertTriangle size={15} />}
            <span>{passwordNotice.text}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-cur-pass" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">Current Password</label>
            <input
              id="set-cur-pass"
              type="password"
              required
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="studio-input w-full px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="set-new-pass" className="block text-xs font-medium text-[var(--st-text-secondary)] mb-1.5">New Password (min 8 characters)</label>
            <input
              id="set-new-pass"
              type="password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="studio-input w-full px-3 text-sm"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={changingPass}
            className="btn btn-sm btn-outline btn-primary text-xs font-medium"
          >
            <span>Update Password</span>
          </button>
        </div>
      </form>

      {/* System Health */}
      <div className="studio-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4" style={{ color: 'var(--st-accent)' }} />
            <h3 className="text-sm font-semibold" style={{ color: 'var(--st-text)' }}>
              System Health &amp; Diagnostics
            </h3>
          </div>
          <button
            type="button"
            onClick={() => fetchSystemHealth().then(setHealth).catch(() => {})}
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded border cursor-pointer"
            style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
          >
            <RefreshCw className="w-3 h-3" />
            <span>Check</span>
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--st-elevated)' }}>
            <p style={{ color: 'var(--st-muted)' }}>Backend</p>
            <p className="font-semibold mt-0.5 capitalize" style={{ color: 'var(--st-success)' }}>
              {health?.backend || 'checking...'}
            </p>
          </div>
          <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--st-elevated)' }}>
            <p style={{ color: 'var(--st-muted)' }}>Database</p>
            <p className="font-semibold mt-0.5 capitalize" style={{ color: 'var(--st-text)' }}>
              {health ? `${health.databaseEngine} (${health.database})` : 'checking...'}
            </p>
          </div>
          <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--st-elevated)' }}>
            <p style={{ color: 'var(--st-muted)' }}>GitHub API</p>
            <p className="font-semibold mt-0.5 capitalize" style={{ color: 'var(--st-text)' }}>
              {health?.githubApi || 'checking...'}
            </p>
          </div>
          <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--st-elevated)' }}>
            <p style={{ color: 'var(--st-muted)' }}>Studio Version</p>
            <p className="font-semibold mt-0.5 font-mono" style={{ color: 'var(--st-text)' }}>
              v{health?.version || '2.0.0'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
