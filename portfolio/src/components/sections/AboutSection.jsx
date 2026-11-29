import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Terminal, BookOpen, GitPullRequest } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import { EASE_OUT } from '../../experience/motionTokens';
import {
  filterVerifiedEducation,
  filterVerifiedExperiences,
  sanitizePublicProfile,
} from '../../utils/dataNormalizers';

const FOCUS_TABS = [
  { id: 'overview', label: 'Engineering Focus', Icon: Terminal },
  { id: 'interests', label: 'Systems & Interests', Icon: BookOpen },
  { id: 'opensource', label: 'Open Source Journey', Icon: GitPullRequest },
];

export default function AboutSection({
  profile: rawProfile,
  publicContent,
  projectCount = 0,
  ossCount = 0,
}) {
  const [activeTab, setActiveTab] = useState('overview');

  const profile = useMemo(() => sanitizePublicProfile(rawProfile), [rawProfile]);
  const experiences = useMemo(
    () => filterVerifiedExperiences(publicContent?.experiences),
    [publicContent]
  );
  const education = useMemo(
    () => filterVerifiedEducation(publicContent?.education),
    [publicContent]
  );

  return (
    <section
      id="about"
      data-chapter="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="lg:col-span-12 town-surface p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left Editorial Identity Column */}
            <div className="md:col-span-5 flex flex-col gap-5">
              <div className="flex items-center gap-4">
                {profile.avatar_url ? (
                  <img
                    src={profile.avatar_url}
                    alt={profile.name}
                    className="w-16 h-16 rounded-2xl object-cover border border-[#D45A45]/25"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 rounded-2xl bg-[#D45A45] text-[#FBF8EE] flex items-center justify-center font-display font-extrabold text-2xl shadow-sm"
                  >
                    HK
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold tracking-wide text-[#D45A45]">
                    Developer Cottage
                  </p>
                  <h2
                    id="about-heading"
                    className="font-display font-bold text-3xl sm:text-4xl text-[#243E32] leading-tight"
                  >
                    {profile.name}
                  </h2>
                  <p className="text-sm font-medium text-[#466155] mt-0.5">
                    {profile.title}
                  </p>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#243E32]/85 leading-relaxed">
                I build full-stack web applications, retrieval-augmented AI pipelines, and
                open-source observability tooling with a focus on clean architecture and
                accessible user interfaces.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus min-h-[40px]"
                  >
                    <GitHubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-[#243E32] text-xs font-semibold hover:border-[#243E32]/35 transition-colors town-focus min-h-[40px]"
                  >
                    <LinkedInIcon className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                )}
                {profile.resume_url && (
                  <a
                    href={profile.resume_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F2B8A6]/35 border border-[#D45A45]/25 text-[#243E32] text-xs font-semibold hover:bg-[#F2B8A6]/55 transition-colors town-focus min-h-[40px]"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
                    <span>Resume</span>
                  </a>
                )}
              </div>

              <dl className="pt-4 border-t border-[#243E32]/12 grid grid-cols-2 gap-4">
                <div>
                  <dt className="text-xs font-medium text-[#466155]">Featured Projects</dt>
                  <dd className="mt-0.5 font-display font-bold text-2xl text-[#243E32]">
                    {projectCount}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-[#466155]">Selected Open Source PRs</dt>
                  <dd className="mt-0.5 font-display font-bold text-2xl text-[#243E32]">
                    {ossCount}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Editorial Narrative Column */}
            <div className="md:col-span-7 flex flex-col gap-4">
              <div
                role="tablist"
                aria-label="About details"
                className="flex flex-wrap gap-2"
              >
                {FOCUS_TABS.map(({ id, label, Icon }) => {
                  const selected = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveTab(id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors town-focus cursor-pointer min-h-[38px] ${
                        selected
                          ? 'bg-[#D45A45] text-[#FBF8EE] border-[#D45A45]'
                          : 'bg-[#F6F1E2] text-[#243E32] border-[#243E32]/15 hover:border-[#243E32]/30'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-[#F6F1E2]/80 border border-[#D45A45]/20 p-5 sm:p-6 min-h-[210px] space-y-4">
                {activeTab === 'overview' && (
                  <>
                    <h3 className="font-display font-bold text-lg text-[#243E32]">
                      Full-Stack, AI Retrieval &amp; Developer Tooling
                    </h3>
                    <p className="text-sm sm:text-base text-[#243E32]/85 leading-relaxed">
                      Every building in Tiny Tech Town maps to real repositories and engineering
                      work—from Next.js and React platforms to LangChain retrieval pipelines,
                      CLI utilities, and OpenTelemetry instrumentation.
                    </p>
                    {education.length > 0 && (
                      <div className="pt-3 border-t border-[#243E32]/10">
                        <p className="text-xs font-semibold text-[#466155] mb-1.5">Education</p>
                        <ul className="space-y-1 text-sm text-[#243E32]">
                          {education.map((edu) => (
                            <li key={edu.id || edu.institution}>
                              <span className="font-semibold">{edu.degree || edu.title}</span>
                              {edu.institution ? ` — ${edu.institution}` : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {experiences.length > 0 && (
                      <div className="pt-3 border-t border-[#243E32]/10">
                        <p className="text-xs font-semibold text-[#466155] mb-1.5">Experience</p>
                        <ul className="space-y-1 text-sm text-[#243E32]">
                          {experiences.map((exp) => (
                            <li key={exp.id || exp.company}>
                              <span className="font-semibold">{exp.role || exp.title}</span>
                              {exp.company ? ` — ${exp.company}` : ''}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}

                {activeTab === 'interests' && (
                  <>
                    <h3 className="font-display font-bold text-lg text-[#243E32]">
                      Technical Interests
                    </h3>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#243E32]/85">
                      <li>
                        <strong className="text-[#243E32]">Observability &amp; Collectors:</strong>{' '}
                        HTTP transport reliability, metrics lifecycle safety, and S3-compatible ingestion.
                      </li>
                      <li>
                        <strong className="text-[#243E32]">Applied AI &amp; RAG:</strong>{' '}
                        Vector search, grounded retrieval over domain corpora, and structured LLM pipelines.
                      </li>
                      <li>
                        <strong className="text-[#243E32]">Interactive Web &amp; Spatial UI:</strong>{' '}
                        Three.js, React Three Fiber, accessible motion choreography, and responsive design.
                      </li>
                    </ul>
                  </>
                )}

                {activeTab === 'opensource' && (
                  <>
                    <h3 className="font-display font-bold text-lg text-[#243E32]">
                      Upstream OpenTelemetry Contributions
                    </h3>
                    <p className="text-sm sm:text-base text-[#243E32]/85 leading-relaxed">
                      Contributing bug fixes and configuration improvements to CNCF OpenTelemetry
                      across Go collector exporters/receivers and TypeScript SDK metrics.
                    </p>
                    <p className="text-xs font-mono text-[#466155]">
                      See Collaboration HQ for selected pull requests (#52869, #7265, #53433).
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
