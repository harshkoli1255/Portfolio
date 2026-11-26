import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, FileText, Loader2, MessageSquare } from 'lucide-react';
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
      setStatus({ success: true, msg: res.message || 'Thank you! Your message was sent successfully. I will get back to you promptly.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Unable to deliver message right now. Please try again or reach out directly via email.' });
    } finally {
      setLoading(false);
    }
  };

  const email = profile?.email || 'harsh@mirai.dev';
  const location = profile?.location || 'San Francisco & Remote';
  const statusText = profile?.status || 'Available for full-time engineering roles & GSoC/LFX 2026';

  return (
    <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column (5 cols): Intro & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-mono bg-rose-600/10 text-rose-800 border border-rose-600/20">
              Chapter 06 // Connect & Collaborate
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mt-3 leading-tight">
              Let's build something remarkable.
            </h2>
            <p className="text-slate-700 text-base sm:text-lg mt-3 leading-relaxed">
              Whether you are recruiting for a systems engineering team, exploring CNCF open-source collaboration, or developing an ambitious product, my inbox is open.
            </p>
          </div>

          {/* Availability Badge */}
          <div className="surface-card p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 font-mono">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>CURRENT AVAILABILITY</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 font-medium">
              {statusText}
            </p>
          </div>

          {/* Direct Communication Channels */}
          <div className="space-y-3">
            <a
              href={`mailto:${email}`}
              className="surface-card p-4 flex items-center justify-between group hover:border-purple-400 transition-all cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Direct Email</div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-purple-700 transition-colors">{email}</div>
                </div>
              </div>
              <span className="text-xs font-bold text-purple-700 font-mono">Send ↗</span>
            </a>

            <div className="surface-card p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center shadow-sm">
                <MapPin size={18} />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-wider font-mono">Primary Coordinates</div>
                <div className="text-sm font-bold text-slate-900">{location}</div>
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
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/90 text-slate-900 border border-slate-200/80 font-bold text-xs hover:border-purple-500 hover:text-purple-700 transition-all shadow-xs"
              >
                <GithubIcon size={15} />
                <span>GitHub Profile</span>
              </a>
            )}
            {profile?.linkedin && (
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/90 text-slate-900 border border-slate-200/80 font-bold text-xs hover:border-purple-500 hover:text-purple-700 transition-all shadow-xs"
              >
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Functional Contact Form */}
        <div className="lg:col-span-7">
          <div className="surface-card p-6 sm:p-10 space-y-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Delivered directly to my dashboard and notifications.
              </p>
            </div>

            {status && (
              <div
                className={`p-4 rounded-xl flex items-start gap-3 text-xs sm:text-sm font-medium ${
                  status.success
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {status.success ? (
                  <CheckCircle2 size={18} className="text-emerald-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="text-rose-600 flex-shrink-0 mt-0.5" />
                )}
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Ada Lovelace"
                    className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-200 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 text-sm shadow-xs transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="ada@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-200 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 text-sm shadow-xs transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Systems Engineer role / Open source collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-200 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 text-sm shadow-xs transition-all"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-bold text-slate-700 uppercase tracking-wider font-mono">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your team, project specifications, or collaboration idea..."
                  className="w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-200 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/20 text-sm shadow-xs transition-all resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-purple-400" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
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
