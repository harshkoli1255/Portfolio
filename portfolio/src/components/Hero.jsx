import React from 'react';
import { ArrowDown, Download, ExternalLink, Mail, MapPin, Sparkles, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

export default function Hero({ profile, projectCount = 6, prCount = 3, scrollProgress = 0 }) {
  const name = profile?.name || 'Harsh Koli';
  const title = profile?.title || 'Systems & Full-Stack Developer';
  const tagline = profile?.tagline || 'Crafting robust distributed systems, upstream open-source code, and interactive web experiences.';
  const location = profile?.location || 'San Francisco & Remote';
  const status = profile?.status || 'Available for full-time roles & high-impact engineering';

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-12 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto pointer-events-none"
    >
      {/* ================= TOP EDITORIAL HEADER ================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pointer-events-auto w-full">
        {/* Availability Pill */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-sm text-xs font-semibold text-slate-800 self-start">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>{status}</span>
        </div>

        {/* Minimal Monogram & Coordinates */}
        <div className="hidden sm:flex items-center gap-3 text-xs font-mono text-slate-700 bg-white/60 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-white/40">
          <MapPin size={13} className="text-purple-600" />
          <span>{location}</span>
          <span className="text-slate-400">•</span>
          <span>35+ Repos</span>
          <span className="text-slate-400">•</span>
          <span className="text-emerald-700 font-semibold">CNCF OpenTelemetry Contributor</span>
        </div>
      </div>

      {/* ================= CENTER VIEWPORT WINDOW ================= */}
      {/* This area gives full visibility to the 3D Character & 3D Typography */}
      <div className="flex-1 flex flex-col items-center justify-center text-center my-auto py-12 pointer-events-none select-none">
        {/* Subtle decorative guide label */}
        <div 
          className="transition-opacity duration-300"
          style={{ opacity: Math.max(0, 1 - scrollProgress * 2.5) }}
        >
          <span className="text-xs uppercase tracking-[0.25em] font-mono text-slate-800/80 font-bold px-3 py-1 rounded-full bg-white/40 backdrop-blur-sm border border-white/30">
            Interactive 3D Experience // Scroll to Orbit
          </span>
        </div>
      </div>

      {/* ================= BOTTOM ACTION & EDITORIAL BAR ================= */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end pointer-events-auto w-full mt-auto">
        
        {/* Left (5 cols): Name & Headline */}
        <div className="md:col-span-5 space-y-1.5 text-center sm:text-left">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-none">
            {name}
          </h1>
          <p className="text-sm sm:text-base font-semibold text-purple-800">
            {title}
          </p>
          <p className="text-xs sm:text-sm text-slate-700 max-w-md leading-relaxed mx-auto sm:mx-0">
            {tagline}
          </p>
        </div>

        {/* Center (3 cols): Scroll Cue */}
        <div className="hidden md:flex md:col-span-3 flex-col items-center justify-center text-center">
          <a
            href="#about"
            className="group flex flex-col items-center gap-1.5 text-slate-700 hover:text-slate-950 transition-colors"
          >
            <span className="text-[11px] font-mono uppercase tracking-widest font-semibold">
              Explore Chapters
            </span>
            <div className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-md border border-white/60 shadow-sm flex items-center justify-center group-hover:scale-110 transition-transform">
              <ChevronDown size={16} className="text-purple-600 animate-bounce" />
            </div>
          </a>
        </div>

        {/* Right (4 cols): Action CTAs & Socials */}
        <div className="md:col-span-4 flex flex-col items-center sm:items-end gap-3">
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white font-semibold text-xs hover:bg-slate-800 active:scale-95 transition-all shadow-md"
            >
              <span>Selected Work ({projectCount})</span>
              <ArrowDown size={14} />
            </a>

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                download="Harsh_Koli_CV.pdf"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white/85 text-slate-800 border border-white/60 font-semibold text-xs hover:bg-white active:scale-95 transition-all shadow-sm"
              >
                <Download size={14} className="text-purple-600" />
                <span>Resume</span>
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-purple-600 text-white font-semibold text-xs hover:bg-purple-700 active:scale-95 transition-all shadow-md"
            >
              <Mail size={14} />
              <span>Contact</span>
            </a>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2 text-slate-700">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 flex items-center justify-center hover:text-slate-950 hover:scale-105 transition-all shadow-sm"
                title="GitHub"
              >
                <GithubIcon size={15} />
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 flex items-center justify-center hover:text-slate-950 hover:scale-105 transition-all shadow-sm"
                title="LinkedIn"
              >
                <LinkedinIcon size={15} />
              </a>
            )}
          </div>
        </div>

      </div>
    </section>
  );
}
