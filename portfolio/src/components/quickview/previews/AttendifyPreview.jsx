import React, { useState } from 'react';
import { Fingerprint, Radio, MapPin, ShieldCheck } from 'lucide-react';

const CHECKS = [
  { id: 'bio', label: 'Biometric', detail: 'FaceID / WebAuthn token verified', status: 'Verified', Icon: Fingerprint, color: '#34D399' },
  { id: 'ultra', label: 'Ultrasonic', detail: '18.5 kHz classroom beacon matched', status: 'In Room', Icon: Radio, color: '#38BDF8' },
  { id: 'gps', label: 'GPS Fence', detail: 'Within 15m of Lecture Hall B', status: '9m radius', Icon: MapPin, color: '#FBBF24' },
];

export default function AttendifyPreview() {
  const [activeId, setActiveId] = useState('bio');
  const current = CHECKS.find((c) => c.id === activeId) || CHECKS[0];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#0B191E] text-white p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#34D399]" />
          <span className="text-xs font-semibold">Attendify Zero-Proxy Check</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Simulated Demo
        </span>
      </div>

      <div className="flex gap-1.5 py-2">
        {CHECKS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveId(id);
            }}
            className={`flex-1 px-2.5 py-1.5 rounded-lg text-[11px] font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              activeId === id
                ? 'bg-[#10B981] text-[#052E16] font-bold shadow-xs'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-white">{current.label} Layer</span>
          <span className="font-mono text-[11px] font-bold" style={{ color: current.color }}>
            {current.status}
          </span>
        </div>
        <p className="text-[11px] text-white/75">{current.detail}</p>
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>3-Factor Anti-Proxy Gate</span>
        <span className="font-mono text-[#34D399]">Attendance Marked ✓</span>
      </div>
    </div>
  );
}
