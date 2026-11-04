import React from 'react';
import { Compass, Milestone, Sparkles, BookOpen, Award, ArrowRight } from 'lucide-react';
import { TimelineMilestone } from '../data/portfolioData';

interface JourneyProps {
  timeline: TimelineMilestone[];
}

export const Journey: React.FC<JourneyProps> = ({ timeline }) => {
  const getMilestoneIcon = (type: TimelineMilestone['type']) => {
    switch (type) {
      case 'education':
        return <BookOpen className="w-4 h-4 text-[#176BFF]" />;
      case 'training':
        return <Award className="w-4 h-4 text-[#873DFF]" />;
      case 'ambition':
        return <Sparkles className="w-4 h-4 text-emerald-400" />;
      default:
        return <Milestone className="w-4 h-4 text-white" />;
    }
  };

  return (
    <section id="journey" className="py-24 relative border-t border-white/[0.06] bg-[#090B12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">08</span>
            <span aria-hidden="true">/</span>
            <span>Chronology & Growth Pathway</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Learning Journey & Future Ambitions
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            A grounded chronological progression documenting key academic milestones, specialized trainings, and future aspirations in creative technology.
          </p>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-10 space-y-12">
          {timeline.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline Node Point */}
              <div className="absolute -left-[31px] sm:-left-[47px] top-1.5 w-7 h-7 rounded-full bg-[#101522] border border-white/20 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110 group-hover:border-[#176BFF]">
                {getMilestoneIcon(item.type)}
              </div>

              {/* Milestone Card */}
              <div className="glass-panel p-6 sm:p-7 rounded-2xl border border-white/10 glass-card-hover space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono">
                    <span className="text-[#176BFF] font-semibold tracking-wider">
                      {item.yearOrPhase}
                    </span>
                    <span aria-hidden="true" className="text-white/20">·</span>
                    <span className="text-[#9AA4B5] uppercase">
                      {item.type}
                    </span>
                  </div>

                  {item.type === 'ambition' && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      Target Goal
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold font-display text-[#F4F5FA] group-hover:text-[#176BFF] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-[#873DFF] mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <p className="text-sm text-[#9AA4B5] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Ambition Callout */}
        <div className="mt-16 p-8 rounded-2xl glass-panel border border-[#176BFF]/30 bg-gradient-to-r from-[#101522] via-[#101522] to-[#176BFF]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="text-lg font-bold font-display text-[#F4F5FA]">
              Looking to Collaborate or Offer an Internship?
            </h4>
            <p className="text-sm text-[#9AA4B5]">
              I am actively preparing for beginner roles where I can contribute creative energy and grow alongside experienced mentors.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#176BFF] text-white text-xs font-semibold hover:bg-[#176BFF]/90 transition-all shrink-0 cursor-pointer shadow-lg shadow-[#176BFF]/25"
          >
            <span>Get in Touch</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
