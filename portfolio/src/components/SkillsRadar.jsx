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

export default function SkillsRadar({ skills = [], projects = [], onSelectProject }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [craftTags, setCraftTags] = useState([]);

  const publishedProjects = projects.filter((p) => p.published);
  const availableCraftTags = Array.from(
    new Set(publishedProjects.flatMap((p) => (Array.isArray(p.tags) ? p.tags : [])))
  ).slice(0, 12);

  const toggleCraftTag = (tag) => {
    setCraftTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : prev.length < 3
          ? [...prev, tag]
          : [...prev.slice(1), tag]
    );
  };

  const craftedMatches =
    craftTags.length === 0
      ? []
      : publishedProjects.filter((p) => {
          const pTags = (Array.isArray(p.tags) ? p.tags : []).map((t) => t.toLowerCase());
          return craftTags.every((ct) => pTags.includes(ct.toLowerCase()));
        });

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
                  <CheckCircle2 size={12} aria-hidden="true" />
                  <span>Production Ready</span>
                </span>
                <span>Active 2026</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* ================= UNIQUE FEATURE: INTERACTIVE CRAFTING TABLE ================= */}
      {availableCraftTags.length > 0 && (
        <div className="mt-14 surface-card p-6 sm:p-8 border-2 border-[#1E3A8A] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-black/50 pb-4">
            <div>
              <h3 className="font-jersey text-xl sm:text-2xl text-white tracking-wide flex items-center gap-2">
                <span aria-hidden="true">🪵</span>
                <span>Interactive Crafting Table — Combine Technologies</span>
              </h3>
              <p className="text-xs text-zinc-400 font-sans mt-1">
                Select up to 3 technologies from live project metadata to discover which crafted systems use them together.
              </p>
            </div>
            {craftTags.length > 0 && (
              <button
                type="button"
                onClick={() => setCraftTags([])}
                className="mc-button py-1 px-3 text-xs self-start"
              >
                Clear Grid
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {availableCraftTags.map((tag) => {
              const active = craftTags.includes(tag);
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => toggleCraftTag(tag)}
                  className={`mc-button text-xs py-1.5 px-3 ${active ? 'mc-button-primary' : ''}`}
                >
                  {active ? `✓ ${tag}` : `+ ${tag}`}
                </button>
              );
            })}
          </div>

          <div className="p-4 bg-[#10121B] border-2 border-black">
            {craftTags.length === 0 ? (
              <p className="text-xs font-mono text-zinc-400">
                Crafting output empty — pick technologies above to inspect matching published projects.
              </p>
            ) : craftedMatches.length === 0 ? (
              <p className="text-xs font-mono text-amber-300">
                No published project uses all of [{craftTags.join(' + ')}] together. Try removing one ingredient.
              </p>
            ) : (
              <div className="space-y-2">
                <div className="text-[11px] font-pixel text-emerald-400">
                  ✦ Crafted Output ({craftedMatches.length} matching project{craftedMatches.length > 1 ? 's' : ''}):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {craftedMatches.map((proj) => (
                    <button
                      key={proj.id || proj.slug || proj.title}
                      type="button"
                      onClick={() => onSelectProject && onSelectProject(proj)}
                      className="mc-panel p-3 text-left hover:border-[#00F0FF] transition-colors cursor-pointer flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="font-pixel text-xs font-bold text-white truncate">{proj.title}</div>
                        <div className="text-[10px] font-mono text-zinc-400 truncate">
                          {(proj.tags || []).join(' • ')}
                        </div>
                      </div>
                      <span className="text-xs font-pixel text-[#00F0FF] flex-shrink-0">Inspect →</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
