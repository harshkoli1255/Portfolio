import React, { useState } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  BrainCircuit, 
  Terminal, 
  Cloud, 
  Layers, 
  Cpu, 
  CheckCircle2 
} from 'lucide-react';

export default function SkillsRadar({ skills = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      accent: 'from-amber-500/20 to-orange-500/20',
      textColor: 'text-amber-800',
      items: ['Go', 'TypeScript', 'JavaScript (ESNext)', 'Python', 'C++', 'SQL', 'Bash / Shell']
    },
    {
      id: 'backend',
      title: 'Backend & Systems',
      icon: Server,
      accent: 'from-purple-500/20 to-indigo-500/20',
      textColor: 'text-purple-800',
      items: ['Node.js', 'Express', 'Fastify', 'gRPC / Protobuf', 'RESTful APIs', 'Microservices', 'WebSockets', 'OpenTelemetry']
    },
    {
      id: 'frontend',
      title: 'Frontend & Interactive',
      icon: Layout,
      accent: 'from-pink-500/20 to-rose-500/20',
      textColor: 'text-rose-800',
      items: ['React 19', 'Next.js', 'Three.js / WebGL', 'React Three Fiber', 'Tailwind CSS v4', 'daisyUI 5', 'GSAP Animation']
    },
    {
      id: 'databases',
      title: 'Databases & Storage',
      icon: Database,
      accent: 'from-blue-500/20 to-cyan-500/20',
      textColor: 'text-blue-800',
      items: ['PostgreSQL', 'SQLite / LibSQL', 'Redis / Valkey', 'ChromaDB (Vectors)', 'Prisma ORM', 'LSM Storage']
    },
    {
      id: 'ai',
      title: 'AI & Retrieval Systems',
      icon: BrainCircuit,
      accent: 'from-emerald-500/20 to-teal-500/20',
      textColor: 'text-emerald-800',
      items: ['RAG Pipelines', 'LangChain', 'LlamaIndex', 'Vector Embeddings', 'Agentic Workflows', 'Claude / Gemini SDKs']
    },
    {
      id: 'cloud',
      title: 'DevOps & Observability',
      icon: Cloud,
      accent: 'from-indigo-500/20 to-sky-500/20',
      textColor: 'text-indigo-800',
      items: ['Docker & Containers', 'OpenTelemetry Collector', 'Prometheus', 'Linux System Internals', 'GitHub Actions CI/CD', 'Git / GitHub']
    }
  ];

  // Merge any dynamic custom skills
  skills.forEach(s => {
    const sName = s.name;
    const sCat = (s.category || '').toLowerCase();
    let target = categories.find(c => c.id === 'backend');
    if (sCat.includes('lang')) target = categories.find(c => c.id === 'languages');
    else if (sCat.includes('front') || sCat.includes('ui')) target = categories.find(c => c.id === 'frontend');
    else if (sCat.includes('data') || sCat.includes('db')) target = categories.find(c => c.id === 'databases');
    else if (sCat.includes('ai') || sCat.includes('ml')) target = categories.find(c => c.id === 'ai');
    else if (sCat.includes('cloud') || sCat.includes('infra')) target = categories.find(c => c.id === 'cloud');

    if (target && !target.items.some(item => item.toLowerCase() === sName.toLowerCase())) {
      target.items.push(sName);
    }
  });

  const filteredCategories = selectedCategory === 'ALL'
    ? categories
    : categories.filter(c => c.id === selectedCategory);

  return (
    <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-amber-600/10 text-amber-900 border border-amber-600/20">
            Chapter 04 // Technical Radar
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
            Tools, technologies & architectures
          </h2>
          <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
            Hands-on technical capabilities across distributed backend engineering, cloud observability, and modern web interfaces.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 self-start md:self-end">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-slate-900 text-white shadow-md'
                : 'bg-white/80 text-slate-700 hover:text-slate-950 hover:bg-white border border-white/60 shadow-sm'
            }`}
          >
            All Disciplines
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white/80 text-slate-700 hover:text-slate-950 hover:bg-white border border-white/60 shadow-sm'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {filteredCategories.map((category) => {
          const IconComponent = category.icon;

          return (
            <div
              key={category.id}
              className="surface-card p-6 sm:p-7 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                {/* Header */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg text-slate-900">
                      {category.title}
                    </h3>
                    <span className="text-xs font-mono text-slate-500">
                      {category.items.length} proficiencies
                    </span>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {category.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold bg-white/90 text-slate-800 border border-slate-200/80 shadow-xs hover:border-purple-400 hover:text-purple-700 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Assurance */}
              <div className="pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 size={13} />
                  <span>Production Ready</span>
                </span>
                <span>Active 2026</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
