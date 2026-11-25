import React, { useState } from 'react';
import { Shield, KeyRound, User, Eye, EyeOff, Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { loginAdmin } from '../services/api';

export default function LoginView({ onLoginSuccess }) {
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username.trim() || !password) return;

    setLoading(true);
    setError(null);

    try {
      const data = await loginAdmin(username.trim(), password);
      if (data.success) {
        onLoginSuccess(data.admin);
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-base-100 flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Background ambient accents */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="w-full max-w-md admin-card p-8 relative z-10 shadow-2xl border border-white/10">
        {/* Header Monogram */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary mx-auto mb-4 shadow-sm">
            <Shield size={28} />
          </div>
          <h1 className="text-2xl font-extrabold text-base-content tracking-tight">
            Mirai Console Access
          </h1>
          <p className="text-xs text-base-content/50 font-mono mt-1">
            Restricted Administrative Control Panel
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="alert alert-error text-xs font-mono mb-6 p-3 rounded-xl flex items-center gap-2 shadow-sm">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">
              ADMINISTRATOR USERNAME
            </label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="input input-bordered w-full pl-10 text-sm font-sans bg-base-100"
                autoComplete="username"
              />
            </div>
          </div>

          <div>
            <label className="label text-xs font-mono text-base-content/70 pb-1">
              SECRET ACCESS KEY / PASSWORD
            </label>
            <div className="relative">
              <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-base-content/40" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="input input-bordered w-full pl-10 pr-10 text-sm font-sans bg-base-100"
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-base-content/40 hover:text-base-content"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary w-full text-black font-semibold text-xs gap-2 font-mono mt-2 shadow-sm"
          >
            {loading ? (
              <span className="loading loading-spinner loading-xs"></span>
            ) : (
              <>
                <Lock size={14} />
                <span>Authenticate Session</span>
                <ArrowRight size={14} />
              </>
            )}
          </button>
        </form>

        {/* Provisioning Tip */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-[11px] font-mono text-base-content/40 leading-relaxed">
            Need to initialize or reset credentials? Run CLI in backend:
          </p>
          <code className="text-[11px] font-mono text-primary/80 bg-base-300 px-2 py-0.5 rounded mt-1.5 inline-block">
            npm run admin:init
          </code>
        </div>
      </div>
    </div>
  );
}
