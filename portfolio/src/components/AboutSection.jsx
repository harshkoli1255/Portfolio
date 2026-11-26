import React from 'react';
import { GraduationCap, Code2, Sparkles, Target, Compass, BookOpen, Layers, CheckCircle2, GitPullRequest } from 'lucide-react';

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
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-purple-600/10 text-purple-700 border border-purple-600/20">
          Chapter 01 // Engineering Narrative
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
          Precision, craftsmanship & open-source passion
        </h2>
        <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
          Bridging system internals, distributed data pipelines, and delightful interactive software.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column (7 cols): Narrative & Education */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Main Narrative Card */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Background & Philosophy</h3>
            <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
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

          {/* Education Card */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-slate-900">
              <GraduationCap size={22} className="text-purple-600" />
              <span>Academic Pedigree</span>
            </div>
            
            <div className="space-y-4">
              {defaultEducation.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-purple-500/40 pl-4 py-1 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <span className="font-bold text-sm sm:text-base text-slate-900">{edu.degree}</span>
                    <span className="text-xs text-purple-700 font-mono font-bold bg-purple-50 px-2.5 py-0.5 rounded-full border border-purple-200 self-start">
                      {edu.year}
                    </span>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600">{edu.institution}</div>
                  {edu.grade && (
                    <div className="text-xs text-emerald-700 font-semibold">{edu.grade}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Current Focus */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5 text-base sm:text-lg font-bold text-slate-900">
              <Target size={22} className="text-purple-600" />
              <span>Active Pursuits & Technical Focus</span>
            </div>
            <ul className="space-y-3 text-sm text-slate-700">
              {currentGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Column (5 cols): Metrics & Interest Pillars */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Metrics Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="surface-card p-5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-purple-700 font-mono">
                35+
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">
                GitHub Repositories
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-mono">
                {prCount || 3}
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">
                CNCF OpenTelemetry PRs
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 font-mono">
                {projectCount || 6}
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">
                Featured Systems
              </div>
            </div>

            <div className="surface-card p-5 text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-rose-600 font-mono">
                100%
              </div>
              <div className="text-xs font-semibold text-slate-600 mt-1 uppercase tracking-wider">
                Real Verified Code
              </div>
            </div>
          </div>

          {/* Technical Interest Pillars */}
          <div className="surface-card p-6 sm:p-8 space-y-4">
            <h3 className="text-base font-bold text-slate-900 uppercase tracking-wider text-xs font-mono">
              Core Engineering Pillars
            </h3>
            
            <div className="space-y-4">
              {technicalInterests.map((interest, idx) => (
                <div key={idx} className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                    <span>{interest.title}</span>
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed pl-3.5">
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
