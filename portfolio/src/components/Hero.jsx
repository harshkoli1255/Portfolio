import React, { Suspense, lazy, useState } from 'react';
import { ArrowRight, ArrowUpRight, GitMerge, Layers, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';

const WorldCanvas = lazy(() => import('./three/WorldCanvas'));

export default function Hero({
  profile,
  projects = [],
  contributions = [],
  skills = [],
  scrollProgressRef,
  onNavigate,
  onSelectProject,
}) {
  const featured = projects.filter((p) => p.published).slice(0, 3);
  const [broken, setBroken] = useState({});

  const roleTitle = profile?.title || 'Software Developer & Open Source Contributor';

  return (
    <div className="max-w-[1200px] mx-auto px-6">
      {/* Asymmetric Two-Column Hero */}
      <section className="py-12 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <p className="text-xs font-mono text-[#A8C5AD] tracking-wide">
            {roleTitle}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#F4F5F2] leading-[1.06] tracking-[-0.03em]">
            {profile?.name || 'Harsh Koli'}
          </h1>

          <p className="text-base sm:text-lg text-[#A1AAA3] leading-relaxed max-w-[48ch]">
            Building distributed backend systems, full-stack web applications, AI retrieval pipelines, and upstream CNCF OpenTelemetry contributions.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate?.('/work')}
              className="btn-primary"
            >
              <span>View My Work</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>

            {profile?.github && (
              <a
                className="btn-secondary"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon size={15} />
                <span>GitHub</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-[#7D877F]">
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#F4F5F2] transition-colors"
              >
                <LinkedinIcon size={13} />
                <span>LinkedIn</span>
              </a>
            )}

            <button
              type="button"
              onClick={() => onNavigate?.('/contact')}
              className="inline-flex items-center gap-1.5 hover:text-[#F4F5F2] transition-colors cursor-pointer"
            >
              <Mail size={13} aria-hidden="true" />
              <span>Contact</span>
            </button>

            {profile?.location && (
              <span className="font-mono">{profile.location}</span>
            )}
          </div>
        </div>

        {/* Contained Three.js Connected Systems Canvas */}
        <div className="lg:col-span-6">
          <div className="w-full h-[280px] sm:h-[360px] lg:h-[420px] rounded-lg bg-[#111411] border border-[#292E2A] overflow-hidden relative">
            <Suspense fallback={<div className="w-full h-full bg-[#111411]" />}>
              <WorldCanvas scrollProgressRef={scrollProgressRef} />
            </Suspense>
            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-[#7D877F] pointer-events-none">
              <span>Connected Systems</span>
              <span>Interactive 3D Topology</span>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects Preview (Solid Surfaces, Consistent Aspect Ratio) */}
      {featured.length > 0 && (
        <section className="py-16 border-t border-[#292E2A] space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-mono text-[#A8C5AD]">Selected Work</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#F4F5F2] mt-1">
                Featured Projects
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate?.('/work')}
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A8C5AD] hover:text-[#F4F5F2] transition-colors cursor-pointer self-start sm:self-auto"
            >
              <span>All Projects</span>
              <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>

          <div className={`grid grid-cols-1 ${featured.length === 1 ? 'md:grid-cols-1 max-w-2xl' : featured.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-3'} gap-6`}>
            {featured.map((project, idx) => {
              const key = project.id || idx;
              return (
                <article
                  key={key}
                  onClick={() => onSelectProject?.(project)}
                  className="surface-panel overflow-hidden cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#111411] border-b border-[#292E2A]">
                      {project.cover_image && !broken[key] ? (
                        <img
                          src={project.cover_image}
                          alt={project.title}
                          loading="lazy"
                          onError={() => setBroken((prev) => ({ ...prev, [key]: true }))}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#111411]">
                          <span className="text-xs font-mono text-[#7D877F] mb-1.5">
                            {project.category || 'Software Engineering'}
                          </span>
                          <span className="text-base font-display font-semibold text-[#F4F5F2]">
                            {project.title}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-6 space-y-2">
                      <div className="text-[11px] font-mono text-[#A8C5AD]">
                        {project.category || 'Engineering'}
                      </div>
                      <h3 className="text-lg font-semibold text-[#F4F5F2] group-hover:text-[#A8C5AD] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#A1AAA3] leading-relaxed line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 py-3.5 border-t border-[#292E2A] flex items-center justify-between text-xs font-mono text-[#7D877F]">
                    <span>{(project.tags || []).slice(0, 2).join(' · ')}</span>
                    <ArrowUpRight size={14} className="text-[#A8C5AD]" aria-hidden="true" />
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* Open Source, Brief Intro & Skills Preview */}
      <section className="py-16 border-t border-[#292E2A] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-4">
          <p className="text-xs font-mono text-[#A8C5AD]">Overview</p>
          <h2 className="text-2xl font-semibold text-[#F4F5F2]">
            Open-source &amp; engineering focus
          </h2>
          <p className="text-sm text-[#A1AAA3] leading-relaxed">
            {profile?.bio || 'Focused on reliable backend services, clean frontend architecture, and peer-reviewed open-source software.'}
          </p>
          <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
            <button
              type="button"
              onClick={() => onNavigate?.('/about')}
              className="text-[#A8C5AD] hover:text-[#F4F5F2] transition-colors cursor-pointer"
            >
              Read full background →
            </button>
            <button
              type="button"
              onClick={() => onNavigate?.('/contact')}
              className="text-[#D1BA96] hover:text-[#F4F5F2] transition-colors cursor-pointer"
            >
              Get in touch →
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <button
            type="button"
            onClick={() => onNavigate?.('/open-source')}
            className="w-full surface-panel p-5 text-left cursor-pointer flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A8C5AD]">
                <GitMerge size={14} aria-hidden="true" />
                <span>Open Source ({contributions.length})</span>
              </div>
              <div className="text-base font-medium text-[#F4F5F2]">
                CNCF OpenTelemetry &amp; Upstream Pull Requests
              </div>
            </div>
            <ArrowRight size={16} className="text-[#A8C5AD] flex-shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate?.('/skills')}
            className="w-full surface-panel p-5 text-left cursor-pointer flex items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-[#D1BA96]">
                <Layers size={14} aria-hidden="true" />
                <span>Technical Directory ({skills.length} skills)</span>
              </div>
              <div className="text-base font-medium text-[#F4F5F2]">
                Languages, Backend Systems, Databases &amp; Infrastructure
              </div>
            </div>
            <ArrowRight size={16} className="text-[#D1BA96] flex-shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
