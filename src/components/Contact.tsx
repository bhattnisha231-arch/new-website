import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Copy, Check, Github, Linkedin, Mail, Send, Youtube } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';
import { RotatingEmblem } from './LabVisuals';

interface ContactProps {
  personal: PortfolioData['personal'];
}

export const Contact: React.FC<ContactProps> = ({ personal }) => {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [dispatched, setDispatched] = useState(false);

  const handleCopyEmail = () => {
    if (!personal.email) return;
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!personal.email || !message.trim()) return;
    const encSubject = encodeURIComponent(
      subject.trim() || `Hello from ${senderName.trim() || 'your portfolio'}`
    );
    const encBody = encodeURIComponent(
      `Hi Nisha,\n\n${message.trim()}\n\n— ${senderName.trim() || 'Portfolio visitor'}`
    );
    window.location.href = `mailto:${personal.email}?subject=${encSubject}&body=${encBody}`;
    setDispatched(true);
    setTimeout(() => setDispatched(false), 5000);
  };

  return (
    <section
      id="connect"
      className="relative bg-[#0A0D13] text-[#F7F8FA] py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-dark [mask-image:radial-gradient(ellipse_80%_70%_at_75%_50%,black,transparent)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-1/4 w-[560px] h-[320px] bg-[#2E6BFF]/22 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-12 right-12 w-80 h-80 bg-[#38BDF8]/12 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Statement + Verified Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-5">
              <div className="flex items-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#94A3B8]">
                <span className="text-[#38BDF8]">06</span>
                <span aria-hidden="true">—</span>
                <span>Connect</span>
              </div>

              <h2 className="font-display-condensed uppercase text-5xl sm:text-7xl font-bold tracking-tight leading-[0.88] text-chrome-gradient">
                Let&apos;s Connect
                <br />
                <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-tech-gradient-dark pr-1">
                  &amp; Exchange Ideas
                </span>
              </h2>

              <p className="text-base leading-relaxed text-[#94A3B8] max-w-lg">
                {personal.connectIntro}
              </p>
            </div>

            {/* Direct links */}
            <div className="space-y-3 max-w-lg">
              {personal.email && (
                <div className="flex items-center justify-between gap-3 p-5 glass-studio-card hover:border-[#38BDF8]/65 transition-colors">
                  <a
                    href={`mailto:${personal.email}`}
                    className="flex items-center gap-4 min-w-0 group"
                  >
                    <div className="w-10 h-10 rounded-full border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0 group-hover:bg-tech-accent group-hover:border-transparent group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif-editorial text-xl font-medium text-white leading-none">
                        Email
                      </p>
                      <p className="mt-1 text-xs text-[#C8D0DC] truncate">
                        {personal.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E2E8F0] border border-white/18 hover:border-[#38BDF8] hover:text-white transition-colors cursor-pointer shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={personal.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-5 glass-studio-card hover:border-[#38BDF8]/65 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Linkedin className="w-4 h-4 text-[#38BDF8] shrink-0" />
                    <span className="font-serif-editorial text-xl text-white">
                      LinkedIn
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-5 glass-studio-card hover:border-[#38BDF8]/65 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <Github className="w-4 h-4 text-[#C8D0DC] group-hover:text-[#38BDF8] transition-colors shrink-0" />
                    <span className="font-serif-editorial text-xl text-white">
                      GitHub
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>

              {personal.youtubeUrl && (
                <a
                  href={personal.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 p-5 glass-studio-card hover:border-[#38BDF8]/65 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-full border border-[#38BDF8]/30 flex items-center justify-center text-[#38BDF8] shrink-0 group-hover:bg-tech-accent group-hover:border-transparent group-hover:text-white transition-colors">
                      <Youtube className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-serif-editorial text-xl font-medium text-white leading-none">
                        YouTube
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8] truncate">
                        {personal.youtubeHandle || '@yapwithnomi'} · Separate creative channel for AI songs &amp; videos
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#94A3B8] group-hover:text-[#38BDF8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0" />
                </a>
              )}
            </div>

            <div className="hidden sm:flex items-center gap-5 pt-2">
              <RotatingEmblem
                text="CURIOSITY · LEARNING · EXPLORATION · NEPAL · "
                variant="dark"
                size={88}
              />
              <p className="text-xs text-[#94A3B8] max-w-xs leading-relaxed">
                Based in {personal.country}. Happy to connect around technology, creative experiments, and learning.
              </p>
            </div>
          </motion.div>

          {/* Right Frosted-Glass Message Composer */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="tech-card-frame lg:col-span-6 glass-studio-card border border-[#38BDF8]/22 p-7 sm:p-9 shadow-[0_28px_60px_-24px_rgba(0,0,0,0.65)]"
          >
            <p className="font-mono-index text-[11px] uppercase tracking-[0.14em] text-[#38BDF8] mb-2">
              Send a Note
            </p>
            <h3 className="font-serif-editorial text-3xl font-medium text-white mb-6">
              Write directly to {personal.name.split(' ')[0]}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block space-y-1.5">
                  <span className="text-xs text-[#94A3B8]">Your Name</span>
                  <input
                    type="text"
                    required
                    placeholder="Your name"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0D13] border border-white/14 text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs text-[#94A3B8]">Subject</span>
                  <input
                    type="text"
                    placeholder="Idea, feedback, or hello"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0A0D13] border border-white/14 text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8] transition-colors"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs text-[#94A3B8]">Message</span>
                <textarea
                  rows={5}
                  required
                  placeholder="Share a thought, question, or idea..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-3 text-sm bg-[#0A0D13] border border-white/14 text-white placeholder:text-[#64748B] focus:outline-none focus:border-[#38BDF8] transition-colors resize-none"
                />
              </label>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-xs text-[#94A3B8]">
                  Opens your email app addressed to {personal.email}
                </span>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-medium text-white bg-tech-accent hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shadow-[0_10px_24px_-8px_rgba(46,107,255,0.65)]"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Open Email Draft</span>
                </button>
              </div>

              {dispatched && (
                <p className="text-xs text-[#93C5FD] pt-1">
                  Email draft ready in your mail app. Thank you for reaching out.
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
