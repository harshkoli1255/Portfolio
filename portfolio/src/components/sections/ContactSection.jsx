import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Send, CheckCircle2, AlertCircle, Copy, Check, Clock } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import { SOCIAL_LINKS } from '../../config/socialLinks';
import { postContactMessage } from '../../services/api';
import { BUTTON_SPRING, EASE_OUT } from '../../experience/motionTokens';

export default function ContactSection({ profile, onMailSent }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });
  const [copied, setCopied] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const email = profile?.email || SOCIAL_LINKS.email;
  const github = profile?.github || SOCIAL_LINKS.github;
  const linkedin =
    !profile?.linkedin || /linkedin\.com\/in\/harshkoli\/?$/i.test(profile.linkedin)
      ? SOCIAL_LINKS.linkedin
      : profile.linkedin;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cooldown > 0 || status.type === 'submitting') return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill out your name, email, and message.' });
      return;
    }

    setStatus({ type: 'submitting', text: '' });
    try {
      await postContactMessage(form);
      setStatus({ type: 'success', text: 'Message delivered. Thank you for reaching out!' });
      setForm({ name: '', email: '', message: '' });
      setCooldown(30);
      onMailSent?.();
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.message || 'Unable to send message right now. Please try email directly.',
      });
    }
  };

  return (
    <section
      id="contact"
      data-chapter="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 pt-24 pb-12 sm:pt-32 sm:pb-16 px-5 sm:px-8 lg:px-12 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Open 5-column 3D stage for Sunset Square fountain, streetlamps & cottages */}
          <div className="hidden lg:block lg:col-span-5 min-h-[400px]" aria-hidden="true" />

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT }}
            className="lg:col-span-7 town-surface p-6 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D45A45]">
              Sunset Square
            </p>
            <h2
              id="contact-heading"
              className="mt-1.5 font-display font-bold text-3xl sm:text-4xl text-[#243E32]"
            >
              Let&apos;s build something together
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#466155]">
              Available for software engineering roles, full-stack product work, and open-source
              collaboration.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#243E32] hover:text-[#D45A45] town-focus rounded py-1"
              >
                <Mail className="w-4 h-4 text-[#D45A45]" aria-hidden="true" />
                <span>{email}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-xs font-semibold text-[#243E32] hover:border-[#243E32]/35 town-focus min-h-[36px] cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#244C3C]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <a
                href={github}
                target="_blank"
                rel="noreferrer"
                aria-label="Harsh Koli on GitHub"
                className="town-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-xs font-semibold text-[#243E32] hover:bg-[#244C3C] hover:text-white town-focus min-h-[40px]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="Harsh Koli on LinkedIn"
                className="town-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6F1E2] border border-[#243E32]/15 text-xs font-semibold text-[#243E32] hover:bg-[#4164AD] hover:text-white town-focus min-h-[40px]"
              >
                <LinkedInIcon className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-[#243E32] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl bg-white/90 border border-[#243E32]/18 px-4 py-2.5 text-sm text-[#243E32] placeholder:text-[#466155]/60 town-focus"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#243E32] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white/90 border border-[#243E32]/18 px-4 py-2.5 text-sm text-[#243E32] placeholder:text-[#466155]/60 town-focus"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#243E32] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or role..."
                  className="w-full rounded-xl bg-white/90 border border-[#243E32]/18 px-4 py-2.5 text-sm text-[#243E32] placeholder:text-[#466155]/60 town-focus"
                />
              </div>

              {status.type === 'success' && (
                <p
                  role="status"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#244C3C]"
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{status.text}</span>
                </p>
              )}
              {status.type === 'error' && (
                <p
                  role="alert"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#D45A45]"
                >
                  <AlertCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{status.text}</span>
                </p>
              )}

              <div>
                <motion.button
                  type="submit"
                  disabled={status.type === 'submitting' || cooldown > 0}
                  whileTap={{ scale: 0.97 }}
                  transition={BUTTON_SPRING}
                  className="town-press inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D45A45] text-white font-semibold text-sm hover:bg-[#B84734] disabled:opacity-60 disabled:cursor-not-allowed town-focus min-h-[44px] cursor-pointer"
                >
                  {cooldown > 0 ? (
                    <>
                      <Clock className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sent! Resend in {cooldown}s</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>{status.type === 'submitting' ? 'Sending...' : 'Send message'}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

        <footer className="mt-12 px-5 py-3 rounded-2xl bg-[#FBF8EE]/88 backdrop-blur-xs border border-[#243E32]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#243E32]/85">
          <p className="font-display font-semibold text-[#243E32]">
            Tiny Tech Town — A little world built with code.
          </p>
          <p>© {new Date().getFullYear()} {profile?.name || 'Harsh Koli'}</p>
        </footer>
      </div>
    </section>
  );
}
