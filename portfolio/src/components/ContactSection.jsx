import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { postContactMessage } from '../services/api';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await postContactMessage(formData);
      setStatus({ success: true, msg: res.message || 'Signal received! Your message was transmitted into the realm successfully.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Signal interrupted. Please check redstone repeaters or email directly.' });
    } finally {
      setLoading(false);
    }
  };

  const email = profile?.email || 'harsh@mirai.dev';
  const location = profile?.location || 'San Francisco & Mumbai';
  const statusText = profile?.status || 'Available for full-time engineering roles & GSoC/LFX 2026';

  return (
    <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column (5 cols): Intro & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#1A1016] border border-[#EF4444]/30 text-xs font-jersey text-[#EF4444] tracking-wider">
              <span>✉️ Chapter 07 // Redstone Signal Transmission</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-jersey text-white mt-3 leading-tight tracking-wide">
              Let's craft something remarkable.
            </h2>
            <p className="text-zinc-300 text-sm sm:text-base mt-3 leading-relaxed font-sans">
              Whether you are recruiting for a systems engineering team, exploring CNCF open-source collaboration, or developing an ambitious product, my transmitter is online.
            </p>
          </div>

          {/* Availability Badge */}
          <div className="surface-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-pixel text-emerald-400">
              <span className="w-2 h-2 bg-emerald-400 animate-ping" />
              <span>CURRENT BEACON STATUS</span>
            </div>
            <p className="text-xs sm:text-sm text-zinc-300 font-sans">
              {statusText}
            </p>
          </div>

          {/* Direct Communication Channels */}
          <div className="space-y-3">
            <a
              href={`mailto:${email}`}
              className="surface-card p-4 flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 mc-slot text-[#EF4444]">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-[10px] font-pixel text-zinc-400 uppercase tracking-wider">Direct Mail</div>
                  <div className="text-sm font-pixel font-bold text-white group-hover:text-[#00F0FF] transition-colors">{email}</div>
                </div>
              </div>
              <span className="text-xs font-pixel text-[#00F0FF]">Send ↗</span>
            </a>

            <div className="surface-card p-4 flex items-center gap-3">
              <div className="w-10 h-10 mc-slot text-[#F59E0B]">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-[10px] font-pixel text-zinc-400 uppercase tracking-wider">Realm Coordinates</div>
                <div className="text-sm font-pixel font-bold text-white">{location}</div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="pt-2 flex items-center gap-3">
            {profile?.github && (
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="mc-button text-xs"
              >
                <GithubIcon size={14} />
                <span>GitHub Profile</span>
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mc-button text-xs"
              >
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Functional Redstone Contact Form */}
        <div className="lg:col-span-7">
          <div className="surface-card p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-lg sm:text-xl font-pixel font-bold text-white">
                Transmit Redstone Signal
              </h3>
              <p className="text-xs text-zinc-400 mt-1 font-sans">
                Delivered directly to my dashboard inbox and real-time alerts.
              </p>
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 flex items-start gap-3 text-xs sm:text-sm font-pixel border-2 ${
                  status.success
                    ? 'bg-[#064E3B] text-[#A7F3D0] border-[#10B981]'
                    : 'bg-[#4C0519] text-[#FECDD3] border-[#F43F5E]'
                }`}
              >
                {status.success ? (
                  <CheckCircle2 size={18} className="text-[#34D399] flex-shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} className="text-[#FB7185] flex-shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="mc-contact-name" className="text-xs font-pixel text-zinc-300 uppercase tracking-wider">
                    Player Name *
                  </label>
                  <input
                    id="mc-contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Steve / Recruiter…"
                    className="w-full px-4 py-2.5 bg-[#141622] text-white border-2 border-black focus:outline-none focus:border-[#00F0FF] font-mono text-sm shadow-[inset_2px_2px_0px_#0A0B0E]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="mc-contact-email" className="text-xs font-pixel text-zinc-300 uppercase tracking-wider">
                    Email Address *
                  </label>
                  <input
                    id="mc-contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="steve@realm.dev"
                    className="w-full px-4 py-2.5 bg-[#141622] text-white border-2 border-black focus:outline-none focus:border-[#00F0FF] font-mono text-sm shadow-[inset_2px_2px_0px_#0A0B0E]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mc-contact-subject" className="text-xs font-pixel text-zinc-300 uppercase tracking-wider">
                  Transmission Subject *
                </label>
                <input
                  id="mc-contact-subject"
                  name="subject"
                  type="text"
                  required
                  autoComplete="off"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Systems Engineer role / Open source collaboration…"
                  className="w-full px-4 py-2.5 bg-[#141622] text-white border-2 border-black focus:outline-none focus:border-[#00F0FF] font-mono text-sm shadow-[inset_2px_2px_0px_#0A0B0E]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="mc-contact-message" className="text-xs font-pixel text-zinc-300 uppercase tracking-wider">
                  Signal Payload (Message) *
                </label>
                <textarea
                  id="mc-contact-message"
                  name="message"
                  required
                  rows={5}
                  autoComplete="off"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Transmit your message specifications, team details, or collaboration ideas…"
                  className="w-full px-4 py-2.5 bg-[#141622] text-white border-2 border-black focus:outline-none focus:border-[#00F0FF] font-mono text-sm shadow-[inset_2px_2px_0px_#0A0B0E] resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mc-button mc-button-primary w-full py-3 text-sm cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-[#00F0FF]" aria-hidden="true" />
                    <span>Broadcasting Signal…</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
                    <span>⚡ Broadcast Signal to Harsh Koli</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
