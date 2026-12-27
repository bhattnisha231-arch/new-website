import React from 'react';
import { motion } from 'motion/react';
import { SkillGroup } from '../data/portfolioData';

interface SkillsToolsProps {
  groups: SkillGroup[];
}

const getInitials = (name: string): string => {
  const clean = name.replace(/&/g, '').trim();
  const words = clean.split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

const discTone = (label: string) => {
  switch (label) {
    case 'Familiar with':
      return 'bg-[#0E1117] text-white';
    case 'Exploring':
      return 'bg-tech-accent text-white shadow-[0_6px_18px_-6px_rgba(46,107,255,0.6)]';
    case 'Learning':
      return 'bg-white text-[#2E6BFF] border border-[#2E6BFF]/35';
    case 'Explored':
    default:
      return 'bg-[#C8D0DC]/65 text-[#0E1117] border border-[#0E1117]/15';
  }
};

export const SkillsTools: React.FC<SkillsToolsProps> = ({ groups }) => {
  return (
    <section
      id="tools"
      className="relative bg-[#EAEFF5] text-[#0E1117] py-24 sm:py-28 border-t border-[#2E6BFF]/14 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-light [mask-image:radial-gradient(ellipse_65%_75%_at_90%_85%,black,transparent)] opacity-80 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 left-12 w-80 h-80 rounded-full bg-[#2E6BFF]/10 blur-[110px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Intro */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="flex items-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#475569]">
              <span className="text-[#2E6BFF] font-medium">04</span>
              <span aria-hidden="true">—</span>
              <span>Toolkit &amp; Foundations</span>
            </div>
            <h2 className="font-display-condensed uppercase text-5xl font-bold tracking-tight leading-[0.9] text-[#0E1117]">
              Skills &amp;{' '}
              <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-tech-gradient pr-1">
                Tools
              </span>
            </h2>
            <p className="text-[15px] leading-relaxed text-[#475569]">
              Honest labels showing what I&apos;m familiar with, actively learning, or exploring — without inflated percentages or titles.
            </p>

            <div className="pt-4 border-t border-[#2E6BFF]/20 space-y-2.5 text-xs text-[#334155]">
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-[#0E1117] shrink-0" />
                <span>Familiar with — used regularly in experiments</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-tech-accent shrink-0" />
                <span>Exploring — trying out workflows &amp; ideas</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-white border border-[#2E6BFF]/50 shrink-0" />
                <span>Learning — building fundamentals step by step</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-3.5 h-3.5 rounded-full bg-[#C8D0DC] border border-[#0E1117]/20 shrink-0" />
                <span>Explored — introduced during projects &amp; training</span>
              </div>
            </div>
          </div>

          {/* Right Grouped Discs */}
          <div className="lg:col-span-8 space-y-12">
            {groups.map((group, gIdx) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: Math.min(gIdx * 0.05, 0.2), ease: [0.16, 1, 0.3, 1] }}
                className="pb-10 border-b border-[#2E6BFF]/14 last:border-b-0 last:pb-0"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-medium text-[#0E1117]">
                    {group.title}
                  </h3>
                  <p className="text-xs text-[#475569]">{group.subtitle}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="group flex items-center gap-3.5 py-2.5 px-2 -mx-2 rounded-sm transition-colors hover:bg-white/65"
                    >
                      <div
                        aria-hidden="true"
                        className={`w-11 h-11 rounded-full flex items-center justify-center font-mono-index text-[11px] font-medium shrink-0 transition-transform duration-200 group-hover:scale-105 ${discTone(
                          item.label
                        )}`}
                      >
                        {getInitials(item.name)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#0E1117] leading-snug group-hover:text-[#2E6BFF] transition-colors">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#64748B] mt-0.5">{item.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
