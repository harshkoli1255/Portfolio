import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, CloudRain, Cloud, Wind, Droplets, Thermometer } from 'lucide-react';

const CONDITIONS = {
  sunny: {
    temp: '28°C',
    label: 'Sunny & Clear',
    humidity: '42%',
    wind: '12 km/h',
    bg: 'from-[#60A5FA]/20 via-[#93C5FD]/10 to-[#FDE68A]/20',
    accent: '#F59E0B',
    forecast: [
      { day: 'Mon', t: '28°', icon: '☀️' },
      { day: 'Tue', t: '29°', icon: '☀️' },
      { day: 'Wed', t: '27°', icon: '⛅' },
      { day: 'Thu', t: '25°', icon: '🌧️' },
    ],
  },
  cloudy: {
    temp: '22°C',
    label: 'Partly Cloudy',
    humidity: '65%',
    wind: '18 km/h',
    bg: 'from-[#94A3B8]/20 via-[#CBD5E1]/10 to-[#E2E8F0]/20',
    accent: '#64748B',
    forecast: [
      { day: 'Mon', t: '22°', icon: '⛅' },
      { day: 'Tue', t: '23°', icon: '⛅' },
      { day: 'Wed', t: '21°', icon: '🌧️' },
      { day: 'Thu', t: '20°', icon: '🌧️' },
    ],
  },
  rainy: {
    temp: '18°C',
    label: 'Light Showers',
    humidity: '88%',
    wind: '24 km/h',
    bg: 'from-[#3B82F6]/25 via-[#1D4ED8]/15 to-[#60A5FA]/10',
    accent: '#2563EB',
    forecast: [
      { day: 'Mon', t: '18°', icon: '🌧️' },
      { day: 'Tue', t: '17°', icon: '🌧️' },
      { day: 'Wed', t: '19°', icon: '⛅' },
      { day: 'Thu', t: '22°', icon: '☀️' },
    ],
  },
};

export default function WeatherPreview() {
  const [activeCondition, setActiveCondition] = useState('sunny');
  const cond = CONDITIONS[activeCondition];

  return (
    <div className="w-full h-full min-h-[220px] p-5 flex flex-col justify-between bg-gradient-to-br from-[#1E293B] to-[#0F172A] text-white select-none">
      {/* Top Bar: Selector pills + Demo Badge */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex items-center gap-1.5 bg-white/10 rounded-full p-1 text-xs">
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setActiveCondition('sunny'); }}
            className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
              activeCondition === 'sunny' ? 'bg-[#F59E0B] text-white shadow-xs font-semibold' : 'text-white/70 hover:text-white'
            }`}
          >
            <Sun className="w-3 h-3" />
            <span>Sun</span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setActiveCondition('cloudy'); }}
            className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
              activeCondition === 'cloudy' ? 'bg-[#64748B] text-white shadow-xs font-semibold' : 'text-white/70 hover:text-white'
            }`}
          >
            <Cloud className="w-3 h-3" />
            <span>Cloud</span>
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); setActiveCondition('rainy'); }}
            className={`px-2.5 py-1 rounded-full transition-all flex items-center gap-1 cursor-pointer ${
              activeCondition === 'rainy' ? 'bg-[#3B82F6] text-white shadow-xs font-semibold' : 'text-white/70 hover:text-white'
            }`}
          >
            <CloudRain className="w-3 h-3" />
            <span>Rain</span>
          </button>
        </div>
        <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Simulated Demo
        </span>
      </div>

      {/* Main Condition Display */}
      <div className="py-4 flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-baseline gap-2">
            <span className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight">
              {cond.temp}
            </span>
            <span className="text-sm font-medium text-white/80">{cond.label}</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-white/60 pt-1">
            <span className="flex items-center gap-1">
              <Droplets className="w-3 h-3 text-[#38BDF8]" /> {cond.humidity}
            </span>
            <span className="flex items-center gap-1">
              <Wind className="w-3 h-3 text-[#A7F3D0]" /> {cond.wind}
            </span>
          </div>
        </div>

        {/* Dynamic Graphic */}
        <div className="relative w-16 h-16 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {activeCondition === 'sunny' && (
              <motion.div
                key="sunny"
                initial={{ scale: 0.8, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <div className="absolute inset-0 rounded-full bg-[#F59E0B]/30 blur-md animate-pulse" />
                <Sun className="w-12 h-12 text-[#FBBF24] relative z-10" />
              </motion.div>
            )}
            {activeCondition === 'cloudy' && (
              <motion.div
                key="cloudy"
                initial={{ scale: 0.8, opacity: 0, x: -10 }}
                animate={{ scale: 1, opacity: 1, x: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <Cloud className="w-12 h-12 text-[#94A3B8]" />
              </motion.div>
            )}
            {activeCondition === 'rainy' && (
              <motion.div
                key="rainy"
                initial={{ scale: 0.8, opacity: 0, y: -10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="relative"
              >
                <CloudRain className="w-12 h-12 text-[#60A5FA]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 4-Day Forecast Strip */}
      <div className="grid grid-cols-4 gap-2 pt-2 border-t border-white/10 text-center">
        {cond.forecast.map((f, i) => (
          <div key={i} className="rounded-lg bg-white/5 py-1.5 px-1">
            <span className="block text-[10px] text-white/50">{f.day}</span>
            <span className="text-xs my-0.5 block">{f.icon}</span>
            <span className="block text-xs font-mono font-semibold text-white/90">{f.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
