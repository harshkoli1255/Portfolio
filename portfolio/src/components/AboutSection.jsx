import React from 'react';
import { GraduationCap, Target, CheckCircle2 } from 'lucide-react';

export default function AboutSection({ profile, projectCount = 6, prCount = 3, education = [] }) {
  const name = profile?.name || 'Harsh Koli';
  const bio = profile?.bio || 'I am a software engineer focused on building robust distributed systems, high-performance web applications, and intuitive developer tools. I care deeply about clean code, developer experience, and reliable architecture.';

  const defaultEducation = education.length > 0 ? education : [
    {
      institution: 'Savitribai Phule Pune University',
      degree: 'B.Tech in Computer Science & Engineering',
      year: '2019 - 2023',
      grade: 'First Class with Distinction (8.7 CGPA)'
    }
  ];

  const technicalInterests = [
    { title: 'Distributed Systems & Observability', desc: 'CNCF OpenTelemetry collector pipelines, distributed trace propagation, and high-throughput telemetry processors.' },
    { title: 'Modern Full-Stack Architecture', desc: 'React 19, Next.js, Go/Node.js microservices, gRPC, and high-performance relational & vector databases.' },
    { title: 'AI & Retrieval-Augmented Generation', desc: 'Agentic workflows, LangChain / LlamaIndex vector embeddings, and autonomous problem-solving systems.' },
    { title: 'Open-Source Infrastructure', desc: 'Upstream contribution culture, peer-reviewed engineering, and production-grade CI/CD automation.' },
  ];

  const currentGoals = [
    'Expanding contributions to CNCF OpenTelemetry collector and JS ecosystem components',
    'Architecting resilient distributed storage engines with LSM-tree indexing algorithms',
    'Applying WebGL / Three.js 3D spatial computing for intuitive developer tooling interfaces'
  ];

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-14">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1829] border border-[#A855F7]/30 text-xs font-pixel text-[#C084FC]">
          <span>📜 Chapter 01 // The Architect's Lore</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-pixel mt-3 leading-tight">
          Precision, craftsmanship & open-source passion
        </h2>
        <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
          Bridging system internals, distributed data pipelines, and delightful interactive software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column (7 cols): Narrative & Education */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Main Lore Card */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-pixel font-bold text-white flex items-center gap-2">
              <span>📖 Background & Philosophy</span>
            </h3>
            <div className="space-y-4 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
              <p>
                {bio}
              </p>
              <p>
                I thrive at the intersection of backend performance and frontend elegance. Whether designing distributed event ingestors, profiling query latencies, or crafting 3D spatial interfaces in Three.js, I treat software engineering as an art form built on discipline and empathy for the end user.
              </p>
              <p>
                As an active open-source contributor to CNCF OpenTelemetry, I engage in rigorous peer reviews, maintain upstream conformance, and build software that powers world-class observability systems.
              </p>
            </div>
          </div>

          {/* Academic Pedigree (Enchanted Books) */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-base sm:text-lg font-pixel font-bold text-white">
              <span className="text-xl">📘</span>
              <span>Academic Pedigree (Enchanted Codex)</span>
            </div>
            
            <div className="space-y-4">
              {defaultEducation.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-[#00F0FF] pl-4 py-1 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-pixel text-sm text-white">{edu.degree}</span>
                    <span className="text-xs font-mono text-[#00F0FF] bg-[#00F0FF]/10 px-2 py-0.5 border border-[#00F0FF]/30 self-start">
                      {edu.year}
                    </span>
                  </div>
                  <div className="text-xs text-zinc-400 font-sans">{edu.institution}</div>
                  {edu.grade && (
                    <div className="text-xs font-pixel text-emerald-400">{edu.grade}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Current Quests */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-base sm:text-lg font-pixel font-bold text-white">
              <span className="text-xl">⚔️</span>
              <span>Active Quests & Technical Focus</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-zinc-300 font-sans">
              {currentGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="text-[#84CC16] font-pixel mt-0.5">✔</span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Column (5 cols): Metrics & Interest Pillars */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Metrics Grid (Minecraft Inventory Slots) */}
          <div className="grid grid-cols-2 gap-4">
            <div className="surface-card p-5 text-center">
              <div className="text-2xl sm:text-3xl font-pixel font-extrabold text-[#00F0FF]">
                35+
              </div>
              <div className="text-[11px] font-pixel text-zinc-400 mt-1 uppercase tracking-wider">
                📦 Repos in Chest
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-2xl sm:text-3xl font-pixel font-extrabold text-[#84CC16]">
                {prCount || 3}
              </div>
              <div className="text-[11px] font-pixel text-zinc-400 mt-1 uppercase tracking-wider">
                💎 CNCF PRs
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-2xl sm:text-3xl font-pixel font-extrabold text-[#F59E0B]">
                {projectCount || 6}
              </div>
              <div className="text-[11px] font-pixel text-zinc-400 mt-1 uppercase tracking-wider">
                🛠️ Crafted Systems
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-2xl sm:text-3xl font-pixel font-extrabold text-[#EF4444]">
                100%
              </div>
              <div className="text-[11px] font-pixel text-zinc-400 mt-1 uppercase tracking-wider">
                ⚡ Real Code
              </div>
            </div>
          </div>

          {/* Technical Interest Pillars */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <h3 className="text-xs font-pixel font-bold text-white uppercase tracking-wider">
              ✦ Core Engineering Pillars
            </h3>
            
            <div className="space-y-4">
              {technicalInterests.map((interest, idx) => (
                <div key={idx} className="space-y-1">
                  <h4 className="text-xs font-pixel font-bold text-white flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00F0FF]" />
                    <span>{interest.title}</span>
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-sans pl-3.5">
                    {interest.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
