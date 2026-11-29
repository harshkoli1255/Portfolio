import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search, X, Loader2, AlertCircle, MoreHorizontal } from 'lucide-react';

export function PageHeader({ title, description, actions, className = '' }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <h1 className="text-[24px] sm:text-[26px] font-semibold tracking-tight text-[var(--st-text)] text-balance">
          {title}
        </h1>
        {description ? (
          <p className="text-sm text-[var(--st-text-secondary)] mt-1 leading-relaxed">
            {description}
          </p>
        ) : null}
      </div>
      {actions ? (
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {actions}
        </div>
      ) : null}
    </div>
  );
}

export function SectionHeader({ title, description, actions, className = '' }) {
  return (
    <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${className}`}>
      <div className="min-w-0">
        <h2 className="text-[17px] font-semibold text-[var(--st-text)]">{title}</h2>
        {description ? (
          <p className="text-xs text-[var(--st-text-muted)] mt-0.5">{description}</p>
        ) : null}
      </div>
      {actions ? <div className="flex items-center gap-2 shrink-0">{actions}</div> : null}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, tone = 'accent', subtext, onClick }) {
  const toneMap = {
    accent: 'var(--st-accent)',
    success: 'var(--st-success)',
    warning: 'var(--st-warning)',
    danger: 'var(--st-danger)',
    merged: 'var(--st-merged)',
    muted: 'var(--st-text-muted)',
  };
  const color = toneMap[tone] || toneMap.accent;
  const Comp = onClick ? 'button' : 'div';

  return (
    <Comp
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      className={`studio-card p-4 text-left transition-colors duration-150 ${
        onClick ? 'cursor-pointer hover:border-[var(--st-border-hover)] studio-focus' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[var(--st-text-muted)]">{label}</span>
        {Icon ? (
          <span
            className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
            style={{
              backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
              color,
            }}
            aria-hidden="true"
          >
            <Icon className="w-3.5 h-3.5" />
          </span>
        ) : null}
      </div>
      <div className="mt-2 text-2xl font-semibold tracking-tight text-[var(--st-text)] tabular-nums">
        {value}
      </div>
      {subtext ? (
        <div className="mt-1 text-xs text-[var(--st-text-muted)] truncate">{subtext}</div>
      ) : null}
    </Comp>
  );
}

export function Button({
  children,
  variant = 'secondary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  const reduceMotion = useReducedMotion();
  const variants = {
    primary:
      'st-btn-primary border-transparent font-medium shadow-xs',
    secondary:
      'bg-[var(--st-card)] hover:bg-[var(--st-hover)] text-[var(--st-text)] border-[var(--st-border)] hover:border-[var(--st-border-hover)] font-medium',
    ghost:
      'bg-transparent hover:bg-[var(--st-elevated)] text-[var(--st-text-secondary)] hover:text-[var(--st-text)] border-transparent font-medium',
    danger:
      'bg-[color-mix(in_srgb,var(--st-danger)_12%,transparent)] hover:bg-[color-mix(in_srgb,var(--st-danger)_20%,transparent)] text-[var(--st-danger)] border-[color-mix(in_srgb,var(--st-danger)_35%,transparent)] font-medium',
  };
  const sizes = {
    xs: 'h-7 px-2.5 text-xs rounded-md',
    sm: 'h-8 px-3 text-xs rounded-lg',
    md: 'h-9 px-3.5 text-[13px] rounded-lg',
    lg: 'h-10 px-4 text-sm rounded-lg',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled || loading}
      whileTap={reduceMotion || disabled || loading ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.1 }}
      className={`inline-flex items-center justify-center gap-1.5 border cursor-pointer transition-colors duration-150 disabled:opacity-55 disabled:cursor-not-allowed studio-focus shrink-0 ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : null}
      {children}
    </motion.button>
  );
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  ariaLabel = 'Search',
  className = '',
  onClear,
}) {
  return (
    <div className={`relative flex items-center ${className}`}>
      <Search
        className="w-4 h-4 text-[var(--st-text-muted)] pointer-events-none absolute left-3"
        aria-hidden="true"
      />
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label={ariaLabel}
        className="studio-input w-full !pl-9 !pr-8 h-9 text-sm"
      />
      {value && onClear ? (
        <button
          type="button"
          onClick={onClear}
          aria-label="Clear search"
          className="absolute right-2 p-1 rounded text-[var(--st-text-muted)] hover:text-[var(--st-text)] cursor-pointer studio-focus"
        >
          <X className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export function StatusBadge({ children, tone = 'neutral', dot = false, className = '' }) {
  const tones = {
    accent: { color: 'var(--st-accent)' },
    success: { color: 'var(--st-success)' },
    warning: { color: 'var(--st-warning)' },
    danger: { color: 'var(--st-danger)' },
    merged: { color: 'var(--st-merged)' },
    neutral: { color: 'var(--st-text-secondary)' },
  };
  const { color } = tones[tone] || tones.neutral;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${className}`}
      style={{
        backgroundColor: `color-mix(in srgb, ${color} 14%, transparent)`,
        border: `1px solid color-mix(in srgb, ${color} 30%, transparent)`,
        color,
      }}
    >
      {dot ? (
        <span
          className="w-1.5 h-1.5 rounded-full shrink-0"
          style={{ backgroundColor: color }}
          aria-hidden="true"
        />
      ) : null}
      {children}
    </span>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="studio-card p-10 text-center flex flex-col items-center justify-center">
      {Icon ? (
        <div
          className="w-11 h-11 rounded-xl bg-[var(--st-elevated)] border border-[var(--st-border)] flex items-center justify-center text-[var(--st-text-muted)] mb-3"
          aria-hidden="true"
        >
          <Icon className="w-5 h-5" />
        </div>
      ) : null}
      <h3 className="text-sm font-semibold text-[var(--st-text)]">{title}</h3>
      {description ? (
        <p className="text-xs text-[var(--st-text-muted)] mt-1 max-w-sm leading-relaxed">
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function LoadingState({ label = 'Loading…' }) {
  return (
    <div className="studio-card p-10 flex flex-col items-center justify-center gap-2.5 text-[var(--st-text-muted)]">
      <Loader2 className="w-5 h-5 animate-spin text-[var(--st-accent)]" aria-hidden="true" />
      <span className="text-xs font-medium">{label}</span>
    </div>
  );
}

export function ErrorState({ title = 'Something went wrong', message, onRetry }) {
  return (
    <div
      className="studio-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
      style={{ borderColor: 'color-mix(in srgb, var(--st-danger) 40%, transparent)' }}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[var(--st-danger)] shrink-0 mt-0.5" aria-hidden="true" />
        <div>
          <h3 className="text-sm font-semibold text-[var(--st-text)]">{title}</h3>
          {message ? <p className="text-xs text-[var(--st-text-secondary)] mt-0.5">{message}</p> : null}
        </div>
      </div>
      {onRetry ? (
        <Button variant="secondary" size="sm" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}

export function ActionMenu({ items = [], ariaLabel = 'Row actions' }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div className="relative inline-block text-left" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={ariaLabel}
        aria-expanded={open}
        aria-haspopup="menu"
        className="w-8 h-8 rounded-lg border border-[var(--st-border)] bg-[var(--st-card)] hover:bg-[var(--st-elevated)] text-[var(--st-text-secondary)] hover:text-[var(--st-text)] flex items-center justify-center cursor-pointer transition-colors duration-150 studio-focus"
      >
        <MoreHorizontal className="w-4 h-4" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            role="menu"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 4, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, scale: 0.97 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 mt-1.5 w-44 rounded-xl bg-[var(--st-card)] border border-[var(--st-border)] shadow-xl py-1 z-40"
          >
            {items.map((item, idx) =>
              item.divider ? (
                <div key={`div-${idx}`} className="my-1 border-t border-[var(--st-border)]" />
              ) : (
                <button
                  key={item.label}
                  type="button"
                  role="menuitem"
                  disabled={item.disabled}
                  onClick={() => {
                    setOpen(false);
                    item.onClick?.();
                  }}
                  className={`w-full px-3 py-1.5 text-left text-xs font-medium flex items-center gap-2 cursor-pointer transition-colors disabled:opacity-45 ${
                    item.danger
                      ? 'text-[var(--st-danger)] hover:bg-[color-mix(in_srgb,var(--st-danger)_12%,transparent)]'
                      : 'text-[var(--st-text)] hover:bg-[var(--st-elevated)]'
                  }`}
                >
                  {item.Icon ? <item.Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" /> : null}
                  <span>{item.label}</span>
                </button>
              )
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export function Drawer({ open, onClose, title, subtitle, children, footer }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label={title}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onClose}
          />
          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md h-full bg-[var(--st-card)] border-l border-[var(--st-border)] flex flex-col shadow-2xl"
          >
            <div className="px-5 py-4 border-b border-[var(--st-border)] flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-base font-semibold text-[var(--st-text)] truncate">{title}</h2>
                {subtitle ? <p className="text-xs text-[var(--st-text-muted)] mt-0.5 truncate">{subtitle}</p> : null}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="p-1.5 rounded-lg text-[var(--st-text-muted)] hover:text-[var(--st-text)] hover:bg-[var(--st-elevated)] cursor-pointer studio-focus"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
            {footer ? (
              <div className="px-5 py-3.5 border-t border-[var(--st-border)] bg-[var(--st-sidebar)] flex items-center justify-end gap-2">
                {footer}
              </div>
            ) : null}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
