import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ExplorationArea, ExplorationStatus } from '../data/portfolioData';

interface ExploringProps {
  note: string;
  areas: ExplorationArea[];
  onManage: () => void;
}

export const Exploring: React.FC<ExploringProps> = ({ note, areas, onManage }) => {
  const [filter, setFilter] = useState<'All' | ExplorationStatus>('All');

  const filters: ('All' | ExplorationStatus)[] = ['All', 'Learning', 'Exploring', 'Curious'];
  const visibleAreas = filter === 'All' ? areas : areas.filter((a) => a.status === filter);

  const statusTone = (status: ExplorationStatus) => {
    if (status === 'Learning') return 'text-[#0E1117]';
    if (status === 'Exploring') return 'text-[#2E6BFF]';
    return 'text-[#475569]';
  };

  return (
    <section
      id="exploring"
      className="relative bg-[#F7F8FA] text-[#0E1117] py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-light [mask-image:radial-gradient(ellipse_75%_65%_at_12%_18%,black,transparent)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#38BDF8]/12 blur-[110px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#0E1117]/12">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#64748B] mb-3">
              <span className="text-[#2E6BFF] font-medium">03</span>
              <span aria-hidden="true">—</span>
              <span>Curiosity Map</span>
            </div>
            <h2 className="font-display-condensed uppercase text-5xl sm:text-6xl font-bold tracking-tight leading-[0.9] text-[#0E1117]">
              What I&apos;m{' '}
              <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-tech-gradient pr-1">
                Exploring
              </span>
            </h2>
            <p className="mt-4 text-[15px] text-[#475569] max-w-xl leading-relaxed">
              {note}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer whitespace-nowrap border ${
                  filter === item
                    ? 'bg-tech-accent text-white border-[#2E6BFF] shadow-[0_8px_20px_-8px_rgba(46,107,255,0.55)]'
                    : 'text-[#475569] border-[#0E1117]/16 bg-white/70 hover:border-[#2E6BFF] hover:text-[#2E6BFF]'
                }`}
              >
                {item === 'All' ? 'All Areas' : item}
              </button>
            ))}
          </div>
        </div>

        {/* Clean architectural hairline grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-l border-[#0E1117]/10">
          {visibleAreas.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.2), ease: [0.16, 1, 0.3, 1] }}
              className="group p-7 sm:p-8 border-r border-b border-[#0E1117]/10 transition-all duration-250 hover:bg-[#EFF6FF]/70 flex flex-col justify-between min-h-[192px] relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-tech-accent scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />
              <div>
                <div className="flex items-center justify-between gap-3 text-xs mb-5">
                  <span className="font-mono-index text-[#64748B] group-hover:text-[#2E6BFF] transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`font-medium ${statusTone(area.status)}`}>
                    {area.status}
                  </span>
                </div>

                <h3 className="font-serif-editorial text-2xl font-medium text-[#0E1117] leading-snug group-hover:text-[#2E6BFF] transition-colors">
                  {area.title}
                </h3>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                {area.note}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#64748B]">
          <span>This map evolves as I discover new subjects and interests.</span>
          <button
            type="button"
            onClick={onManage}
            className="font-medium text-[#0E1117] underline underline-offset-4 hover:text-[#2E6BFF] transition-colors cursor-pointer"
          >
            Update exploration areas
          </button>
        </div>
      </div>
    </section>
  );
};
