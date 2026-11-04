import React from 'react';
import { GraduationCap, Award, Calendar, CheckCircle2, Clock, BookOpen, Sparkles } from 'lucide-react';
import { EducationItem, TrainingItem } from '../data/portfolioData';

interface EducationTrainingProps {
  education: EducationItem[];
  training: TrainingItem[];
}

export const EducationTraining: React.FC<EducationTrainingProps> = ({ education, training }) => {
  return (
    <section id="education" className="py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">06 & 07</span>
            <span aria-hidden="true">/</span>
            <span>Academic Background & Intensive Programs</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Education & Specialized Training
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            Formal secondary education in Computer Science alongside focused professional training in Artificial Intelligence and Digital Marketing.
          </p>
        </div>

        {/* 2-Column Split: Education vs Training */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Column 1: Formal Education */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div className="p-2.5 rounded-xl bg-[#176BFF]/10 text-[#176BFF]">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-[#F4F5FA]">
                  Academic Education
                </h3>
                <p className="text-xs text-[#9AA4B5]">Computer Science Curriculum in Nepal</p>
              </div>
            </div>

            <div className="space-y-5">
              {education.map((item) => (
                <div
                  key={item.institution}
                  className="glass-panel p-6 rounded-2xl border border-white/10 glass-card-hover space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold font-display text-[#F4F5FA]">
                        {item.degree}
                      </h4>
                      <p className="text-sm text-[#176BFF] font-medium mt-0.5">
                        {item.institution}
                      </p>
                      <p className="text-xs text-[#9AA4B5] mt-0.5">
                        {item.location}
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-1 shrink-0">
                      <span
                        className={`text-xs font-mono px-2.5 py-1 rounded-md border ${
                          item.status === 'Completed'
                            ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
                            : 'text-[#176BFF] bg-[#176BFF]/10 border-[#176BFF]/20'
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-xs font-mono text-[#9AA4B5]">
                        {item.period}
                      </span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 space-y-2">
                    <span className="text-[11px] font-mono text-[#9AA4B5] uppercase tracking-wider block">
                      Curricular Highlights:
                    </span>
                    <ul className="space-y-1.5">
                      {item.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-[#9AA4B5] flex items-start gap-2">
                          <span className="text-[#176BFF] mt-1 shrink-0">▪</span>
                          <span className="leading-relaxed">{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Specialized Training Programs */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div className="p-2.5 rounded-xl bg-[#873DFF]/10 text-[#873DFF]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold font-display text-[#F4F5FA]">
                  Specialized Training
                </h3>
                <p className="text-xs text-[#9AA4B5]">20-Day Focused Skill Intensives</p>
              </div>
            </div>

            <div className="space-y-5">
              {training.map((t) => (
                <div
                  key={t.title}
                  className="glass-panel p-6 rounded-2xl border border-white/10 glass-card-hover space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h4 className="text-lg font-bold font-display text-[#F4F5FA]">
                        {t.title}
                      </h4>
                      <p className="text-xs font-mono text-[#9AA4B5] mt-1 flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#176BFF]" />
                        <span>{t.duration}</span>
                      </p>
                    </div>

                    <div className="shrink-0">
                      {t.status === 'Completed' ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Completed</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1 rounded-md text-[#873DFF] bg-[#873DFF]/10 border border-[#873DFF]/25">
                          <Clock className="w-3 h-3 animate-spin duration-1000" />
                          <span>Currently Pursuing</span>
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="text-xs text-[#9AA4B5] leading-relaxed">
                    {t.description}
                  </p>

                  <div className="pt-3 border-t border-white/5 space-y-2">
                    <span className="text-[11px] font-mono text-[#9AA4B5] uppercase tracking-wider block">
                      Program Focus Areas:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {t.focus.map((f) => (
                        <span
                          key={f}
                          className="px-2 py-0.5 rounded-md bg-[#090B12]/80 border border-white/10 text-xs text-[#F4F5FA]/90"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
