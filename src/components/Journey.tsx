import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Compass, Layers } from 'lucide-react';
import { EducationEntry, TrainingEntry } from '../data/portfolioData';

interface JourneyProps {
  education: EducationEntry[];
  training: TrainingEntry[];
}

export const Journey: React.FC<JourneyProps> = ({ education, training }) => {
  return (
    <section
      id="journey"
      className="relative bg-white text-[#0E1117] py-24 sm:py-32"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#64748B] mb-3">
            <span className="text-[#2E6BFF] font-medium">05</span>
            <span aria-hidden="true">—</span>
            <span>Education &amp; Learning</span>
          </div>
          <h2 className="font-display-condensed uppercase text-5xl sm:text-6xl font-bold tracking-tight leading-[0.9] text-[#0E1117]">
            Learning{' '}
            <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-tech-gradient pr-1">
              Journey
            </span>
          </h2>
          <p className="mt-4 text-[15px] text-[#475569] leading-relaxed">
            Grounded milestones from my studies and hands-on exploration — honestly documented as the story unfolds.
          </p>
        </div>

        {/* Horizontal 3-Step Editorial Timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[26px] left-[10%] right-[10%] h-[1.5px] bg-gradient-to-r from-[#0E1117]/15 via-[#2E6BFF]/55 to-[#38BDF8]/80"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-8">
            {education[1] && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="w-[52px] h-[52px] rounded-full bg-white border border-[#2E6BFF]/35 flex items-center justify-center text-[#2E6BFF] mb-6 relative z-10 shadow-sm">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="font-mono-index text-xs text-[#64748B] mb-1">
                  01 · {education[1].status}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-medium text-[#0E1117] leading-snug">
                  {education[1].title}
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{education[1].detail}</p>
                <p className="mt-1 text-sm font-semibold text-[#2E6BFF] tabular-nums">
                  {education[1].meta}
                </p>
              </motion.div>
            )}

            {education[0] && (
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="w-[52px] h-[52px] rounded-full bg-[#0E1117] text-[#38BDF8] border border-[#38BDF8]/30 flex items-center justify-center mb-6 relative z-10 shadow-md">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="font-mono-index text-xs text-[#64748B] mb-1">
                  02 · {education[0].status}
                </span>
                <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-medium text-[#0E1117] leading-snug">
                  {education[0].title}
                </h3>
                <p className="mt-2 text-sm text-[#475569]">{education[0].detail}</p>
                <p className="mt-1 text-sm text-[#64748B]">{education[0].meta}</p>
              </motion.div>
            )}

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-start lg:items-center lg:text-center"
            >
              <div className="w-[52px] h-[52px] rounded-full bg-tech-accent text-white flex items-center justify-center mb-6 relative z-10 shadow-[0_10px_26px_-6px_rgba(46,107,255,0.6)]">
                <Compass className="w-5 h-5" />
              </div>
              <span className="font-mono-index text-xs text-[#64748B] mb-1">
                03 · Ongoing
              </span>
              <h3 className="font-serif-editorial text-2xl sm:text-[1.65rem] font-medium text-[#0E1117] leading-snug">
                Discovering What Fits Next
              </h3>
              <p className="mt-2 text-sm text-[#475569] max-w-xs">
                Exploring different technology fields before deciding on a specific path for further study.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Midnight Glass Spotlight Card for 20-Day AI Training Program */}
        <div className="mt-20 space-y-8">
          {training.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="tech-card-frame relative overflow-hidden bg-[#0E1117] text-[#F7F8FA] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#38BDF8]/25 shadow-[0_30px_60px_-24px_rgba(14,17,23,0.45)]"
            >
              <div className="absolute inset-0 bg-studio-grid-dark opacity-85 pointer-events-none" />
              <div
                aria-hidden="true"
                className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#2E6BFF]/28 blur-[100px] pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -left-16 -bottom-20 w-64 h-64 rounded-full bg-[#38BDF8]/18 blur-[90px] pointer-events-none"
              />

              <div className="relative z-10 lg:col-span-7 space-y-3">
                <span className="font-mono-index text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                  Learning &amp; Training
                </span>
                <h3 className="font-serif-editorial text-3xl sm:text-4xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#C8D0DC]">
                  {item.description}
                </p>
                <p className="text-sm leading-relaxed text-[#94A3B8]">
                  {item.takeaway}
                </p>
              </div>

              <div className="relative z-10 lg:col-span-5 lg:border-l lg:border-[#38BDF8]/22 lg:pl-8 space-y-3">
                <p className="font-mono-index text-[11px] uppercase tracking-[0.14em] text-[#94A3B8]">
                  Platforms Explored
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm font-medium text-white">
                  {item.platformsExplored.map((platform, idx) => (
                    <div key={platform} className="flex items-center gap-2.5">
                      <span className="font-mono-index text-[11px] text-[#38BDF8]">
                        0{idx + 1}
                      </span>
                      <span>{platform}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
