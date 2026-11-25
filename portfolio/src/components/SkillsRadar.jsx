import React, { useState } from 'react';
import { 
  Code2, 
  Layout, 
  Server, 
  Database, 
  BrainCircuit, 
  Terminal, 
  Cloud, 
  Cpu, 
  Layers, 
  Wrench, 
  Globe, 
  GitBranch, 
  Box, 
  ShieldCheck 
} from 'lucide-react';

export default function SkillsRadar({ skills = [] }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  // Defined professional categories requested in Prompt Section 10
  const categories = [
    {
      id: 'languages',
      title: 'Programming Languages',
      icon: Code2,
      items: ['Go', 'Rust', 'TypeScript', 'JavaScript (ESNext)', 'Python', 'C++', 'SQL']
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: Layout,
      items: ['React 19', 'Next.js', 'Tailwind CSS v4', 'daisyUI 5', 'WebGPU / GLSL', 'HTML5 / CSS3', 'GSAP']
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: Server,
      items: ['Node.js', 'Express', 'Fastify', 'gRPC / Protobuf', 'RESTful APIs', 'Microservices', 'WebSockets']
    },
    {
      id: 'databases',
      title: 'Databases & Storage',
      icon: Database,
      items: ['PostgreSQL', 'SQLite / LibSQL', 'Redis / Valkey', 'TimescaleDB', 'Prisma ORM', 'Vector Embeddings']
    },
    {
      id: 'ai',
      title: 'AI & Machine Learning',
      icon: BrainCircuit,
      items: ['Agent Workflows', 'MCP Protocols', 'OpenAI / Gemini SDKs', 'RAG Pipelines', 'Prompt Optimization']
    },
    {
      id: 'tools',
      title: 'Developer Tools',
      icon: Terminal,
      items: ['Git / GitHub', 'Vite', 'Docker', 'Linux / Bash', 'Postman', 'Chrome DevTools', 'Jest / Vitest']
    },
    {
      id: 'cloud',
      title: 'Cloud & Deployment',
      icon: Cloud,
      items: ['Vercel', 'AWS (S3, EC2)', 'Cloudflare Workers', 'GitHub Actions CI/CD', 'Docker Compose', 'Nginx']
    }
  ];

  // Merge any custom skills from backend into the categories
  skills.forEach(s => {
    const sName = s.name;
    const sCat = (s.category || '').toLowerCase();
    let target = categories.find(c => c.id === 'backend');
    if (sCat.includes('lang')) target = categories.find(c => c.id === 'languages');
    else if (sCat.includes('front') || sCat.includes('ui')) target = categories.find(c => c.id === 'frontend');
    else if (sCat.includes('data') || sCat.includes('db')) target = categories.find(c => c.id === 'databases');
    else if (sCat.includes('ai') || sCat.includes('ml')) target = categories.find(c => c.id === 'ai');
    else if (sCat.includes('tool') || sCat.includes('dev')) target = categories.find(c => c.id === 'tools');
    else if (sCat.includes('cloud') || sCat.includes('infra')) target = categories.find(c => c.id === 'cloud');

    if (target && !target.items.some(item => item.toLowerCase() === sName.toLowerCase())) {
      target.items.push(sName);
    }
  });

  const filteredCategories = selectedCategory === 'ALL'
    ? categories
    : categories.filter(c => c.id === selectedCategory);

  return (
    <section id="skills" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
            04 // Skills & Tech Stack
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
            Technologies & Tools
          </h2>
          <p className="text-secondary text-base mt-3 leading-relaxed">
            The programming languages, frameworks, databases, and deployment platforms I use to build robust software.
          </p>
        </div>

        {/* Quick Filter */}
        <div className="flex flex-wrap gap-1.5 self-start md:self-end">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-base-content text-base-100 font-semibold'
                : 'bg-base-200 text-secondary hover:text-base-content hover:bg-base-300 border border-base-content/6'
            }`}
          >
            All Tech
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-base-content text-base-100 font-semibold'
                  : 'bg-base-200 text-secondary hover:text-base-content hover:bg-base-300 border border-base-content/6'
              }`}
            >
              {c.title.split(' ')[0]}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <div
              key={cat.id}
              className="surface-card p-6 flex flex-col justify-between hover:border-primary/40 transition-all duration-200"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-3 border-b border-base-content/8 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-semibold text-base text-base-content tracking-tight">
                    {cat.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((tech, idx) => (
                    <span
                      key={`${cat.id}-${idx}-${tech}`}
                      className="inline-flex items-center text-xs font-medium px-2.5 py-1.5 rounded-md bg-base-200 border border-base-content/8 text-base-content hover:border-primary/40 hover:text-primary transition-colors cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
}
