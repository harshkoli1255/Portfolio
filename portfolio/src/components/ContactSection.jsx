import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, Sparkles, Radio, Download, ExternalLink, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './Icons';
import { postContactMessage } from '../services/api';
import { sound } from '../utils/audio';
import { PixelDiamond, PixelButton, QuestBadge } from './game/PixelElements';

export default function ContactSection({ profile }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    sound.playBlip(880);

    try {
      const res = await postContactMessage(formData);
      setStatus({ success: true, msg: res.message || 'Signal transmitted successfully to the station log!' });
      setFormData({ name: '', email: '', subject: '', message: '' });
      sound.playSuccess();
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Transmission failed. Station link unreachable.' });
      sound.playBlip(300);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-8 relative bg-[#061431] border-t-2 border-[#2b4c8a]">
      {/* Background Pixel Dither Texture */}
      <div className="absolute inset-0 pixel-dither opacity-20 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 font-hud text-xs text-[#a8e27c] tracking-widest uppercase mb-2">
            <PixelDiamond size={8} color="#a8e27c" />
            <span>COMMUNICATION STATION // SECTOR 08</span>
            <PixelDiamond size={8} color="#a8e27c" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#f3f1e2] tracking-tight font-sans">
            DISPATCH TRANSMISSION
          </h2>
          <p className="mt-2 text-sm sm:text-base font-sans text-[#a7b6d6] max-w-xl mx-auto">
            Direct subspace uplink for recruitment, engineering inquiries, open-source collaboration, and strategic consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Station Telemetry & Direct Relays */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Station Status Card */}
            <div className="game-card p-6">
              <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-4 font-hud text-xs">
                <span className="text-[#a8e27c] flex items-center gap-1.5 font-bold">
                  <Radio size={14} className="animate-pulse" />
                  RELAY OUTPOST 01
                </span>
                <span className="text-[#6ad5e7]">UPLINK: ACTIVE</span>
              </div>

              {/* Antenna Illustration */}
              <div className="py-4 flex justify-center">
                <svg width="120" height="90" viewBox="0 0 120 90" shapeRendering="crispEdges">
                  {/* Radio Waves */}
                  <path d="M40 20 Q 60 10 80 20" stroke="#a8e27c" strokeWidth="2" fill="none" opacity="0.8" />
                  <path d="M30 14 Q 60 0 90 14" stroke="#6ad5e7" strokeWidth="2" fill="none" opacity="0.6" />
                  <path d="M20 8 Q 60 -10 100 8" stroke="#f7facd" strokeWidth="2" fill="none" opacity="0.4" />
                  {/* Central Tower */}
                  <rect x="58" y="24" width="4" height="60" fill="#2b4c8a" />
                  <polygon points="60,20 54,26 66,26" fill="#a8e27c" />
                  <circle cx="60" cy="18" r="4" fill="#f7facd" />
                  {/* Crossbeams */}
                  <rect x="46" y="44" width="28" height="3" fill="#173571" />
                  <rect x="40" y="60" width="40" height="3" fill="#173571" />
                  <rect x="34" y="76" width="52" height="4" fill="#0b1f4b" />
                  {/* Base Legs */}
                  <polygon points="34,80 30,88 38,88" fill="#2b4c8a" />
                  <polygon points="86,80 82,88 90,88" fill="#2b4c8a" />
                </svg>
              </div>

              {/* Station Metrics */}
              <div className="space-y-2 font-hud text-xs pt-2">
                <div className="flex justify-between text-[#a7b6d6]">
                  <span>FREQUENCY:</span>
                  <span className="text-[#f3f1e2]">1420.405 MHz (HYDROGEN LINE)</span>
                </div>
                <div className="flex justify-between text-[#a7b6d6]">
                  <span>RESPONSE TIME:</span>
                  <span className="text-[#a8e27c]">&lt; 24 EARTH HOURS</span>
                </div>
                <div className="flex justify-between text-[#a7b6d6]">
                  <span>AVAILABILITY:</span>
                  <span className="text-[#f7facd]">{profile?.status || 'READY FOR MISSIONS'}</span>
                </div>
              </div>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3 font-hud text-xs">
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="game-card p-3 px-4 flex items-center justify-between group hover:border-[#a8e27c] transition-all"
                >
                  <span className="flex items-center gap-2 text-[#a7b6d6]">
                    <Mail size={16} className="text-[#6ad5e7]" />
                    EMAIL LINK:
                  </span>
                  <span className="text-[#f3f1e2] group-hover:text-[#a8e27c] font-mono">
                    {profile.email}
                  </span>
                </a>
              )}

              {profile?.resume_url && (
                <a
                  href={profile.resume_url}
                  download="CV.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="game-card p-3 px-4 flex items-center justify-between group hover:border-[#a8e27c] transition-all"
                >
                  <span className="flex items-center gap-2 text-[#a7b6d6]">
                    <Download size={16} className="text-[#a8e27c]" />
                    DOCUMENTATION:
                  </span>
                  <span className="text-[#a8e27c] font-bold">
                    DOWNLOAD RESUME (CV.PDF)
                  </span>
                </a>
              )}

              {/* Social Channels Relay */}
              <div className="game-card p-3 px-4 flex items-center justify-between">
                <span className="text-[#a7b6d6]">COMM RELAYS:</span>
                <div className="flex items-center gap-2">
                  {profile?.github_url && (
                    <a
                      href={profile.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 bg-[#061431] border border-[#2b4c8a] text-[#f3f1e2] hover:text-[#a8e27c] hover:border-[#a8e27c] transition-all"
                      title="GitHub Station"
                    >
                      <GithubIcon size={14} />
                    </a>
                  )}
                  {profile?.linkedin_url && (
                    <a
                      href={profile.linkedin_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 bg-[#061431] border border-[#2b4c8a] text-[#f3f1e2] hover:text-[#6ad5e7] hover:border-[#6ad5e7] transition-all"
                      title="LinkedIn Station"
                    >
                      <LinkedinIcon size={14} />
                    </a>
                  )}
                  {profile?.twitter_url && (
                    <a
                      href={profile.twitter_url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 bg-[#061431] border border-[#2b4c8a] text-[#f3f1e2] hover:text-[#a8e27c] hover:border-[#a8e27c] transition-all"
                      title="Twitter/X Station"
                    >
                      <TwitterIcon size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Transmission Form Console */}
          <div className="lg:col-span-7">
            <div className="game-card p-6 sm:p-8">
              
              <div className="flex items-center justify-between border-b-2 border-[#2b4c8a] pb-3 mb-6 font-hud text-xs">
                <span className="text-[#f7facd] uppercase">TRANSMISSION INPUT CONSOLE</span>
                <span className="text-[#a7b6d6]">PORT: 5000 / ENCRYPTED</span>
              </div>

              {/* Status Banner */}
              {status && (
                <div 
                  className={`p-4 border-2 mb-6 font-hud text-xs flex items-center gap-2 ${
                    status.success 
                      ? 'bg-[#1b4332] text-[#a8e27c] border-[#a8e27c]' 
                      : 'bg-[#431b1b] text-[#ff8080] border-[#ff8080]'
                  }`}
                >
                  {status.success ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                  <span>{status.msg}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Operator Name */}
                  <div>
                    <label htmlFor="sender-name" className="block font-hud text-xs text-[#a7b6d6] uppercase tracking-wider mb-1">
                      OPERATOR / SENDER NAME *
                    </label>
                    <input
                      id="sender-name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Satoshi Nakamoto"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#061431] border-2 border-[#2b4c8a] px-3.5 py-2.5 text-[#f3f1e2] placeholder:text-[#a7b6d6]/40 focus:border-[#a8e27c] focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Operator Email */}
                  <div>
                    <label htmlFor="sender-email" className="block font-hud text-xs text-[#a7b6d6] uppercase tracking-wider mb-1">
                      RETURN FREQUENCY (EMAIL) *
                    </label>
                    <input
                      id="sender-email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. operator@guild.org"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#061431] border-2 border-[#2b4c8a] px-3.5 py-2.5 text-[#f3f1e2] placeholder:text-[#a7b6d6]/40 focus:border-[#a8e27c] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Mission Subject */}
                <div>
                  <label htmlFor="sender-subject" className="block font-hud text-xs text-[#a7b6d6] uppercase tracking-wider mb-1">
                    TRANSMISSION TOPIC / SUBJECT *
                  </label>
                  <input
                    id="sender-subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="e.g. Architecture Exploration // Role Opportunity"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-[#061431] border-2 border-[#2b4c8a] px-3.5 py-2.5 text-[#f3f1e2] placeholder:text-[#a7b6d6]/40 focus:border-[#a8e27c] focus:outline-none transition-colors"
                  />
                </div>

                {/* Packet Message */}
                <div>
                  <label htmlFor="sender-message" className="block font-hud text-xs text-[#a7b6d6] uppercase tracking-wider mb-1">
                    PACKET PAYLOAD / MESSAGE *
                  </label>
                  <textarea
                    id="sender-message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Provide your mission briefing, architecture requirements, or project vision..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#061431] border-2 border-[#2b4c8a] p-3.5 text-[#f3f1e2] placeholder:text-[#a7b6d6]/40 focus:border-[#a8e27c] focus:outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <PixelButton
                    variant="primary"
                    size="lg"
                    icon={Send}
                    disabled={loading}
                    className="w-full"
                  >
                    {loading ? 'TRANSMITTING SIGNAL...' : 'TRANSMIT PACKET TO STATION'}
                  </PixelButton>
                </div>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
