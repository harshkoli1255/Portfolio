import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, Lock, User, ArrowRight } from 'lucide-react';
import { loginAdmin } from '../services/api';

export default function LoginView({ onLoginSuccess, theme = 'dark', onToggleTheme }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const res = await loginAdmin(username.trim(), password);
      onLoginSuccess(res.admin);
    } catch (err) {
      setError(err.message || 'Sign in failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-studio-theme={theme}
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ backgroundColor: 'var(--st-bg)', color: 'var(--st-text)' }}
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md studio-card p-7 sm:p-9 shadow-xl"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <img
              src="/brand-logo.png"
              alt="harsh.world Studio"
              width={36}
              height={36}
              className="w-9 h-9 rounded-xl object-contain"
            />
            <div>
              <h1 className="text-lg font-bold tracking-tight" style={{ color: 'var(--st-text)' }}>
                harsh.world Studio
              </h1>
              <p className="text-xs" style={{ color: 'var(--st-muted)' }}>
                Portfolio Content Management
              </p>
            </div>
          </div>
          {onToggleTheme && (
            <button
              type="button"
              onClick={onToggleTheme}
              className="text-xs px-2.5 py-1.5 rounded-lg border studio-focus cursor-pointer"
              style={{ borderColor: 'var(--st-border)', color: 'var(--st-secondary)' }}
            >
              {theme === 'dark' ? 'Light' : 'Dark'}
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="studio-username"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: 'var(--st-secondary)' }}
            >
              Username
            </label>
            <div className="relative">
              <User
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--st-muted)' }}
              />
              <input
                id="studio-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                className="studio-input w-full pl-9 pr-3.5 py-2.5 text-sm"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="studio-password"
              className="block text-xs font-semibold mb-1.5"
              style={{ color: 'var(--st-secondary)' }}
            >
              Password
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                style={{ color: 'var(--st-muted)' }}
              />
              <input
                id="studio-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="studio-input w-full pl-9 pr-10 py-2.5 text-sm"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded studio-focus cursor-pointer"
                style={{ color: 'var(--st-muted)' }}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="rounded-lg px-3.5 py-2.5 text-xs font-medium border"
              style={{
                backgroundColor: 'color-mix(in srgb, var(--st-danger) 12%, transparent)',
                borderColor: 'color-mix(in srgb, var(--st-danger) 35%, transparent)',
                color: 'var(--st-danger)',
              }}
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-60 cursor-pointer studio-focus"
            style={{ backgroundColor: 'var(--st-accent)', color: 'var(--st-accent-fg)' }}
          >
            <span>{submitting ? 'Signing in...' : 'Sign in to Studio'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
