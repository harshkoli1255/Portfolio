import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';
import ScrollIndicator from './motion/ScrollIndicator';
import { BUTTON_SPRING, EASE_OUT } from '../experience/motionTokens';

export default function HeroSection({ profile }) {
  const name = profile?.name || 'Harsh Koli';
  const role =
    profile?.title && !/principal engineer/i.test(profile.title)
      ? profile.title
      : 'Developer & Open Source Contributor';
  const githubUrl = profile?.github || 'https://github.com/harshkoli1255';
  const resumeUrl = profile?.resume_url || '';

  return (
    <section
      id="hero"
      data-chapter="hero"
      aria-label="Welcome to Tiny Tech Town"
      className="relative z-10 min-h-[100svh] flex flex-col items-center justify-start pt-24 sm:pt-28 pb-24 px-5 sm:px-8 lg:px-12 scroll-mt-24 pointer-events-none"
    >
      <div className="max-w-3xl mx-auto w-full text-center flex flex-col items-center pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF5EE] border border-[#244C3C]/20 text-[#244C3C] text-xs font-semibold shadow-xs mb-3.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4E9B6F] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2E7D32]"></span>
          </span>
          <span>Open to Full-Time Engineering Roles</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.02, ease: EASE_OUT }}
          className="text-sm sm:text-base font-medium text-[#244C3C] tracking-tight"
        >
          Welcome to my little world
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.04, ease: EASE_OUT }}
          className="mt-2 font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-tight text-[#243E32]"
        >
          {name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08, ease: EASE_OUT }}
          className="mt-3 font-display font-semibold text-lg sm:text-xl text-[#4164AD]"
        >
          {role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12, ease: EASE_OUT }}
          className="mt-3 text-base sm:text-lg text-[#243E32]/85 leading-relaxed max-w-xl"
        >
          Building full-stack web applications, AI retrieval pipelines, and open-source observability tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.16, ease: EASE_OUT }}
          className="mt-6 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href="#work"
            whileTap={{ scale: 0.97 }}
            transition={BUTTON_SPRING}
            className="town-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D45A45] text-white font-semibold text-sm sm:text-base hover:bg-[#B84734] shadow-sm town-focus min-h-[44px]"
          >
            <span>Explore my work</span>
            <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
          </motion.a>

          <motion.a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            whileTap={{ scale: 0.97 }}
            transition={BUTTON_SPRING}
            className="town-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FBF8EE]/90 border border-[#243E32]/18 text-[#243E32] font-semibold text-sm sm:text-base hover:bg-[#FBF8EE] hover:border-[#243E32]/35 town-focus min-h-[44px]"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </motion.a>

          {resumeUrl ? (
            <motion.a
              href={resumeUrl}
              target="_blank"
              rel="noreferrer"
              whileTap={{ scale: 0.97 }}
              transition={BUTTON_SPRING}
              className="town-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FBF8EE]/80 border border-[#243E32]/15 text-[#243E32] font-medium text-sm sm:text-base hover:bg-[#FBF8EE] town-focus min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-[#4164AD]" aria-hidden="true" />
              <span>Resume</span>
            </motion.a>
          ) : null}
        </motion.div>
      </div>

      {/* Open sky space so the 3D Tiny Tech Town island sits cleanly below the hero copy */}
      <div className="flex-1 min-h-[160px] sm:min-h-[200px] w-full" aria-hidden="true" />

      <ScrollIndicator targetHref="#about" />
    </section>
  );
}
