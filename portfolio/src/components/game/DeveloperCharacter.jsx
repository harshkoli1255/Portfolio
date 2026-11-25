import React from 'react';

/**
 * Illustrated Developer Character & Companion Pet
 * Inspired by retro adventure games and Yugaantar's cliffside hero figure.
 * Features:
 * - Developer in hoodie with laptop overlooking digital horizon
 * - Floating cyber-companion bot with gentle floating animation
 * - Glowing laptop screen projecting holographic data
 */
export default function DeveloperCharacter({ className = '' }) {
  return (
    <div className={`relative select-none pointer-events-none ${className}`}>
      {/* Ambient screen glow on ground */}
      <div className="absolute -bottom-2 left-6 w-36 h-12 bg-[#6ad5e7]/20 rounded-full blur-xl"></div>
      
      {/* Floating Cyber Drone Companion */}
      <div className="absolute -top-12 -left-6 z-20 animate-bob">
        <svg width="44" height="44" viewBox="0 0 44 44" shapeRendering="crispEdges">
          {/* Drone Core */}
          <rect x="14" y="14" width="16" height="14" fill="#061431" />
          <rect x="16" y="16" width="12" height="10" fill="#173571" />
          {/* Glowing Eye Sensor */}
          <rect x="19" y="18" width="6" height="4" fill="#a8e27c" />
          <rect x="21" y="19" width="2" height="2" fill="#f7facd" />
          {/* Antenna */}
          <rect x="21" y="8" width="2" height="6" fill="#2b4c8a" />
          <rect x="20" y="6" width="4" height="2" fill="#6ad5e7" />
          {/* Wings / Rotors */}
          <rect x="6" y="18" width="8" height="3" fill="#2b4c8a" />
          <rect x="30" y="18" width="8" height="3" fill="#2b4c8a" />
          <rect x="4" y="17" width="2" height="5" fill="#6ad5e7" />
          <rect x="38" y="17" width="2" height="5" fill="#6ad5e7" />
          {/* Thruster Jet Glow */}
          <rect x="18" y="28" width="8" height="3" fill="#6ad5e7" opacity="0.8" />
          <rect x="20" y="31" width="4" height="4" fill="#a8e27c" opacity="0.6" />
        </svg>
      </div>

      {/* Developer Character (Seated on cliff ledge with cyber-laptop) */}
      <svg 
        width="160" 
        height="180" 
        viewBox="0 0 160 180" 
        shapeRendering="crispEdges"
        className="relative z-10 drop-shadow-2xl"
      >
        {/* --- SHADOW --- */}
        <ellipse cx="75" cy="172" rx="45" ry="8" fill="#040c1d" opacity="0.7" />

        {/* --- LEGS & BOOTS (Sitting on rock) --- */}
        {/* Left leg folded */}
        <rect x="40" y="132" width="48" height="16" fill="#0b1b38" />
        <rect x="36" y="146" width="44" height="18" fill="#08142a" />
        {/* Heavy developer boots */}
        <rect x="28" y="154" width="24" height="14" fill="#162e59" />
        <rect x="24" y="162" width="28" height="8" fill="#061022" />
        <rect x="24" y="168" width="30" height="4" fill="#a8e27c" /> {/* Cyber sole accent */}
        
        {/* Right leg dangling slightly */}
        <rect x="74" y="134" width="32" height="20" fill="#0b1b38" />
        <rect x="88" y="152" width="20" height="20" fill="#08142a" />
        <rect x="92" y="164" width="22" height="12" fill="#162e59" />
        <rect x="90" y="172" width="26" height="4" fill="#a8e27c" />

        {/* --- TORSO & HOODIE --- */}
        {/* Main hoodie body */}
        <rect x="44" y="78" width="54" height="58" fill="#112a60" />
        <rect x="48" y="82" width="46" height="50" fill="#173571" />
        {/* Hoodie shadows and seam accents */}
        <rect x="44" y="118" width="54" height="18" fill="#0b1f4b" />
        <rect x="68" y="82" width="4" height="48" fill="#0b1f4b" /> {/* Zipper line */}
        <rect x="66" y="86" width="2" height="18" fill="#6ad5e7" /> {/* Luminous zipper pull */}

        {/* --- ARMS & HANDS TYPING --- */}
        {/* Left arm resting on knee */}
        <rect x="36" y="86" width="14" height="40" fill="#112a60" />
        <rect x="42" y="122" width="22" height="12" fill="#173571" />
        <rect x="60" y="124" width="12" height="8" fill="#e8c29b" /> {/* Hand */}

        {/* Right arm reaching toward keyboard */}
        <rect x="88" y="86" width="16" height="38" fill="#112a60" />
        <rect x="94" y="118" width="18" height="12" fill="#173571" />
        <rect x="104" y="122" width="12" height="8" fill="#e8c29b" /> {/* Hand */}

        {/* --- LAPTOP WORKSTATION --- */}
        {/* Base */}
        <rect x="68" y="128" width="52" height="8" fill="#061431" />
        <rect x="70" y="129" width="48" height="5" fill="#2b4c8a" />
        <rect x="76" y="130" width="36" height="2" fill="#6ad5e7" /> {/* Keyboard glow */}
        
        {/* Screen angled back */}
        <polygon points="112,96 122,96 122,130 112,130" fill="#061431" />
        <polygon points="114,98 120,98 120,128 114,128" fill="#112a60" />
        {/* Holographic glowing display projection */}
        <polygon points="113,99 119,99 119,127 113,127" fill="#6ad5e7" />
        <rect x="115" y="102" width="3" height="1" fill="#f7facd" />
        <rect x="115" y="106" width="3" height="1" fill="#a8e27c" />
        <rect x="115" y="110" width="3" height="1" fill="#ffffff" />
        
        {/* Projected Hologram beam into air */}
        <polygon points="120,100 148,82 148,124 120,126" fill="#6ad5e7" opacity="0.18" />
        {/* Mini code lines inside beam */}
        <line x1="126" y1="94" x2="142" y2="88" stroke="#a8e27c" strokeWidth="2" strokeDasharray="3 2" opacity="0.8" />
        <line x1="124" y1="102" x2="144" y2="98" stroke="#6ad5e7" strokeWidth="2" strokeDasharray="4 2" opacity="0.8" />
        <line x1="126" y1="112" x2="140" y2="108" stroke="#f7facd" strokeWidth="2" strokeDasharray="2 2" opacity="0.8" />

        {/* --- HEAD & HOODIE --- */}
        {/* Hair back / hood interior */}
        <rect x="52" y="44" width="38" height="38" fill="#061431" />
        {/* Face profile looking forward */}
        <rect x="66" y="52" width="22" height="22" fill="#f0cbb0" />
        {/* Eye focused on screen */}
        <rect x="80" y="58" width="4" height="2" fill="#0b1f4b" />
        <rect x="82" y="58" width="2" height="1" fill="#6ad5e7" /> {/* Screen reflection in eye */}
        {/* Stylized hair strands */}
        <rect x="54" y="38" width="36" height="14" fill="#1c1626" />
        <rect x="50" y="44" width="16" height="26" fill="#1c1626" />
        <rect x="76" y="40" width="18" height="12" fill="#282038" />
        <rect x="84" y="46" width="8" height="8" fill="#1c1626" />
        {/* Wind-blown hair tips */}
        <rect x="46" y="46" width="6" height="6" fill="#282038" />
        <rect x="42" y="50" width="6" height="4" fill="#282038" />

        {/* Headphone collar */}
        <rect x="60" y="66" width="22" height="8" fill="#a8e27c" />
        <rect x="56" y="62" width="8" height="12" fill="#061431" />
      </svg>
    </div>
  );
}
