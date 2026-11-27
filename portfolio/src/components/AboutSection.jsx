import React from 'react';

export default function AboutSection({ profile, projectCount = 6, prCount = 3, education = [] }) {
  const bio =
    profile?.bio ||
    'I am a software engineer focused on building robust distributed systems, high-performance web applications, and intuitive developer tools. I care deeply about clean code, developer experience, and reliable architecture.';

  const defaultEducation =
    education.length > 0
      ? education
      : [
          {
            institution: 'Savitribai Phule Pune University',
            degree: 'B.Tech in Computer Science & Engineering',
            year: '2019 - 2023',
            grade: 'First Class with Distinction (8.7 CGPA)',
          },
        ];

  const technicalInterests = [
    {
      title: 'Distributed Systems & Observability',
      desc: 'CNCF OpenTelemetry collector pipelines, distributed trace propagation, and high-throughput telemetry processors.',
    },
    {
      title: 'Modern Full-Stack Architecture',
      desc: 'React 19, Next.js, Go/Node.js microservices, gRPC, and high-performance relational & vector databases.',
    },
    {
      title: 'AI & Retrieval-Augmented Generation',
      desc: 'Agentic workflows, LangChain / LlamaIndex vector embeddings, and autonomous problem-solving systems.',
    },
    {
      title: 'Open-Source Infrastructure',
      desc: 'Upstream contribution culture, peer-reviewed engineering, and production-grade CI/CD automation.',
    },
  ];

  const currentGoals = [
    'Expanding contributions to CNCF OpenTelemetry collector and JS ecosystem components',
    'Architecting resilient distributed storage engines with LSM-tree indexing algorithms',
    'Applying WebGL / Three.js 3D spatial computing for intuitive developer tooling interfaces',
  ];

  return (
    <section
      id="about"
      className="relative z-20 w-full bg-[#F7F3E9] text-[#0F2753] py-20 sm:py-28 border-y-4 border-[#0F2753]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Top Checkerboard Stepped Divider */}
        <div className="pixel-divider w-full mb-12" />

        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0F2753] border-2 border-[#0F2753] text-xs font-jersey text-[#BEF264] tracking-wider">
            <span>📜 Chapter 01 // The Architect&apos;s Lore</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-jersey text-[#0F2753] mt-3 leading-tight tracking-wide">
            Harsh Koli is an upstream <span className="text-[#1D4ED8]">systems architect</span>.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed font-sans">
            Bridging system internals, distributed data pipelines, and delightful interactive software.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column (7 cols): Parchment Lore Cards */}
          <div className="lg:col-span-7 space-y-8">
            {/* Main Lore Card (Double Gold Hairline Parchment Style) */}
            <div className="paper-card p-6 sm:p-8 space-y-5">
              {/* Guide Avatar Header */}
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-300">
                <div className="w-12 h-12 bg-[#0F2753] border-2 border-[#D4AF37] flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
                  👨‍💻
                </div>
                <div>
                  <div className="text-xs font-jersey text-[#B45309] tracking-widest uppercase">
                    THE ARCHITECT&apos;S CODEX
                  </div>
                  <div className="text-base font-jersey text-[#0F2753] tracking-wide">
                    Your quest through distributed systems starts here.
                  </div>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-700 leading-relaxed font-sans">
                <p>{bio}</p>
                <p>
                  I thrive at the intersection of backend performance and frontend elegance. Whether designing
                  distributed event ingestors, profiling query latencies, or crafting 3D spatial interfaces in
                  Three.js, I treat software engineering as an art form built on discipline and empathy for the end
                  user.
                </p>
                <p>
                  As an active open-source contributor to CNCF OpenTelemetry, I engage in rigorous peer reviews,
                  maintain upstream conformance, and build software that powers world-class observability systems.
                </p>
              </div>
            </div>

            {/* Academic Pedigree */}
            <div className="paper-card p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-jersey font-bold text-[#0F2753]">
                <span className="text-xl" aria-hidden="true">📘</span>
                <span className="tracking-wide">Academic Pedigree (Enchanted Codex)</span>
              </div>

              <div className="space-y-4">
                {defaultEducation.map((edu, idx) => (
                  <div key={idx} className="border-l-2 border-[#1D4ED8] pl-4 py-1 space-y-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <span className="font-pixel text-sm font-bold text-[#0F2753]">{edu.degree}</span>
                      <span className="text-xs font-mono text-[#1D4ED8] bg-blue-100 px-2 py-0.5 border border-blue-300 self-start">
                        {edu.year}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 font-sans">{edu.institution}</div>
                    {edu.grade && <div className="text-xs font-pixel text-emerald-700">{edu.grade}</div>}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Quests */}
            <div className="paper-card p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2.5 text-base sm:text-lg font-jersey font-bold text-[#0F2753]">
                <span className="text-xl" aria-hidden="true">⚔️</span>
                <span className="tracking-wide">Active Quests & Technical Focus</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-sans">
                {currentGoals.map((goal, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-emerald-700 font-pixel mt-0.5" aria-hidden="true">✔</span>
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column (5 cols): Isometric Artwork + Metrics + Interest Pillars */}
          <div className="lg:col-span-5 space-y-6">
            {/* Chamfered Voxel World Preview Card */}
            <div className="chamfer-card border-2 border-[#0F2753] bg-[#0F2753] overflow-hidden shadow-lg">
              <img
                src="/assets/world/hero/yugaantar_hero_bg.jpg"
                alt="Harsh Koli Voxel Systems Realm"
                loading="lazy"
                decoding="async"
                className="w-full h-48 sm:h-56 object-cover object-center"
              />
              <div className="px-4 py-2.5 flex items-center justify-between text-[11px] font-mono text-zinc-200 bg-[#0F2753]">
                <span>OUR VOXEL REALM</span>
                <span className="text-[#BEF264]">CNCF // SYSTEMS</span>
              </div>
            </div>

            {/* Technical Interest Pillars */}
            <div className="paper-card p-6 sm:p-7 space-y-4">
              <h3 className="text-sm font-jersey text-[#B45309] uppercase tracking-widest">
                ✦ CORE ENGINEERING PILLARS
              </h3>

              <div className="space-y-4">
                {technicalInterests.map((interest, idx) => (
                  <div key={idx} className="space-y-1">
                    <h4 className="text-xs font-pixel font-bold text-[#0F2753] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#1D4ED8]" aria-hidden="true" />
                      <span>{interest.title}</span>
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed font-sans pl-3.5">{interest.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Yugaantar-style 4-Column Stat Counters Row */}
        <div className="mt-14 pt-10 border-t border-slate-300 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          <div className="border-l-2 border-slate-300 pl-4">
            <div className="text-4xl sm:text-5xl font-jersey text-[#0F2753] tabular-nums tracking-wider">35+</div>
            <div className="text-[11px] font-jersey text-slate-600 uppercase tracking-widest mt-1">REPOSITORIES</div>
          </div>

          <div className="border-l-2 border-slate-300 pl-4">
            <div className="text-4xl sm:text-5xl font-jersey text-[#047857] tabular-nums tracking-wider">
              {prCount || 3}
            </div>
            <div className="text-[11px] font-jersey text-slate-600 uppercase tracking-widest mt-1">
              CNCF PULL REQUESTS
            </div>
          </div>

          <div className="border-l-2 border-slate-300 pl-4">
            <div className="text-4xl sm:text-5xl font-jersey text-[#B45309] tabular-nums tracking-wider">
              {projectCount || 6}
            </div>
            <div className="text-[11px] font-jersey text-slate-600 uppercase tracking-widest mt-1">
              CRAFTED SYSTEMS
            </div>
          </div>

          <div className="border-l-2 border-slate-300 pl-4">
            <div className="text-4xl sm:text-5xl font-jersey text-[#BE123C] tabular-nums tracking-wider">100%</div>
            <div className="text-[11px] font-jersey text-slate-600 uppercase tracking-widest mt-1">VERIFIED CODE</div>
          </div>
        </div>

        {/* Bottom Checkerboard Stepped Divider */}
        <div className="pixel-divider w-full mt-14" />
      </div>
    </section>
  );
}
