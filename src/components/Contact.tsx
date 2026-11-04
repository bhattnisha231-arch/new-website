import React, { useState } from 'react';
import { Mail, Copy, Check, Send, MapPin, Github, Linkedin, Instagram, ArrowUpRight, MessageSquare } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface ContactProps {
  personal: PortfolioData['personal'];
}

export const Contact: React.FC<ContactProps> = ({ personal }) => {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    senderEmail: '',
    subject: '',
    message: ''
  });
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.message.trim()) return;

    const emailSubject = encodeURIComponent(
      formState.subject.trim() || `Inquiry from ${formState.name || 'Portfolio Visitor'}`
    );
    const emailBody = encodeURIComponent(
      `Hello Nisha,\n\nName: ${formState.name}\nEmail: ${formState.senderEmail}\n\nMessage:\n${formState.message}\n`
    );

    // Launch mailto client
    window.location.href = `mailto:${personal.email}?subject=${emailSubject}&body=${emailBody}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 6000);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-white/[0.06] bg-[#090B12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">10</span>
            <span aria-hidden="true">/</span>
            <span>Initiate Dialogue</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            Whether you have an internship opportunity, design inquiry, AI collaboration, or simply want to say hello, feel free to reach out.
          </p>
        </div>

        {/* 2-Column Split: Direct Contacts & Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Info & Social Hub (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-panel p-8 rounded-2xl border border-white/10 space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-wider text-[#176BFF] block mb-2">
                  DIRECT EMAIL INBOX
                </span>
                <div className="p-4 rounded-xl bg-[#090B12] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="truncate">
                    <span className="text-xs text-[#9AA4B5] block mb-0.5">Primary Email</span>
                    <a
                      href={`mailto:${personal.email}`}
                      className="text-sm sm:text-base font-semibold text-white hover:text-[#176BFF] transition-colors truncate block"
                    >
                      {personal.email}
                    </a>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#101522] border border-white/10 text-xs font-mono text-[#F4F5FA] hover:bg-[#161D2E] transition-colors cursor-pointer shrink-0"
                    title="Copy email to clipboard"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#9AA4B5]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#9AA4B5] block">
                  GEOGRAPHIC RESIDENCY
                </span>
                <div className="flex items-center gap-2 text-sm text-white">
                  <MapPin className="w-4 h-4 text-[#873DFF]" />
                  <span>{personal.location} · Available for Remote Worldwide & Local Engagements</span>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/10 space-y-3">
                <span className="text-xs font-mono uppercase tracking-wider text-[#9AA4B5] block">
                  NETWORK PROFILES
                </span>
                <div className="grid grid-cols-1 gap-2.5">
                  <a
                    href={personal.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#090B12] border border-white/5 hover:border-[#176BFF]/40 text-sm text-[#F4F5FA] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="w-4 h-4 text-[#176BFF]" />
                      <span>LinkedIn Profile</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9AA4B5] group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href={personal.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#090B12] border border-white/5 hover:border-[#176BFF]/40 text-sm text-[#F4F5FA] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="w-4 h-4 text-white" />
                      <span>GitHub Workspace</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9AA4B5] group-hover:text-white transition-colors" />
                  </a>

                  <a
                    href={personal.socials.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-[#090B12] border border-white/5 hover:border-[#873DFF]/40 text-sm text-[#F4F5FA] transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <Instagram className="w-4 h-4 text-[#873DFF]" />
                      <span>Instagram Creative Showcase</span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#9AA4B5] group-hover:text-white transition-colors" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Direct Message Composer (7 cols) */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#873DFF] mb-2">
              <MessageSquare className="w-4 h-4" />
              <span>TRANSMIT A MESSAGE</span>
            </div>
            <h3 className="text-xl font-bold font-display text-white mb-6">
              Compose an Inquiry
            </h3>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-mono text-[#9AA4B5]">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090B12] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#176BFF] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="senderEmail" className="text-xs font-mono text-[#9AA4B5]">
                    Your Email Address *
                  </label>
                  <input
                    id="senderEmail"
                    type="email"
                    required
                    placeholder="you@domain.com"
                    value={formState.senderEmail}
                    onChange={(e) => setFormState({ ...formState, senderEmail: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#090B12] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#176BFF] transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="subject" className="text-xs font-mono text-[#9AA4B5]">
                  Subject Line
                </label>
                <input
                  id="subject"
                  type="text"
                  placeholder="e.g. Graphic Design Project / Internship Opportunity"
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#090B12] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#176BFF] transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-mono text-[#9AA4B5]">
                  Message Body *
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Share details regarding your idea, role requirements, or project vision..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-[#090B12] border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#176BFF] transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[11px] font-mono text-[#9AA4B5]">
                  Opens your default email client with your message pre-formatted.
                </span>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#176BFF] text-white text-xs font-semibold hover:bg-[#176BFF]/90 transition-all cursor-pointer shadow-lg shadow-[#176BFF]/25 active:scale-95 shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send via Email Client</span>
                </button>
              </div>

              {sentNotice && (
                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-400 font-mono flex items-center gap-2 animate-in fade-in duration-200">
                  <Check className="w-4 h-4" />
                  <span>Email client dispatched. Thank you for reaching out!</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
