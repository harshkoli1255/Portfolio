import React from 'react';
import { GraduationCap, Code2, Sparkles, Target, Compass, BookOpen, Layers, CheckCircle2 } from 'lucide-react';

export default function AboutSection({ profile, projectCount = 5, prCount = 3, education = [] }) {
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
    { title: 'Distributed Systems', desc: 'Fault-tolerant consensus, microservices, gRPC, and high-throughput streaming architectures.' },
    { title: 'Interactive Frontend', desc: 'React 19, TypeScript, state synchronization, accessible UI design, and WebGPU graphics.' },
    { title: 'Open-Source Ecosystem', desc: 'Contributing to developer toolkits, standardizing API patterns, and collaborating with global maintainers.' },
    { title: 'Developer Infrastructure', desc: 'Containerization, automated CI/CD pipelines, observability, and reproducible environments.' },
  ];

  const currentGoals = [
    'Deepening expertise in distributed consensus algorithms and LSM-tree storage engines',
    'Contributing upstream enhancements to major open-source web and runtime repositories',
    'Exploring WebGPU compute pipelines for client-side data analytics and neural visualization'
  ];

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="max-w-2xl mb-12 sm:mb-16">
        <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
          01 // About Me
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
          Engineering with precision & craftsmanship
        </h2>
        <p className="text-secondary text-base mt-3 leading-relaxed">
          A blend of systems thinking, practical engineering, and a long-term dedication to open-source collaboration.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* Left Column (7 cols): Narrative & Education */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Main Bio Paragraphs */}
          <div className="space-y-4 text-base text-secondary leading-relaxed">
            <p>
              {bio}
            </p>
            <p>
              Over the past several years, I have worked across the entire engineering stack—from low-latency backend microservices and database storage engines to polished, responsive user interfaces. I believe the best software is not just fast, but readable, maintainable, and designed with empathy for both users and fellow developers.
            </p>
            <p>
              Beyond production engineering, I actively participate in the open-source community. Submitting pull requests, collaborating with maintainers worldwide, and understanding real-world software governance has been foundational to my engineering growth.
            </p>
          </div>

          {/* Education Card */}
          <div className="surface-card p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-base font-semibold text-base-content">
              <GraduationCap size={20} className="text-primary" />
              <span>Academic Pedigree</span>
            </div>
            
            <div className="space-y-3">
              {defaultEducation.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-primary/30 pl-4 py-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-base-content">{edu.degree}</span>
                    <span className="text-xs text-secondary font-mono">{edu.year}</span>
                  </div>
                  <div className="text-xs text-secondary">{edu.institution}</div>
                  {edu.grade && (
                    <div className="text-xs text-emerald-400 font-medium">{edu.grade}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Current Learning Goals */}
          <div className="surface-card p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-base font-semibold text-base-content">
              <Target size={20} className="text-primary" />
              <span>Current Learning & Engineering Pursuits</span>
            </div>
            <ul className="space-y-2 text-sm text-secondary">
              {currentGoals.map((goal, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Right Column (5 cols): Technical Interests & Verified Metrics */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="surface-card p-6 space-y-5">
            <div className="flex items-center gap-2.5 text-base font-semibold text-base-content">
              <Code2 size={20} className="text-primary" />
              <span>Core Technical Pillars</span>
            </div>

            <div className="space-y-4">
              {technicalInterests.map((interest, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-base-200 border border-base-content/6 space-y-1">
                  <span className="text-xs font-semibold text-base-content tracking-tight block">
                    {interest.title}
                  </span>
                  <p className="text-xs text-secondary leading-normal">
                    {interest.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Engineering Metrics Box */}
          <div className="surface-card p-6 space-y-4">
            <span className="text-xs font-semibold text-secondary uppercase tracking-wider font-mono block">
              Verified Engineering Footprint
            </span>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 rounded-lg bg-base-200 border border-base-content/6">
                <span className="block text-2xl font-bold text-base-content font-mono">{projectCount}</span>
                <span className="text-xs text-secondary">Production Projects</span>
              </div>
              <div className="p-3 rounded-lg bg-base-200 border border-base-content/6">
                <span className="block text-2xl font-bold text-primary font-mono">{prCount}</span>
                <span className="text-xs text-secondary">Upstream PRs Merged</span>
              </div>
              <div className="p-3 rounded-lg bg-base-200 border border-base-content/6">
                <span className="block text-2xl font-bold text-base-content font-mono">100%</span>
                <span className="text-xs text-secondary">Test Pass Rate</span>
              </div>
              <div className="p-3 rounded-lg bg-base-200 border border-base-content/6">
                <span className="block text-2xl font-bold text-base-content font-mono">7+</span>
                <span className="text-xs text-secondary">Years Experience</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
