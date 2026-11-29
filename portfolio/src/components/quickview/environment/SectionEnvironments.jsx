import React from 'react';
import { motion } from 'framer-motion';
import { MiniatureHouse, StreetLamp, StylizedTree } from './TownElements';

export function HeroEnvironment() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative w-full h-16 sm:h-20 overflow-hidden mt-4">
      <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="w-full h-full">
        <path d="M0 52 Q280 20 600 44 T1200 38 L1200 80 L0 80 Z" fill="#9CCB81" fillOpacity="0.45" />
        <path d="M120 72 Q420 50 760 62 T1080 54" fill="none" stroke="#F8F7F0" strokeWidth="10" strokeLinecap="round" strokeOpacity="0.8" />
      </svg>
      <MiniatureHouse roofColor="#D45A45" className="hidden md:block absolute bottom-1 left-[7%] w-14 opacity-85" />
      <StylizedTree className="hidden sm:block absolute bottom-1 left-[14%] w-9 opacity-85" />
      <MiniatureHouse roofColor="#4164AD" className="hidden md:block absolute bottom-1 right-[8%] w-14 opacity-85" />
      <StylizedTree variant="pine" className="hidden sm:block absolute bottom-1 right-[15%] w-9 opacity-85" />
    </div>
  );
}

export function GardenEnvironment() {
  return (
    <div
      aria-hidden="true"
      data-env-strip="about"
      className="pointer-events-none hidden sm:flex items-end justify-between px-2 mb-6 sm:mb-8 min-h-[52px] overflow-hidden opacity-85"
    >
      <div className="flex items-end gap-2.5">
        <MiniatureHouse roofColor="#D45A45" className="w-12 h-auto shrink-0" />
        <StylizedTree className="w-8 h-auto shrink-0" />
        <svg viewBox="0 0 90 26" className="w-20 h-6 shrink-0">
          {[6, 22, 38, 54, 70].map((x) => (
            <rect key={x} x={x} y="6" width="8" height="20" rx="2" fill="#D3B184" />
          ))}
          <rect x="2" y="12" width="84" height="4" rx="2" fill="#D3B184" />
        </svg>
      </div>
      <div className="flex items-end gap-2">
        <StylizedTree variant="pine" className="w-8 h-auto shrink-0" />
      </div>
    </div>
  );
}

export function ProjectDistrict() {
  return (
    <div
      aria-hidden="true"
      data-env-strip="work"
      className="pointer-events-none hidden sm:flex items-end justify-between px-2 mb-6 sm:mb-8 min-h-[52px] overflow-hidden opacity-85"
    >
      <div className="flex items-end gap-3">
        <MiniatureHouse roofColor="#4164AD" className="w-12 h-auto shrink-0" />
        <StreetLamp className="w-5 h-auto shrink-0" />
      </div>
      <svg viewBox="0 0 420 24" className="hidden md:block w-80 h-6 opacity-60 shrink-0">
        <path d="M0 14 Q110 4 210 14 T420 12" fill="none" stroke="#4164AD" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>
      <div className="flex items-end gap-3">
        <StylizedTree className="w-8 h-auto shrink-0" />
        <MiniatureHouse roofColor="#244C3C" className="w-11 h-auto shrink-0" />
      </div>
    </div>
  );
}

export function EngineeringDistrict() {
  return (
    <div
      aria-hidden="true"
      data-env-strip="skills"
      className="pointer-events-none hidden sm:flex items-end justify-between px-2 mb-6 sm:mb-8 min-h-[52px] overflow-hidden opacity-85"
    >
      <div className="flex items-end gap-3">
        <MiniatureHouse roofColor="#244C3C" className="w-12 h-auto shrink-0" />
        <StylizedTree className="w-8 h-auto shrink-0" />
      </div>
      <div className="flex items-end gap-2">
        <StylizedTree variant="pine" className="w-8 h-auto shrink-0" />
      </div>
    </div>
  );
}

export function CollaborationBridge({ reducedMotion = false }) {
  return (
    <div
      aria-hidden="true"
      data-env-strip="open-source"
      className="pointer-events-none relative h-14 sm:h-16 mb-6 sm:mb-8 rounded-2xl overflow-hidden"
    >
      <svg viewBox="0 0 1200 56" preserveAspectRatio="none" className="w-full h-full">
        <motion.path
          d="M0 36 Q200 24 400 36 T800 34 T1200 36 L1200 56 L0 56 Z"
          fill="#A2D0E6"
          fillOpacity="0.65"
          animate={reducedMotion ? undefined : { x: [0, -18, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        {/* Wooden Collaboration Bridge */}
        <path d="M510 38 Q600 18 690 38" fill="none" stroke="#D3B184" strokeWidth="10" strokeLinecap="round" />
        <path d="M520 30 Q600 12 680 30" fill="none" stroke="#9E6E46" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <StylizedTree className="hidden sm:block absolute bottom-2 left-[10%] w-8 opacity-85" />
      <StylizedTree variant="pine" className="hidden sm:block absolute bottom-2 right-[10%] w-8 opacity-85" />
    </div>
  );
}

export function LibraryGarden() {
  return (
    <div
      aria-hidden="true"
      data-env-strip="journey"
      className="pointer-events-none hidden sm:flex items-end justify-between px-2 mb-6 sm:mb-8 min-h-[52px] overflow-hidden opacity-85"
    >
      <div className="flex items-end gap-2.5">
        <MiniatureHouse roofColor="#D45A45" wallColor="#FAF3E2" className="w-12 h-auto shrink-0" />
        <svg viewBox="0 0 48 24" className="w-10 h-5 shrink-0">
          <rect x="6" y="10" width="36" height="5" rx="2" fill="#D3B184" />
          <rect x="10" y="15" width="4" height="8" fill="#9E6E46" />
          <rect x="34" y="15" width="4" height="8" fill="#9E6E46" />
        </svg>
      </div>
      <div className="flex items-end gap-2">
        <StylizedTree className="w-8 h-auto shrink-0" />
      </div>
    </div>
  );
}

export function SunsetEnvironment() {
  return (
    <div
      aria-hidden="true"
      data-env-strip="contact"
      className="pointer-events-none hidden sm:flex items-end justify-between px-2 mb-6 sm:mb-8 min-h-[56px] overflow-hidden"
    >
      <div className="flex items-end gap-3">
        <StreetLamp lit className="w-6 h-auto shrink-0" />
        <MiniatureHouse roofColor="#D45A45" doorColor="#4164AD" windowGlow className="w-14 h-auto shrink-0" />
      </div>
      <div className="flex items-end gap-3">
        <StylizedTree className="w-8 h-auto shrink-0" />
        <StreetLamp lit className="w-6 h-auto shrink-0" />
      </div>
    </div>
  );
}
