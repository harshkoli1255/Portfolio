import React, { useState } from 'react';
import { BookOpen, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import { postContactMessage } from '../../services/api';

export default function AboutBlogContactSection({ profile, publicContent }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: 'idle', text: '' });

  const aboutText =
    publicContent?.about?.bio ||
    profile?.bio ||
    'Software developer focused on full-stack web applications, AI retrieval pipelines, and open-source observability.';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ type: 'submitting', text: '' });
    try {
      await postContactMessage(form);
      setForm({ name: '', email: '', message: '' });
      setStatus({ type: 'success', text: 'Message delivered. Thank you for reaching out.' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err?.message || 'Unable to send message right now. Please try email directly.',
      });
    }
  };

  return (
    <>
      {/* About & Blog */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative z-10 py-16 sm:py-24 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 studio-card p-6 sm:p-8 lg:p-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF8800]/18 text-[#27271F] text-xs font-mono font-semibold mb-3">
              About Me
            </span>
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-4xl text-[#27271F]"
            >
              Engineering with Clarity &amp; Craft
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#5C5B50] leading-relaxed">
              {aboutText}
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-[#27271F]">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8DCCB]/80">
                <MapPin className="w-4 h-4 text-[#FF8800]" />
                {profile?.location || 'San Francisco & Mumbai'}
              </span>
              {profile?.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#E8DCCB]/80 hover:bg-[#FF8800]/20 transition-colors studio-focus"
                >
                  <Mail className="w-4 h-4 text-[#253D80]" />
                  {profile.email}
                </a>
              )}
            </div>
          </div>

          <div
            id="blog"
            aria-labelledby="blog-heading"
            className="lg:col-span-5 studio-card-sand p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FCF8F2] text-[#27271F] text-xs font-mono font-semibold mb-3">
                <BookOpen className="w-3.5 h-3.5 text-[#253D80]" />
                Studio Notes &amp; Blog
              </span>
              <h2 id="blog-heading" className="font-display font-bold text-2xl sm:text-3xl text-[#27271F]">
                Writing &amp; Architecture Notes
              </h2>
              <p className="mt-3 text-[#5C5B50] text-sm sm:text-base leading-relaxed">
                Technical essays on Three.js performance, OpenTelemetry instrumentation, and AI retrieval systems are being prepared.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#27271F]/10 text-xs font-mono text-[#5C5B50]">
              Status: Editorial archive ready for upcoming posts.
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 05: Let's Connect */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="relative z-10 py-20 sm:py-28 px-4 sm:px-6 lg:px-10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 studio-card p-6 sm:p-8 lg:p-10">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F9D65C]/45 text-[#27271F] text-xs font-mono font-semibold mb-3">
              05 / Let&apos;s Connect
            </span>
            <h2
              id="contact-heading"
              className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-[#27271F]"
            >
              Start a Conversation
            </h2>
            <p className="mt-3 text-[#5C5B50] text-base sm:text-lg leading-relaxed">
              Interested in collaborating on software engineering, open-source tooling, or interactive web experiences? Send a note directly to the studio.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile?.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E8DCCB] text-[#27271F] text-sm font-medium hover:bg-[#27271F] hover:text-[#FCF8F2] transition-colors studio-focus min-h-[44px]"
                >
                  <GitHubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              )}
              {profile?.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#E8DCCB] text-[#27271F] text-sm font-medium hover:bg-[#253D80] hover:text-[#FCF8F2] transition-colors studio-focus min-h-[44px]"
                >
                  <LinkedInIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 studio-card p-6 sm:p-8 lg:p-10 space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-[#27271F] mb-1.5">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6EEE3] border border-[#27271F]/15 text-[#27271F] placeholder:text-[#5C5B50]/60 studio-focus min-h-[44px]"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-[#27271F] mb-1.5">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-2xl bg-[#F6EEE3] border border-[#27271F]/15 text-[#27271F] placeholder:text-[#5C5B50]/60 studio-focus min-h-[44px]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-[#27271F] mb-1.5">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project or team..."
                className="w-full px-4 py-3 rounded-2xl bg-[#F6EEE3] border border-[#27271F]/15 text-[#27271F] placeholder:text-[#5C5B50]/60 studio-focus"
              />
            </div>

            {status.type === 'success' && (
              <div className="flex items-center gap-2 text-sm text-[#27271F] bg-[#91C943]/25 px-4 py-3 rounded-2xl">
                <CheckCircle2 className="w-4 h-4 text-[#27271F]" />
                <span>{status.text}</span>
              </div>
            )}
            {status.type === 'error' && (
              <div className="text-sm text-[#27271F] bg-[#FF8800]/20 px-4 py-3 rounded-2xl">
                {status.text}
              </div>
            )}

            <button
              type="submit"
              disabled={status.type === 'submitting'}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#FF8800] text-[#27271F] font-semibold hover:bg-[#E06E00] hover:text-[#FCF8F2] transition-colors cursor-pointer disabled:opacity-60 studio-focus min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span>{status.type === 'submitting' ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </section>

      <footer className="relative z-10 pb-10 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto studio-card-sand px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-[#5C5B50]">
          <p className="font-medium text-[#27271F]">
            &copy; {new Date().getFullYear()} Harsh Koli — Developer Studio
          </p>
          <p className="font-mono text-xs">
            Built with React, Three.js &amp; GSAP ScrollTrigger
          </p>
        </div>
      </footer>
    </>
  );
}
