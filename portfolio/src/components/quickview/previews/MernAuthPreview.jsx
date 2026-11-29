import React, { useState } from 'react';
import { Lock, KeyRound, MailCheck, Shield } from 'lucide-react';

const STEPS = [
  { id: 'login', label: '1. Sign In', title: 'bcrypt + Credentials', detail: 'Verifies salted bcryptjs hash against MongoDB user record.', badge: '200 OK' },
  { id: 'jwt', label: '2. JWT Cookie', title: 'HTTP-Only Session', detail: 'Issues signed JWT inside secure httpOnly, sameSite cookie.', badge: 'Signed' },
  { id: 'mail', label: '3. Verify', title: 'Nodemailer OTP', detail: 'Dispatches 6-digit verification & password reset link.', badge: 'Delivered' },
];

export default function MernAuthPreview() {
  const [stepIdx, setStepIdx] = useState(0);
  const step = STEPS[stepIdx];

  return (
    <div className="w-full h-full min-h-[220px] bg-[#111827] text-white p-4 flex flex-col justify-between font-sans select-none border-b border-white/10">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-[#38BDF8]" />
          <span className="text-xs font-semibold">MERN-AUTH Security Flow</span>
        </div>
        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/10 text-white/60">
          Simulated Demo
        </span>
      </div>

      <div className="flex gap-1.5 py-2">
        {STEPS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setStepIdx(idx);
            }}
            className={`flex-1 px-2 py-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
              stepIdx === idx
                ? 'bg-[#38BDF8] text-[#0F172A] font-bold shadow-xs'
                : 'bg-white/5 text-white/70 hover:bg-white/10'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold flex items-center gap-1.5">
            {stepIdx === 0 && <Lock className="w-3.5 h-3.5 text-[#38BDF8]" />}
            {stepIdx === 1 && <KeyRound className="w-3.5 h-3.5 text-[#FBBF24]" />}
            {stepIdx === 2 && <MailCheck className="w-3.5 h-3.5 text-[#34D399]" />}
            <span>{step.title}</span>
          </span>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#34D399]/20 text-[#34D399]">
            {step.badge}
          </span>
        </div>
        <p className="text-[11px] text-white/75">{step.detail}</p>
      </div>

      <div className="flex items-center justify-between text-[11px] text-white/60 pt-2 border-t border-white/10">
        <span>Express · Mongoose · Nodemailer</span>
        <span className="font-mono text-[#38BDF8]">JWT Protected</span>
      </div>
    </div>
  );
}
