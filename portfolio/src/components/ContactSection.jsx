import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, Loader2, ArrowUpRight } from 'lucide-react';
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
      setStatus({
        success: true,
        msg: res.message || 'Message received. Thank you for reaching out.',
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        success: false,
        msg: err.message || 'Unable to send message right now. Please email directly.',
      });
    } finally {
      setLoading(false);
    }
  };

  const email =
    !profile?.email || profile.email === 'harsh@mirai.dev' || profile.email === 'contact@example.dev'
      ? 'harshkoli1255@gmail.com'
      : profile.email;
  const location = profile?.location || 'San Francisco & Mumbai';
  const statusText = profile?.status || 'AI & ML Engineering Student · Open to internships & open-source collaboration.';

  return (
    <section id="contact" className="py-16 sm:py-24 px-6 max-w-[1200px] mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-mono text-[#A8C5AD]">Contact</p>
            <h1 className="text-3xl sm:text-5xl font-semibold text-[#F4F5F2] leading-tight">
              Get in touch.
            </h1>
            <p className="text-base text-[#A1AAA3] leading-relaxed">
              {statusText}
            </p>
          </div>

          <div className="space-y-3 pt-2 text-sm">
            <a
              href={`mailto:${email}`}
              className="flex items-center justify-between p-4 rounded-lg bg-[#161917] border border-[#292E2A] hover:border-[#A8C5AD] transition-colors group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Mail size={16} className="text-[#A8C5AD] flex-shrink-0" aria-hidden="true" />
                <span className="text-[#F4F5F2] group-hover:text-[#A8C5AD] transition-colors truncate">{email}</span>
              </div>
              <ArrowUpRight size={15} className="text-[#7D877F] flex-shrink-0" aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3 p-4 rounded-lg bg-[#161917] border border-[#292E2A]">
              <MapPin size={16} className="text-[#D1BA96] flex-shrink-0" aria-hidden="true" />
              <span className="text-[#A1AAA3]">{location}</span>
            </div>
          </div>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            {profile?.github && (
              <a href={profile.github} target="_blank" rel="noreferrer" className="btn-secondary text-xs py-2 px-3.5 min-h-[40px]">
                <GithubIcon size={14} />
                <span>GitHub</span>
              </a>
            )}
            {profile?.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-secondary text-xs py-2 px-3.5 min-h-[40px]">
                <LinkedinIcon size={14} />
                <span>LinkedIn</span>
              </a>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="p-6 sm:p-8 rounded-lg bg-[#161917] border border-[#292E2A] space-y-5">
            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`p-4 rounded-md flex items-start gap-3 text-sm border ${status.success
                  ? 'bg-[#A8C5AD]/10 text-[#A8C5AD] border-[#A8C5AD]/30'
                  : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                  }`}
              >
                {status.success ? (
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <AlertCircle size={18} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#A1AAA3]">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#111411] text-[#F4F5F2] border border-[#292E2A] focus:outline-none focus:border-[#A8C5AD] text-sm placeholder:text-[#7D877F]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#A1AAA3]">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    spellCheck={false}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-md bg-[#111411] text-[#F4F5F2] border border-[#292E2A] focus:outline-none focus:border-[#A8C5AD] text-sm placeholder:text-[#7D877F]"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="block text-xs font-medium text-[#A1AAA3]">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  autoComplete="off"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Engineering role or collaboration"
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#111411] text-[#F4F5F2] border border-[#292E2A] focus:outline-none focus:border-[#A8C5AD] text-sm placeholder:text-[#7D877F]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#A1AAA3]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  autoComplete="off"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Share role details, project scope, or collaboration ideas..."
                  className="w-full px-3.5 py-2.5 rounded-md bg-[#111411] text-[#F4F5F2] border border-[#292E2A] focus:outline-none focus:border-[#A8C5AD] text-sm placeholder:text-[#7D877F] resize-none"
                />
              </div>

              <button type="submit" disabled={loading} className="btn-primary w-full">
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={15} aria-hidden="true" />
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
