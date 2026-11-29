import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { GitHubIcon } from '../BrandIcons';
import { normalizeBlogs } from '../../utils/dataNormalizers';
import { EASE_OUT } from '../../experience/motionTokens';

export default function BlogSection({ publicContent, profile }) {
  const blogs = useMemo(() => normalizeBlogs(publicContent), [publicContent]);
  const githubUrl = profile?.github || 'https://github.com/harshkoli1255';

  return (
    <section
      id="blog"
      data-chapter="blog"
      aria-labelledby="blog-heading"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.26, ease: EASE_OUT }}
          className="town-surface p-6 sm:p-8"
        >
          <p className="text-xs font-semibold tracking-wide text-[#D45A45]">
            Town Library
          </p>
          <h2
            id="blog-heading"
            className="mt-1 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
          >
            Technical Writing
          </h2>

          {blogs.length === 0 ? (
            <div className="mt-6 rounded-2xl bg-[#FAF3E2] border border-[#D3B184]/45 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-3 flex justify-center">
                <svg
                  viewBox="0 0 140 110"
                  className="w-32 h-24 text-[#243E32]"
                  aria-hidden="true"
                >
                  <rect x="14" y="20" width="52" height="72" rx="6" fill="#FBF8EE" stroke="#D3B184" strokeWidth="3" />
                  <rect x="74" y="20" width="52" height="72" rx="6" fill="#FBF8EE" stroke="#D3B184" strokeWidth="3" />
                  <path d="M66 24 L74 24 L74 88 L66 88 Z" fill="#D3B184" />
                  <line x1="24" y1="38" x2="54" y2="38" stroke="#D45A45" strokeWidth="3" strokeLinecap="round" />
                  <line x1="24" y1="50" x2="50" y2="50" stroke="#243E32" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="24" y1="60" x2="46" y2="60" stroke="#243E32" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="84" y1="38" x2="114" y2="38" stroke="#4164AD" strokeWidth="3" strokeLinecap="round" />
                  <line x1="84" y1="50" x2="110" y2="50" stroke="#243E32" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
                  <line x1="84" y1="60" x2="104" y2="60" stroke="#243E32" strokeOpacity="0.3" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="md:col-span-9 space-y-3">
                <h3 className="font-display font-bold text-xl text-[#243E32]">
                  I&apos;m preparing my next engineering notes.
                </h3>
                <p className="text-sm sm:text-base text-[#466155] leading-relaxed max-w-2xl">
                  Architectural write-ups on distributed observability, retrieval pipelines, and
                  interactive WebGL systems will appear on the library shelves once published.
                </p>
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#244C3C] text-[#FBF8EE] text-xs font-semibold hover:bg-[#1a382c] transition-colors town-focus min-h-[40px]"
                >
                  <GitHubIcon className="w-3.5 h-3.5" />
                  <span>Explore repositories on GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {blogs.map((post) => (
                <article
                  key={post.id || post.slug || post.title}
                  className="rounded-2xl bg-[#FAF3E2]/80 border border-[#D3B184]/35 p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#466155]">
                      <BookOpen className="w-3.5 h-3.5 text-[#D45A45]" aria-hidden="true" />
                      {post.published_at ? <span>{post.published_at}</span> : <span>Article</span>}
                    </div>
                    <h3 className="mt-2 font-display font-bold text-xl text-[#243E32]">
                      {post.title}
                    </h3>
                    {post.excerpt || post.description ? (
                      <p className="mt-1.5 text-sm text-[#466155] leading-relaxed">
                        {post.excerpt || post.description}
                      </p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
