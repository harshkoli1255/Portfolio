import React, { useState } from 'react';
import { Send, Mail, MapPin, CheckCircle2, AlertCircle, FileText, Loader2 } from 'lucide-react';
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
      setStatus({ success: true, msg: res.message || 'Thank you! Your message was sent successfully. I will get back to you soon.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ success: false, msg: err.message || 'Unable to deliver message. Please try again or reach out directly via email.' });
    } finally {
      setLoading(false);
    }
  };

  const email = profile?.email || 'harsh@mirai.dev';
  const location = profile?.location || 'San Francisco & Remote';
  const statusText = profile?.status || 'Available for full-time engineering roles';

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-base-content/10">
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        
        {/* Left Column (5 cols): Intro & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <span className="text-xs font-semibold text-primary uppercase tracking-widest font-mono">
              07 // Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content mt-2">
              Let's build something together.
            </h2>
            <p className="text-secondary text-base mt-3 leading-relaxed">
              Whether you are recruiting for a systems engineering team, looking to collaborate on open source, or need technical advisory, my inbox is open.
            </p>
          </div>

          {/* Availability Badge */}
          <div className="p-4 rounded-xl bg-base-200 border border-base-content/6 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>CURRENT STATUS</span>
            </div>
            <p className="text-sm font-medium text-base-content">
              {statusText}
            </p>
            <p className="text-xs text-secondary">
              Expected response time: within 24 hours.
            </p>
          </div>

          {/* Direct Communication Channels */}
          <div className="space-y-3 pt-2">
            {email && (
              <a
                href={`mailto:${email}`}
                className="surface-card p-3.5 px-4 flex items-center justify-between group hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="text-xs text-secondary block">Email</span>
                    <span className="text-sm font-medium text-base-content font-mono group-hover:text-primary transition-colors">
                      {email}
                    </span>
                  </div>
                </div>
              </a>
            )}

            <div className="surface-card p-3.5 px-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-xs text-secondary block">Location</span>
                  <span className="text-sm font-medium text-base-content">
                    {location}
                  </span>
                </div>
              </div>
            </div>

            {profile?.resume_url && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                download="CV.pdf"
                className="surface-card p-3.5 px-4 flex items-center justify-between group hover:border-primary/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                    <FileText size={16} />
                  </div>
                  <div>
                    <span className="text-xs text-secondary block">Curriculum Vitae</span>
                    <span className="text-sm font-medium text-base-content group-hover:text-primary transition-colors">
                      Download Resume (PDF)
                    </span>
                  </div>
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Right Column (7 cols): Clean Contact Form */}
        <div className="lg:col-span-7">
          <div className="surface-card p-6 sm:p-8 space-y-6">
            
            <div>
              <h3 className="text-lg font-bold text-base-content">
                Send a Message
              </h3>
              <p className="text-xs text-secondary mt-1">
                Fill in the details below and your note will be routed directly to my personal inbox.
              </p>
            </div>

            {/* Status Notification Banner */}
            {status && (
              <div
                className={`p-4 rounded-lg text-sm flex items-start gap-3 border ${
                  status.success
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                }`}
              >
                {status.success ? (
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle size={18} className="flex-shrink-0 mt-0.5" />
                )}
                <span>{status.msg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-secondary block">
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Ada Lovelace"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-base-200 border border-base-content/10 text-base-content text-sm placeholder:text-secondary/40 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-secondary block">
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="ada@domain.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-base-200 border border-base-content/10 text-base-content text-sm placeholder:text-secondary/40 focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-medium text-secondary block">
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  placeholder="Software Engineering Role // Project Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-lg bg-base-200 border border-base-content/10 text-base-content text-sm placeholder:text-secondary/40 focus:border-primary focus:outline-none transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-medium text-secondary block">
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project, timeline, architecture needs, or role opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-lg bg-base-200 border border-base-content/10 text-base-content text-sm placeholder:text-secondary/40 focus:border-primary focus:outline-none transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-content font-medium text-sm hover:opacity-90 active:scale-95 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>Sending Transmission...</span>
                  </>
                ) : (
                  <>
                    <Send size={15} />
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
