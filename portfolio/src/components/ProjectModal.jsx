import React from 'react';
import { X, ExternalLink, Sparkles, Terminal, Activity, Layers, CheckCircle2, Shield } from 'lucide-react';
import { GithubIcon } from './Icons';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function ProjectModal({ project, onClose }) {
  if (!project) return null;

  const metrics = project.metrics || {};
  const tags = Array.isArray(project.tags) ? project.tags : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#040c1d]/85 backdrop-blur-md">
      <div 
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto game-card p-6 sm:p-8 flex flex-col border-2 border-[#2b4c8a] shadow-[0_0_0_2px_#061431,8px_8px_0_0_#061431]"
      >
        {/* Header HUD Bar */}
        <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-6">
          <div className="flex items-center gap-2 font-hud text-xs text-[#a8e27c] uppercase">
            <PixelDiamond size={8} color="#a8e27c" />
            <span>MISSION SCHEMATICS // ACCESS LEVEL: VERIFIED</span>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => {
              sound.playBlip(600);
              onClose();
            }}
            className="p-1.5 bg-[#061431] border-2 border-[#2b4c8a] text-[#f3f1e2] hover:border-[#a8e27c] hover:text-[#a8e27c] transition-all cursor-pointer"
            aria-label="Close Modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Hero Image Banner */}
        <div className="relative h-56 sm:h-72 -mx-6 sm:-mx-8 -mt-2 mb-6 overflow-hidden bg-[#061431] border-y-2 border-[#2b4c8a]">
          <img
            src={project.cover_image || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061431] via-[#061431]/40 to-transparent"></div>

          <div className="absolute bottom-4 left-6 sm:left-8 right-6 flex items-end justify-between">
            <div>
              <QuestBadge variant="cyan" className="mb-2">
                {project.category || 'SYSTEMS'}
              </QuestBadge>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
                {project.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Body Overview */}
        <div className="space-y-6 font-sans">
          <div>
            <h3 className="font-hud text-xs text-[#a8e27c] uppercase tracking-wider mb-2 flex items-center gap-2">
              <PixelDiamond size={6} color="#a8e27c" />
              <span>MISSION OBJECTIVES & SPECIFICATIONS</span>
            </h3>
            <p className="text-sm sm:text-base text-[#f3f1e2]/90 leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Stack Chips */}
          <div>
            <h3 className="font-hud text-xs text-[#6ad5e7] uppercase tracking-wider mb-2">
              DEPLOYED TECHNOLOGIES & LIBRARIES
            </h3>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag, idx) => (
                <span 
                  key={idx} 
                  className="px-2.5 py-1 text-xs font-mono bg-[#061431] text-[#f3f1e2] border border-[#2b4c8a]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Metrics Panel */}
          {metrics && Object.keys(metrics).length > 0 && (
            <div className="bg-[#061431] border-2 border-[#2b4c8a] p-4 font-hud">
              <h4 className="text-xs text-[#f7facd] uppercase tracking-wider mb-3">
                REAL-TIME TELEMETRY STATS
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                {metrics.stars !== undefined && (
                  <div className="bg-[#112a60] p-2 border border-[#2b4c8a]/60">
                    <span className="text-lg font-bold text-[#f7facd] block">{metrics.stars}</span>
                    <span className="text-[10px] text-[#a7b6d6]">STARS</span>
                  </div>
                )}
                {metrics.forks !== undefined && (
                  <div className="bg-[#112a60] p-2 border border-[#2b4c8a]/60">
                    <span className="text-lg font-bold text-[#6ad5e7] block">{metrics.forks}</span>
                    <span className="text-[10px] text-[#a7b6d6]">FORKS</span>
                  </div>
                )}
                <div className="bg-[#112a60] p-2 border border-[#2b4c8a]/60">
                  <span className="text-lg font-bold text-[#a8e27c] block">{project.featured ? 'LEGENDARY' : 'NORMAL'}</span>
                  <span className="text-[10px] text-[#a7b6d6]">TIER</span>
                </div>
                <div className="bg-[#112a60] p-2 border border-[#2b4c8a]/60">
                  <span className="text-lg font-bold text-[#f3f1e2] block">ACTIVE</span>
                  <span className="text-[10px] text-[#a7b6d6]">STATUS</span>
                </div>
              </div>
            </div>
          )}

          {/* Action Links Buttons */}
          <div className="pt-4 border-t-2 border-[#2b4c8a] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {project.github_url && (
                <PixelButton
                  variant="secondary"
                  size="md"
                  icon={GithubIcon}
                  href={project.github_url}
                  target="_blank"
                  onClick={() => sound.playBlip(700)}
                >
                  SOURCE REPO
                </PixelButton>
              )}
              {project.live_url && (
                <PixelButton
                  variant="primary"
                  size="md"
                  icon={ExternalLink}
                  href={project.live_url}
                  target="_blank"
                  onClick={() => sound.playBlip(800)}
                >
                  LAUNCH LIVE DEMO
                </PixelButton>
              )}
            </div>

            <PixelButton
              variant="ghost"
              size="md"
              onClick={() => {
                sound.playBlip(600);
                onClose();
              }}
            >
              CLOSE SCHEMATIC
            </PixelButton>
          </div>

        </div>

      </div>
    </div>
  );
}
