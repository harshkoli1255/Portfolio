import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { MovingCloud } from './TownElements';

export default function AtmosphereLayer({ scrollProgress, theme = 'day', reducedMotion = false }) {
  const isNight = theme === 'night';

  const skyColor = useTransform(
    scrollProgress,
    [0, 0.16, 0.36, 0.54, 0.72, 0.86, 1],
    isNight
      ? ['#10231B', '#12261E', '#142923', '#13281F', '#152A26', '#182A22', '#212529']
      : ['#D6EBFA', '#EEF4E9', '#E6F0FA', '#EAF2E6', '#E4F2F6', '#FAF0D8', '#F5C3B0']
  );

  const sunX = useTransform(scrollProgress, [0, 1], ['12%', '84%']);
  const sunY = useTransform(scrollProgress, [0, 0.5, 1], ['14%', '7%', '24%']);
  const hillBackY = useTransform(scrollProgress, [0, 1], [0, -28]);
  const hillFrontY = useTransform(scrollProgress, [0, 1], [0, -52]);

  return (
    <motion.div
      aria-hidden="true"
      style={{ backgroundColor: skyColor }}
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-300"
    >
      {/* Celestial Sun / Moon progression */}
      <motion.div
        style={reducedMotion ? { left: '14%', top: '12%' } : { left: sunX, top: sunY }}
        className="absolute w-20 h-20 sm:w-28 sm:h-28 rounded-full"
      >
        <div
          className={`w-full h-full rounded-full ${
            isNight
              ? 'bg-[#FBE1A0]/25 shadow-[0_0_60px_rgba(251,225,160,0.22)]'
              : 'bg-[#FBE1A0]/85 shadow-[0_0_80px_rgba(251,225,160,0.65)]'
          }`}
        />
      </motion.div>

      {/* Distant drifting clouds */}
      {!reducedMotion && (
        <>
          <MovingCloud className="absolute top-16 left-[6%] w-32 opacity-80" duration={32} night={isNight} />
          <MovingCloud className="hidden md:block absolute top-28 right-[10%] w-40 opacity-75" duration={38} delay={4} night={isNight} />
          <MovingCloud className="hidden lg:block absolute top-48 left-[42%] w-28 opacity-65" duration={35} delay={2} night={isNight} />
        </>
      )}

      {/* Distant rolling hills horizon */}
      <motion.svg
        style={reducedMotion ? undefined : { y: hillBackY }}
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 right-0 w-full h-36 sm:h-48 opacity-45"
      >
        <path
          d="M0 160 Q240 70 520 140 T1040 120 T1440 150 L1440 260 L0 260 Z"
          fill={isNight ? '#1B3A2C' : '#9CCB81'}
        />
      </motion.svg>

      <motion.svg
        style={reducedMotion ? undefined : { y: hillFrontY }}
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className="absolute -bottom-6 left-0 right-0 w-full h-24 sm:h-32 opacity-35"
      >
        <path
          d="M0 110 Q360 40 720 100 T1440 85 L1440 200 L0 200 Z"
          fill={isNight ? '#163024' : '#7CB062'}
        />
      </motion.svg>
    </motion.div>
  );
}
