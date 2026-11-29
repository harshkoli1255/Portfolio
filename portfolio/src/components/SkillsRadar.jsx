import React from 'react';
import { Code2, Layout, Server, Database, Cloud, Wrench } from 'lucide-react';

export default function SkillsRadar({ skills = [] }) {
  const categories = [
    { id: 'languages', title: 'Languages', icon: Code2, items: [] },
    { id: 'frontend', title: 'Frontend', icon: Layout, items: [] },
    { id: 'backend', title: 'Backend', icon: Server, items: [] },
    { id: 'databases', title: 'Databases', icon: Database, items: [] },
    { id: 'infrastructure', title: 'Infrastructure', icon: Cloud, items: [] },
    { id: 'tools', title: 'Developer Tools', icon: Wrench, items: [] },
  ];

  skills.forEach((s) => {
    const sName = s.name;
    if (!sName) return;
    const sCat = (s.category || '').toLowerCase();
    let target = categories.find((c) => c.id === 'backend');
    if (sCat.includes('lang')) target = categories.find((c) => c.id === 'languages');
    else if (sCat.includes('front') || sCat.includes('ui')) target = categories.find((c) => c.id === 'frontend');
    else if (sCat.includes('data') || sCat.includes('db')) target = categories.find((c) => c.id === 'databases');
    else if (sCat.includes('cloud') || sCat.includes('infra') || sCat.includes('ai')) target = categories.find((c) => c.id === 'infrastructure');
    else if (sCat.includes('tool') || sCat.includes('dev')) target = categories.find((c) => c.id === 'tools');

    if (target && !target.items.some((item) => item.toLowerCase() === sName.toLowerCase())) {
      target.items.push(sName);
    }
  });

  const populated = categories.filter((c) => c.items.length > 0);
  if (populated.length === 0) return null;

  return (
    <section id="skills" className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto">
      <header className="max-w-2xl mb-14 space-y-3">
        <p className="text-xs font-mono text-[#A8C5AD]">Technical Directory</p>
        <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F5F2] leading-tight">
          Skills &amp; Engineering Stack
        </h1>
        <p className="text-base text-[#A1AAA3] leading-relaxed max-w-[60ch]">
          Core languages, frameworks, storage engines, and observability tooling used across production systems.
        </p>
      </header>

      <div className="border-t border-[#292E2A] divide-y divide-[#292E2A]">
        {populated.map((category) => {
          const IconComponent = category.icon;
          return (
            <div
              key={category.id}
              className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
            >
              <div className="md:col-span-4 flex items-center gap-3 text-sm font-medium text-[#F4F5F2]">
                <IconComponent size={16} className="text-[#A8C5AD] flex-shrink-0" aria-hidden="true" />
                <span>{category.title}</span>
              </div>

              <div className="md:col-span-8 flex flex-wrap gap-2">
                {category.items.map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1.5 rounded bg-[#161917] text-[#A1AAA3] border border-[#292E2A]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
