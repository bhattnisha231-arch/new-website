import React from 'react';
import { motion } from 'motion/react';
import { PortfolioData } from '../data/portfolioData';

interface AboutProps {
  personal: PortfolioData['personal'];
}

export const About: React.FC<AboutProps> = ({ personal }) => {
  return (
    <section
      id="about"
      className="relative bg-[#F7F8FA] text-[#0E1117] py-24 sm:py-32 overflow-hidden"
    >
      {/* Crisp subtle architectural blueprint grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-light [mask-image:radial-gradient(ellipse_75%_65%_at_15%_20%,black,transparent)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-[440px] h-[340px] bg-[#2E6BFF]/[0.06] blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Heading, Pull Quote, Sleek Silver/Cobalt Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#64748B] mb-3">
                <span className="text-[#2E6BFF] font-medium">01</span>
                <span aria-hidden="true">—</span>
                <span>About Me</span>
              </div>
              <h2 className="font-display-condensed uppercase text-5xl sm:text-6xl font-bold tracking-tight leading-[0.9] text-[#0E1117]">
                A Living
                <br />
                <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-[1.04em] text-tech-gradient">
                  Learning Journal
                </span>
              </h2>
            </div>

            <blockquote className="pt-6 border-t-2 border-[#2E6BFF]/45">
              <p className="font-serif-editorial italic text-2xl sm:text-[1.72rem] leading-[1.35] text-[#0E1117] [text-wrap:balance]">
                &ldquo;{personal.aboutHighlight}&rdquo;
              </p>
              <footer className="mt-4 font-serif-editorial italic text-xl text-[#2E6BFF]">
                — {personal.name}
              </footer>
            </blockquote>

            {/* High-contrast midnight-chrome architectural note card */}
            <div className="relative p-7 bg-[#0E1422] text-[#F7F8FA] overflow-hidden shadow-[0_24px_50px_-20px_rgba(46,107,255,0.22)] tech-card-frame">
              <div className="absolute inset-0 bg-studio-grid-dark opacity-80" />
              <div
                aria-hidden="true"
                className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full border border-[#38BDF8]/45 bg-[#2E6BFF]/16"
              />
              <div
                aria-hidden="true"
                className="absolute right-8 top-6 w-14 h-14 border border-[#38BDF8]/35 rotate-12 glass-studio-dark"
              />
              <div className="relative z-10 flex flex-col justify-between h-36">
                <div className="flex items-center justify-between text-[11px] font-mono-index text-[#94A3B8]">
                  <span>Phase</span>
                  <span className="text-[#38BDF8]">Open Exploration</span>
                </div>
                <div>
                  <p className="font-serif-editorial italic text-2xl text-white">
                    Curiosity first.
                  </p>
                  <p className="text-xs font-mono-index text-[#94A3B8] mt-1">
                    {personal.country} · Grade 11 Computer Science
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Narrative + Beyond the Screen + Current Focus */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 lg:pt-8 space-y-5"
          >
            <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-[#0E1117]">
              {personal.aboutGreeting}
            </h3>

            <div className="space-y-4 text-[16px] leading-[1.74] text-[#334155] max-w-[62ch]">
              {personal.aboutParagraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-10 mt-10 border-t border-[#0E1117]/12 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="space-y-3">
                <h4 className="font-mono-index text-[11px] uppercase tracking-[0.14em] text-[#2E6BFF] font-medium">
                  Beyond the Screen
                </h4>
                <div className="space-y-3 text-sm leading-relaxed text-[#475569]">
                  {personal.beyondTheScreen.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-mono-index text-[11px] uppercase tracking-[0.14em] text-[#0E1117] font-medium">
                  Current Focus
                </h4>
                <p className="text-sm leading-relaxed text-[#475569]">
                  {personal.currentFocusIntro}
                </p>
                <ul className="space-y-2 pt-1 text-sm text-[#0E1117]">
                  {personal.currentFocusPoints.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono-index text-[11px] text-[#2E6BFF] mt-1 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs italic text-[#64748B] pt-1">
                  {personal.currentFocusClosing}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
