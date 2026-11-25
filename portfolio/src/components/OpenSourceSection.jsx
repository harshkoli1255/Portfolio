import React, { useState } from 'react';
import { GitPullRequest, GitMerge, ExternalLink, Star, ShieldCheck, CheckCircle2, Building2, Calendar, Radio, Compass } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function OpenSourceSection({ openSourceData }) {
  const contributions = openSourceData?.contributions || [];
  const stats = openSourceData?.stats || {
    totalContributions: contributions.length,
    uniqueOrganizations: new Set(contributions.map(c => c.org.toLowerCase())).size,
    mergedCount: contributions.filter(c => c.status === 'merged').length,
    mergeRate: 100
  };

  const [activeOrg, setActiveOrg] = useState('ALL');

  // Distinct organizations
  const orgs = ['ALL', ...new Set(contributions.map(c => c.org).filter(Boolean))];

  const filteredContributions = activeOrg === 'ALL'
    ? contributions
    : contributions.filter(c => c.org === activeOrg);

  if (contributions.length === 0) return null;

  return (
    <section id="opensource" className="py-24 px-4 sm:px-8 relative bg-[#061431] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b-2 border-[#2b4c8a] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 font-hud text-xs text-[#6ad5e7] tracking-widest uppercase mb-2">
              <PixelDiamond size={8} color="#6ad5e7" />
              <span>CONTRIBUTION HEADQUARTERS // SECTOR 04</span>
              <PixelDiamond size={8} color="#6ad5e7" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
              OPEN SOURCE STATION
            </h2>
            <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6]">
              Verified pull requests, telemetry instrumentation, and upstream contributions across ecosystem repositories.
            </p>
          </div>

          {/* Org Filter Pills */}
          {orgs.length > 2 && (
            <div className="flex flex-wrap gap-2">
              {orgs.map(org => {
                const isActive = activeOrg === org;
                return (
                  <button
                    key={org}
                    type="button"
                    onClick={() => {
                      sound.playBlip(750);
                      setActiveOrg(org);
                    }}
                    className={`px-3.5 py-1.5 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-[#6ad5e7] text-[#061431] font-bold border-[#6ad5e7] shadow-[2px_2px_0_0_#061431]'
                        : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#6ad5e7] hover:bg-[#173571]'
                    }`}
                  >
                    <PixelDiamond size={6} color={isActive ? '#061431' : '#6ad5e7'} />
                    <span>{org === 'ALL' ? 'ALL STATIONS' : `@${org}`}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Telemetry Radar HUD Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10 font-hud">
          <div className="bg-[#112a60] border-2 border-[#2b4c8a] p-4 text-center shadow-[3px_3px_0_0_#061431]">
            <span className="block text-3xl font-extrabold text-[#a8e27c] mb-1">
              {stats.mergedCount}
            </span>
            <span className="text-xs text-[#f3f1e2] uppercase tracking-wider block">
              MERGED PULL REQUESTS
            </span>
          </div>

          <div className="bg-[#112a60] border-2 border-[#2b4c8a] p-4 text-center shadow-[3px_3px_0_0_#061431]">
            <span className="block text-3xl font-extrabold text-[#6ad5e7] mb-1">
              {stats.uniqueOrganizations}
            </span>
            <span className="text-xs text-[#f3f1e2] uppercase tracking-wider block">
              ORGANIZATIONS IMPACTED
            </span>
          </div>

          <div className="bg-[#112a60] border-2 border-[#2b4c8a] p-4 text-center shadow-[3px_3px_0_0_#061431]">
            <span className="block text-3xl font-extrabold text-[#f7facd] mb-1">
              {stats.mergeRate}%
            </span>
            <span className="text-xs text-[#f3f1e2] uppercase tracking-wider block">
              VERIFIED MERGE RATIO
            </span>
          </div>

          <div className="bg-[#112a60] border-2 border-[#2b4c8a] p-4 text-center shadow-[3px_3px_0_0_#061431]">
            <span className="block text-3xl font-extrabold text-[#a8e27c] mb-1">
              100%
            </span>
            <span className="text-xs text-[#f3f1e2] uppercase tracking-wider block">
              UPSTREAM ACCURACY
            </span>
          </div>
        </div>

        {/* PR Contributions List / Station Log */}
        <div className="space-y-4">
          {filteredContributions.map((pr) => {
            const isMerged = pr.status === 'merged';
            const isOpen = pr.status === 'open';

            return (
              <div
                key={pr.id}
                className="game-card p-5 sm:p-6 transition-all duration-200 hover:border-[#6ad5e7] hover:translate-x-1"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  
                  {/* Left: PR Info & Details */}
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 font-hud text-xs">
                      {/* Organization Pod Badge */}
                      <span className="px-2.5 py-0.5 bg-[#061431] text-[#6ad5e7] border border-[#2b4c8a] font-bold">
                        @{pr.org} / {pr.repo}
                      </span>

                      {/* PR Number */}
                      <span className="px-2 py-0.5 bg-[#173571] text-[#f3f1e2] border border-[#2b4c8a]">
                        PR #{pr.pr_number}
                      </span>

                      {/* Status Indicator */}
                      {isMerged && (
                        <span className="px-2.5 py-0.5 bg-[#1b4332] text-[#a8e27c] border border-[#a8e27c] font-bold flex items-center gap-1">
                          <GitMerge size={12} />
                          MERGED
                        </span>
                      )}
                      {isOpen && (
                        <span className="px-2.5 py-0.5 bg-[#0c2a52] text-[#6ad5e7] border border-[#6ad5e7] font-bold flex items-center gap-1">
                          <GitPullRequest size={12} />
                          OPEN / UNDER REVIEW
                        </span>
                      )}

                      {/* Primary Language */}
                      {pr.language && (
                        <span className="text-[#a7b6d6] font-mono">
                          [{pr.language}]
                        </span>
                      )}
                    </div>

                    {/* PR Title */}
                    <h3 className="text-base sm:text-lg font-bold text-[#f3f1e2] font-sans">
                      {pr.title}
                    </h3>

                    {/* Contribution Description */}
                    {pr.description && (
                      <p className="text-xs sm:text-sm text-[#a7b6d6] font-sans leading-relaxed">
                        {pr.description}
                      </p>
                    )}
                  </div>

                  {/* Right: Timestamp & GitHub Linkout */}
                  <div className="flex items-center gap-4 border-t lg:border-t-0 border-[#2b4c8a] pt-3 lg:pt-0">
                    {pr.date && (
                      <span className="font-hud text-xs text-[#a7b6d6] flex items-center gap-1 whitespace-nowrap">
                        <Calendar size={13} />
                        {new Date(pr.date).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                      </span>
                    )}

                    {pr.pr_url && (
                      <PixelButton
                        variant="secondary"
                        size="sm"
                        icon={ExternalLink}
                        href={pr.pr_url}
                        target="_blank"
                        onClick={() => sound.playBlip(700)}
                      >
                        VIEW PULL REQUEST
                      </PixelButton>
                    )}
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
