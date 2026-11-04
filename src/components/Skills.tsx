import React from 'react';
import { Cpu, Palette, Music, Megaphone, Terminal, CheckCircle2 } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface SkillsProps {
  skills: PortfolioData['skills'];
}

export const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const getCategoryIcon = (category: string) => {
    if (category.includes('AI Tools')) return <Cpu className="w-5 h-5 text-[#176BFF]" />;
    if (category.includes('Design')) return <Palette className="w-5 h-5 text-[#873DFF]" />;
    if (category.includes('Generative Audio')) return <Music className="w-5 h-5 text-[#176BFF]" />;
    return <Megaphone className="w-5 h-5 text-[#873DFF]" />;
  };

  return (
    <section id="skills" className="py-24 relative border-t border-white/[0.06] bg-[#090B12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">03</span>
            <span aria-hidden="true">/</span>
            <span>Technical & Creative Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Skill Matrix & Competencies
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            A comprehensive overview of creative design, generative AI workflows, and digital media skills grounded in practical projects.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skills.map((group, index) => (
            <div
              key={group.category}
              className="glass-panel p-8 rounded-2xl border border-white/10 glass-card-hover flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-[#101522] border border-white/10">
                      {getCategoryIcon(group.category)}
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#9AA4B5] uppercase tracking-wider">
                        Discipline 0{index + 1}
                      </span>
                      <h3 className="text-lg font-bold font-display text-[#F4F5FA]">
                        {group.category}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  {group.items.map((item) => (
                    <div
                      key={item.name}
                      className="p-4 rounded-xl bg-[#090B12]/70 border border-white/5 transition-colors hover:border-white/15"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold text-[#F4F5FA] flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#176BFF]" />
                            {item.name}
                          </h4>
                          {item.note && (
                            <p className="text-xs text-[#9AA4B5] pl-3.5 leading-relaxed">
                              {item.note}
                            </p>
                          )}
                        </div>
                        {item.name.includes('(Currently Learning)') && (
                          <span className="text-[10px] font-mono uppercase tracking-wider text-[#176BFF] bg-[#176BFF]/10 px-2 py-0.5 rounded border border-[#176BFF]/20 whitespace-nowrap">
                            In Training
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#9AA4B5]">
                <span>Applied to real concepts</span>
                <span className="text-[#F4F5FA]">100% Genuine Practice</span>
              </div>
            </div>
          ))}
        </div>

        {/* Learning Roadmap Strip */}
        <div className="mt-8 p-6 rounded-2xl glass-panel-subtle border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#176BFF]/10 text-[#176BFF]">
              <Terminal className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-[#F4F5FA]">Continuous Skill Expansion</h4>
              <p className="text-xs text-[#9AA4B5]">Currently advancing foundational web development (HTML, CSS, JS) and multimodal AI model integrations.</p>
            </div>
          </div>
          <span className="text-xs font-mono text-[#9AA4B5] whitespace-nowrap">
            Self-Directed · Ongoing
          </span>
        </div>
      </div>
    </section>
  );
};
