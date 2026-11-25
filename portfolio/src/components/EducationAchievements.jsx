import React, { useState } from 'react';
import { GraduationCap, Award, Trophy, BookmarkCheck, ExternalLink, Calendar, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function EducationAchievements({ education = [], achievements = [], hackathons = [], certifications = [] }) {
  const [activeTab, setActiveTab] = useState(
    education.length > 0 ? 'education' :
    achievements.length > 0 ? 'achievements' :
    hackathons.length > 0 ? 'hackathons' : 'certifications'
  );

  const hasAnyData = education.length > 0 || achievements.length > 0 || hackathons.length > 0 || certifications.length > 0;
  if (!hasAnyData) return null;

  return (
    <section id="vault" className="py-24 px-4 sm:px-8 relative bg-[#0b1f4b] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 font-hud text-xs text-[#f7facd] tracking-widest uppercase mb-2">
            <PixelDiamond size={8} color="#f7facd" />
            <span>ACHIEVEMENT VAULT // SECTOR 07</span>
            <PixelDiamond size={8} color="#f7facd" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
            COLLECTIBLE VAULT
          </h2>
          <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl mx-auto">
            Honors, hackathon placements, academic scrolls, and verified cryptographic licenses.
          </p>
        </div>

        {/* Vault Cabinet Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {education.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playBlip(700); setActiveTab('education'); }}
              className={`px-4 py-2 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'education'
                  ? 'bg-[#a8e27c] text-[#061431] font-bold border-[#a8e27c] shadow-[2px_2px_0_0_#061431]'
                  : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#6ad5e7]'
              }`}
            >
              <GraduationCap size={15} />
              <span>ACADEMIC SCROLLS ({education.length})</span>
            </button>
          )}

          {achievements.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playBlip(750); setActiveTab('achievements'); }}
              className={`px-4 py-2 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'achievements'
                  ? 'bg-[#f7facd] text-[#061431] font-bold border-[#f7facd] shadow-[2px_2px_0_0_#061431]'
                  : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#f7facd]'
              }`}
            >
              <Award size={15} />
              <span>HONOR BADGES ({achievements.length})</span>
            </button>
          )}

          {hackathons.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playBlip(800); setActiveTab('hackathons'); }}
              className={`px-4 py-2 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'hackathons'
                  ? 'bg-[#6ad5e7] text-[#061431] font-bold border-[#6ad5e7] shadow-[2px_2px_0_0_#061431]'
                  : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#6ad5e7]'
              }`}
            >
              <Trophy size={15} />
              <span>HACKATHON TROPHIES ({hackathons.length})</span>
            </button>
          )}

          {certifications.length > 0 && (
            <button
              type="button"
              onClick={() => { sound.playBlip(850); setActiveTab('certifications'); }}
              className={`px-4 py-2 font-hud text-xs uppercase border-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'certifications'
                  ? 'bg-[#a8e27c] text-[#061431] font-bold border-[#a8e27c] shadow-[2px_2px_0_0_#061431]'
                  : 'bg-[#112a60] text-[#f3f1e2] border-[#2b4c8a] hover:border-[#a8e27c]'
              }`}
            >
              <BookmarkCheck size={15} />
              <span>CERTIFICATIONS ({certifications.length})</span>
            </button>
          )}
        </div>

        {/* Collectibles Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* EDUCATION SCROLLS */}
          {activeTab === 'education' && education.map((edu, idx) => (
            <div key={edu.id || idx} className="game-card p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-4 font-hud text-xs">
                  <span className="text-[#a8e27c] flex items-center gap-1.5 font-bold">
                    <GraduationCap size={14} />
                    DEGREE SCROLL
                  </span>
                  <span className="text-[#f7facd]">{edu.year}</span>
                </div>

                <h3 className="text-lg font-bold text-[#f3f1e2] font-sans group-hover:text-[#a8e27c] transition-colors mb-1">
                  {edu.degree}
                </h3>
                <div className="text-sm font-hud text-[#6ad5e7] uppercase mb-2">
                  {edu.institution}
                </div>
                {edu.field && (
                  <p className="text-xs text-[#a7b6d6] font-sans mb-3">
                    Major: {edu.field}
                  </p>
                )}
              </div>

              {edu.grade && (
                <div className="pt-3 border-t border-[#2b4c8a] font-hud text-xs text-[#a8e27c] flex justify-between">
                  <span>SCHOLASTIC RECORD:</span>
                  <span>{edu.grade}</span>
                </div>
              )}
            </div>
          ))}

          {/* HONOR BADGES */}
          {activeTab === 'achievements' && achievements.map((ach, idx) => (
            <div key={ach.id || idx} className="game-card p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-4 font-hud text-xs">
                  <span className="text-[#f7facd] flex items-center gap-1.5 font-bold">
                    <Award size={14} />
                    HONOR MEDAL
                  </span>
                  {ach.year && <span className="text-[#a7b6d6]">{ach.year}</span>}
                </div>

                <h3 className="text-lg font-bold text-[#f3f1e2] font-sans group-hover:text-[#f7facd] transition-colors mb-1">
                  {ach.title}
                </h3>
                {ach.issuer && (
                  <div className="text-sm font-hud text-[#6ad5e7] uppercase mb-2">
                    CONFERRED BY: {ach.issuer}
                  </div>
                )}
                {ach.description && (
                  <p className="text-xs text-[#a7b6d6] font-sans mb-3 leading-relaxed">
                    {ach.description}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[#2b4c8a] font-hud text-xs text-[#f7facd] flex justify-between">
                <span>TIER: DISTINGUISHED</span>
                <span>STATUS: VERIFIED</span>
              </div>
            </div>
          ))}

          {/* HACKATHON TROPHIES */}
          {activeTab === 'hackathons' && hackathons.map((hack, idx) => (
            <div key={hack.id || idx} className="game-card p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-4 font-hud text-xs">
                  <span className="text-[#6ad5e7] flex items-center gap-1.5 font-bold">
                    <Trophy size={14} className="text-[#f7facd]" />
                    TOURNAMENT
                  </span>
                  {hack.year && <span className="text-[#a7b6d6]">{hack.year}</span>}
                </div>

                <h3 className="text-lg font-bold text-[#f3f1e2] font-sans group-hover:text-[#6ad5e7] transition-colors mb-1">
                  {hack.name}
                </h3>
                {hack.placement && (
                  <div className="text-sm font-hud text-[#a8e27c] font-bold uppercase mb-2">
                    PLACEMENT: {hack.placement}
                  </div>
                )}
                {hack.project_built && (
                  <p className="text-xs text-[#a7b6d6] font-sans mb-3">
                    Artifact: {hack.project_built}
                  </p>
                )}
              </div>

              {hack.url && (
                <div className="pt-3 border-t border-[#2b4c8a]">
                  <a
                    href={hack.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-hud text-xs text-[#6ad5e7] hover:text-[#a8e27c]"
                  >
                    <span>INSPECT TOURNAMENT LOG</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          ))}

          {/* CERTIFICATIONS */}
          {activeTab === 'certifications' && certifications.map((cert, idx) => (
            <div key={cert.id || idx} className="game-card p-6 flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-4 font-hud text-xs">
                  <span className="text-[#a8e27c] flex items-center gap-1.5 font-bold">
                    <BookmarkCheck size={14} />
                    LICENSE
                  </span>
                  {cert.issue_date && <span className="text-[#a7b6d6]">{cert.issue_date}</span>}
                </div>

                <h3 className="text-lg font-bold text-[#f3f1e2] font-sans group-hover:text-[#a8e27c] transition-colors mb-1">
                  {cert.name}
                </h3>
                {cert.issuer && (
                  <div className="text-sm font-hud text-[#6ad5e7] uppercase mb-2">
                    ISSUER: {cert.issuer}
                  </div>
                )}
                {cert.credential_id && (
                  <p className="text-xs font-mono text-[#a7b6d6] mb-3">
                    ID: {cert.credential_id}
                  </p>
                )}
              </div>

              {cert.url && (
                <div className="pt-3 border-t border-[#2b4c8a]">
                  <a
                    href={cert.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-hud text-xs text-[#6ad5e7] hover:text-[#a8e27c]"
                  >
                    <span>VERIFY CREDENTIAL</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              )}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
