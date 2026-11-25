import React from 'react';
import { ArrowDown, Download, ExternalLink, Mail, MapPin, Terminal, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ profile, projectCount = 5, prCount = 3 }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Software Developer & Open Source Contributor';
  const tagline = profile?.tagline || 'I build meaningful software, explore emerging technologies, and contribute to open-source systems.';
  const bio = profile?.bio || 'Specializing in distributed systems, modern web architectures, and high-performance interactive interfaces.';
  const location = profile?.location || 'San Francisco & Remote';
  const status = profile?.status || 'Available for full-time roles & high-impact projects';
  const avatarUrl = profile?.avatar_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80';

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] sm:min-h-screen flex items-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center w-full">
        
        {/* Left Column (7 cols): Editorial Developer Introduction */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6">
          
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span>{status}</span>
          </div>

          {/* Heading with Name & Title */}
          <div className="space-y-3">
            <span className="text-sm sm:text-base font-medium text-secondary">
              Hey, I'm
            </span>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-base-content leading-[1.08]">
              {name}
            </h1>
            <p className="text-xl sm:text-2xl font-semibold text-primary">
              {title}
            </p>
          </div>

          {/* Concise Bio / Technical Statement */}
          <p className="text-base sm:text-lg text-secondary max-w-xl leading-relaxed">
            {tagline} {bio}
          </p>

          {/* Location & Meta info */}
          <div className="flex items-center gap-4 text-xs sm:text-sm text-secondary font-mono">
            <span className="flex items-center gap-1.5">
              <MapPin size={15} className="text-primary" />
              {location}
            </span>
            <span className="text-base-content/20">•</span>
            <span>{projectCount} Projects</span>
            <span className="text-base-content/20">•</span>
            <span>{prCount} Open Source PRs</span>
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-base-content text-base-100 font-medium text-sm hover:opacity-90 active:scale-95 transition-all shadow-sm"
            >
              <span>View My Work</span>
              <ArrowDown size={15} />
            </a>

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                download="CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-base-300 text-base-content border border-base-content/10 font-medium text-sm hover:border-primary/40 hover:bg-base-200 active:scale-95 transition-all"
              >
                <Download size={15} />
                <span>Resume (PDF)</span>
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 font-medium text-sm hover:bg-primary/20 active:scale-95 transition-all"
            >
              <Mail size={15} />
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Clean Social Relays */}
          <div className="flex items-center gap-4 pt-2 text-secondary">
            <span className="text-xs uppercase tracking-wider text-secondary/60 font-mono">
              Find me on:
            </span>
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-base-content transition-colors"
                title="GitHub"
              >
                <GithubIcon size={18} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-base-content transition-colors"
                title="LinkedIn"
              >
                <LinkedinIcon size={18} />
              </a>
            )}
            {profile?.email && (
              <a
                href={`mailto:${profile.email}`}
                className="hover:text-base-content transition-colors"
                title="Email"
              >
                <Mail size={18} />
              </a>
            )}
          </div>

        </div>

        {/* Right Column (5 cols): Refined Developer Profile & System Overview Card */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md">
            
            {/* Ambient subtle glow background */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-primary/10 via-primary/5 to-transparent blur-xl pointer-events-none"></div>

            {/* Clean Developer Surface Card */}
            <div className="relative surface-card p-6 sm:p-7 space-y-6">
              
              {/* Card Header: Avatar & Quick Status */}
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-primary/30 flex-shrink-0">
                  <img
                    src={avatarUrl}
                    alt={name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-base text-base-content">
                    {name}
                  </span>
                  <span className="text-xs text-secondary font-mono">
                    @saadeghi / github
                  </span>
                  <div className="flex items-center gap-1.5 mt-1 text-xs text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                    <span>Ready for hire</span>
                  </div>
                </div>
              </div>

              {/* Code/Architecture Focus Highlight */}
              <div className="p-3.5 rounded-lg bg-base-200 border border-base-content/6 font-mono text-xs space-y-2">
                <div className="text-secondary/70 flex items-center justify-between pb-1 border-b border-base-content/6">
                  <span>// ACTIVE FOCUS</span>
                  <span className="text-primary font-semibold">2026</span>
                </div>
                <div className="space-y-1 text-base-content/90">
                  <div className="flex justify-between">
                    <span className="text-secondary">Core Stack:</span>
                    <span className="font-medium">React 19, TypeScript, Go</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Architecture:</span>
                    <span className="font-medium">Distributed Backends</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-secondary">Open Source:</span>
                    <span className="font-medium text-emerald-400">Active Upstream</span>
                  </div>
                </div>
              </div>

              {/* Key Verified Stats Bar */}
              <div className="grid grid-cols-3 gap-2 text-center pt-1">
                <div className="p-2.5 rounded-lg bg-base-200/60 border border-base-content/6">
                  <span className="block text-lg font-bold text-base-content font-mono">
                    {projectCount}
                  </span>
                  <span className="text-[11px] text-secondary font-medium">
                    Projects
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-base-200/60 border border-base-content/6">
                  <span className="block text-lg font-bold text-primary font-mono">
                    {prCount}
                  </span>
                  <span className="text-[11px] text-secondary font-medium">
                    Merged PRs
                  </span>
                </div>
                <div className="p-2.5 rounded-lg bg-base-200/60 border border-base-content/6">
                  <span className="block text-lg font-bold text-base-content font-mono">
                    7+
                  </span>
                  <span className="text-[11px] text-secondary font-medium">
                    Years Exp
                  </span>
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
