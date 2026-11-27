import React, { useState } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  BrainCircuit, 
  Terminal, 
  Cloud, 
  CheckCircle2 
} from 'lucide-react';

export default function SkillsRadar({ skills = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      rarity: 'Legendary Potions',
      items: ['Go', 'TypeScript', 'JavaScript (ESNext)', 'Python', 'C++', 'SQL', 'Bash / Shell']
    },
    {
      id: 'backend',
      title: 'Backend & Systems',
      icon: Server,
      rarity: 'System Elixirs',
      items: ['Node.js', 'Express', 'Fastify', 'gRPC / Protobuf', 'RESTful APIs', 'Microservices', 'WebSockets', 'OpenTelemetry']
    },
    {
      id: 'frontend',
      title: 'Frontend & Voxel 3D',
      icon: Layout,
      rarity: 'Visual Enchantments',
      items: ['React 19', 'Next.js', 'Three.js / WebGL', 'React Three Fiber', 'Tailwind CSS v4', 'daisyUI 5', 'GSAP Animation']
    },
    {
      id: 'databases',
      title: 'Databases & Storage',
      icon: Database,
      rarity: 'Storage Ingots',
      items: ['PostgreSQL', 'SQLite / LibSQL', 'Redis / Valkey', 'ChromaDB (Vectors)', 'Prisma ORM', 'LSM Storage']
    },
    {
      id: 'ai',
      title: 'AI & Retrieval Systems',
      icon: BrainCircuit,
      rarity: 'Neural Crystals',
      items: ['RAG Pipelines', 'LangChain', 'LlamaIndex', 'Vector Embeddings', 'Agentic Workflows', 'Claude / Gemini SDKs']
    },
    {
      id: 'cloud',
      title: 'DevOps & Observability',
      icon: Cloud,
      rarity: 'Cloud Infrastructure',
      items: ['Docker & Containers', 'OpenTelemetry Collector', 'Prometheus', 'Linux Internals', 'GitHub Actions CI/CD', 'Git / GitHub']
    }
  ];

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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1224] border border-[#C084FC]/30 text-xs font-pixel text-[#C084FC]">
            <span>🧪 Chapter 04 // Brewing Stand & Enchantment Table</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white font-pixel mt-3 leading-tight">
            Tools, technologies & architectures
          </h2>
          <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
            Hands-on technical capabilities across distributed backend engineering, cloud observability, and modern voxel web interfaces.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-end">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`mc-button text-xs py-1.5 px-3 ${
              selectedCategory === 'ALL' ? 'mc-button-primary' : ''
            }`}
          >
            All Potions
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`mc-button text-xs py-1.5 px-3 ${
                selectedCategory === cat.id ? 'mc-button-primary' : ''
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
                  <div className="w-10 h-10 mc-slot text-[#00F0FF] shadow-xs">
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 className="font-pixel text-sm sm:text-base font-bold text-white">
                      {category.title}
                    </h3>
                    <span className="text-[10px] font-pixel text-[#C084FC]">
                      {category.rarity} • {category.items.length} items
                    </span>
                  </div>
                </div>

                {/* Skill Pills */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {category.items.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="badge-tag bg-[#121420] text-white hover:text-[#00F0FF] transition-colors"
                    >
                      <span className="w-1.5 h-1.5 bg-[#00F0FF]" />
                      <span>{skill}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Assurance */}
              <div className="pt-3 border-t border-black/60 flex items-center justify-between text-[11px] font-pixel text-zinc-400">
                <span className="flex items-center gap-1 text-emerald-400">
                  <CheckCircle2 size={12} />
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
