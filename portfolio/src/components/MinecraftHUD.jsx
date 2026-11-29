import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/work', label: 'Work' },
  { path: '/open-source', label: 'Open Source' },
  { path: '/skills', label: 'Skills' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' },
];

export default function MinecraftHUD({ profile, currentPath = '/', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLink = (e, path) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate?.(path);
  };

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/')}
          className="flex items-center gap-2.5 text-[#F4F5F2] font-display font-semibold text-[15px] tracking-tight"
          aria-label="Harsh Koli home"
        >
          <span className="w-2 h-2 rounded-xs bg-[#A8C5AD]" aria-hidden="true" />
          <span>{profile?.name || 'Harsh Koli'}</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLink(e, item.path)}
                className={`py-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#F4F5F2] border-b border-[#A8C5AD]'
                    : 'text-[#A1AAA3] hover:text-[#F4F5F2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 py-1.5 px-3 rounded-md border border-[#292E2A] bg-[#161917] text-[#F4F5F2] hover:border-[#A8C5AD] transition-colors whitespace-nowrap"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          )}
        </nav>

        <button
          type="button"
          className="md:hidden w-11 h-11 rounded-md border border-[#292E2A] bg-[#161917] text-[#A1AAA3] hover:text-[#F4F5F2] flex items-center justify-center cursor-pointer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#292E2A] bg-[#0D0F0E] px-6 py-4 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={item.path}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLink(e, item.path)}
                className={`py-3 text-sm border-b border-[#292E2A]/60 last:border-b-0 ${
                  active ? 'text-[#A8C5AD] font-semibold' : 'text-[#A1AAA3] hover:text-[#F4F5F2]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          {profile?.resume_url && (
            <a
              href={profile.resume_url}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
              className="py-3 text-sm font-medium text-[#A8C5AD] inline-flex items-center gap-1.5"
            >
              <span>Resume</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          )}
        </nav>
      )}
    </header>
  );
}
