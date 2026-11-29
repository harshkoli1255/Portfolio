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
      className="relative z-10 min-h-[100svh] flex flex-col items-center justify-start pt-20 sm:pt-24 [@media(max-height:500px)]:pt-16 pb-24 [@media(max-height:500px)]:pb-10 px-5 sm:px-8 lg:px-12 scroll-mt-24 pointer-events-none"
    >
      <div className="max-w-3xl mx-auto w-full text-center flex flex-col items-center pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EBF5EE]/95 border border-[#244C3C]/22 text-[#1E4435] text-xs font-semibold shadow-xs mb-3"
        >
          <span className="inline-flex rounded-full h-2 w-2 bg-[#2E7D32]" aria-hidden="true" />
          <span>AI &amp; ML Engineering Student</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.02, ease: EASE_OUT }}
          className="text-sm sm:text-base font-medium text-[#1E4435] tracking-tight"
        >
          Welcome to my little world
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32, delay: 0.04, ease: EASE_OUT }}
          className="mt-1.5 font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.96] tracking-tight text-[#1C352A]"
        >
          {name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08, ease: EASE_OUT }}
          className="mt-2.5 font-display font-semibold text-lg sm:text-xl text-[#2A529E] [text-shadow:0_1px_10px_rgba(214,235,250,0.9)]"
        >
          {role}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.12, ease: EASE_OUT }}
          className="mt-2.5 text-[17px] sm:text-[19px] font-medium text-[#1E3B30] leading-[1.55] max-w-[680px] [text-shadow:0_1px_12px_rgba(214,235,250,0.95),0_1px_3px_rgba(255,255,255,0.85)]"
        >
          Building full-stack web applications, AI retrieval pipelines, and open-source observability tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.16, ease: EASE_OUT }}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.a
            href="#work"
            whileTap={{ scale: 0.97 }}
            transition={BUTTON_SPRING}
            className="town-press inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D1543F] text-white font-semibold text-sm sm:text-base hover:bg-[#B84330] shadow-sm town-focus min-h-[44px]"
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
            className="town-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FBF8EE]/94 border border-[#243E32]/22 text-[#1E3B30] font-semibold text-sm sm:text-base hover:bg-[#FBF8EE] hover:border-[#243E32]/40 town-focus min-h-[44px]"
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
              className="town-press inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FBF8EE]/90 border border-[#243E32]/20 text-[#1E3B30] font-medium text-sm sm:text-base hover:bg-[#FBF8EE] hover:border-[#243E32]/38 town-focus min-h-[44px]"
            >
              <FileText className="w-4 h-4 text-[#2A529E]" aria-hidden="true" />
              <span>Resume</span>
            </motion.a>
          ) : null}
        </motion.div>
      </div>

      {/* Open sky space so the 3D Tiny Tech Town island sits cleanly below the hero copy */}
      <div className="flex-1 min-h-[160px] sm:min-h-[200px] [@media(max-height:500px)]:min-h-[16px] w-full" aria-hidden="true" />

      <ScrollIndicator targetHref="#about" />
    </section>
  );
}
