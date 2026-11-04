import React, { useState } from 'react';
import { Download, Printer, Copy, Check, FileText, ExternalLink, Maximize2 } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface CvSectionProps {
  data: PortfolioData;
  onOpenModal: () => void;
}

export const CvSection: React.FC<CvSectionProps> = ({ data, onOpenModal }) => {
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyTextCv = () => {
    const textCv = `
NISHA BHATT
Location: ${data.personal.location}
Email: ${data.personal.email}
Profile: ${data.personal.professionalIdentity}

CAREER OBJECTIVE
${data.personal.careerObjective}

PROFESSIONAL SUMMARY
${data.personal.aboutText}

EDUCATION
1. ${data.education[0].degree}
   ${data.education[0].institution}, ${data.education[0].location}
   Status: ${data.education[0].status} (${data.education[0].period})

2. ${data.education[1].degree}
   ${data.education[1].institution}, ${data.education[1].location}
   Status: ${data.education[1].status} (${data.education[1].period})

COURSES AND TRAINING
- ${data.training[0].title}: ${data.training[0].duration} (${data.training[0].status})
- ${data.training[1].title}: ${data.training[1].duration} (${data.training[1].status})

TECHNICAL & CREATIVE SKILLS
${data.skills.map(s => `• ${s.category}:\n  ${s.items.map(i => i.name).join(', ')}`).join('\n')}

TOOLS AND TECHNOLOGIES
${data.tools.map(t => `• ${t.name} (${t.category})`).join('\n')}

LANGUAGES
${data.personal.languages.join(', ')}

SOFT SKILLS
${data.personal.softSkills.join(', ')}

REFERENCES
Available upon request.
    `.trim();

    navigator.clipboard.writeText(textCv);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="cv" className="py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
              <span className="text-[#176BFF]">09</span>
              <span aria-hidden="true">/</span>
              <span>Curriculum Vitae</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
              Professional Resume
            </h2>
            <p className="mt-2 text-base text-[#9AA4B5] max-w-xl">
              Complete, verified educational background, practical skill sets, and specialized training programs available for print, download, or copy.
            </p>
          </div>

          {/* Action Buttons for CV */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={handleCopyTextCv}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#101522] border border-white/10 text-xs font-mono text-[#F4F5FA] hover:bg-[#161D2E] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied Plain Text!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#9AA4B5]" />
                  <span>Copy Text CV</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#101522] border border-white/10 text-xs font-mono text-[#F4F5FA] hover:bg-[#161D2E] transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-[#9AA4B5]" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={onOpenModal}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#176BFF] text-white text-xs font-semibold hover:bg-[#176BFF]/90 transition-all cursor-pointer shadow-lg shadow-[#176BFF]/25"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>Full Screen View</span>
            </button>
          </div>
        </div>

        {/* Professional Document Container (Clean Swiss Editorial Layout) */}
        <div className="max-w-4xl mx-auto glass-panel rounded-2xl border border-white/10 p-8 sm:p-12 shadow-2xl bg-[#101522]/90">
          {/* Resume Header */}
          <div className="border-b border-white/10 pb-8 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h3 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                {data.personal.name}
              </h3>
              <span className="text-xs font-mono text-[#176BFF]">
                {data.personal.location}
              </span>
            </div>

            <p className="text-base text-[#873DFF] font-medium font-display">
              {data.personal.professionalIdentity}
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#9AA4B5] pt-1">
              <span>Email: <a href={`mailto:${data.personal.email}`} className="text-[#F4F5FA] underline hover:text-[#176BFF]">{data.personal.email}</a></span>
              <span aria-hidden="true">·</span>
              <span>Portfolio: Live Online</span>
              <span aria-hidden="true">·</span>
              <span>Status: Grade 11 CS Student</span>
            </div>
          </div>

          {/* Section: Career Objective */}
          <div className="py-6 border-b border-white/10 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
              Career Objective
            </h4>
            <p className="text-sm text-[#F4F5FA]/90 leading-relaxed">
              {data.personal.careerObjective}
            </p>
          </div>

          {/* Section: Professional Summary */}
          <div className="py-6 border-b border-white/10 space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
              Professional Summary
            </h4>
            <p className="text-sm text-[#9AA4B5] leading-relaxed">
              {data.personal.aboutText}
            </p>
          </div>

          {/* Section: Education */}
          <div className="py-6 border-b border-white/10 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
              Education
            </h4>
            <div className="space-y-4">
              {data.education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h5 className="text-sm font-semibold text-white">
                      {edu.degree}
                    </h5>
                    <p className="text-xs text-[#9AA4B5]">
                      {edu.institution}, {edu.location}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-[#F4F5FA] bg-white/5 px-2 py-0.5 rounded border border-white/10 self-start sm:self-auto">
                    {edu.status} ({edu.period})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Courses & Training */}
          <div className="py-6 border-b border-white/10 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
              Courses & Specialized Training
            </h4>
            <div className="space-y-3">
              {data.training.map((t, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h5 className="text-sm font-semibold text-white">
                      {t.title}
                    </h5>
                    <p className="text-xs text-[#9AA4B5]">
                      {t.duration} · Focus: {t.focus.join(', ')}
                    </p>
                  </div>
                  <span className={`text-xs font-mono px-2 py-0.5 rounded border self-start sm:self-auto ${
                    t.status === 'Completed' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-[#873DFF] bg-[#873DFF]/10 border-[#873DFF]/20'
                  }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Skills & Tools */}
          <div className="py-6 border-b border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
                Technical & Creative Skills
              </h4>
              <ul className="space-y-1.5 text-xs text-[#9AA4B5]">
                {data.skills.flatMap(s => s.items).map((skill, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-[#176BFF]">▪</span>
                    <span className="text-[#F4F5FA]">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF]">
                Tools & Technologies
              </h4>
              <ul className="space-y-1.5 text-xs text-[#9AA4B5]">
                {data.tools.map((t) => (
                  <li key={t.name} className="flex items-start gap-1.5">
                    <span className="text-[#873DFF]">▪</span>
                    <span className="text-[#F4F5FA] font-medium">{t.name}</span>
                    <span className="text-[#9AA4B5]">({t.category})</span>
                  </li>
                ))}
              </ul>

              <h4 className="text-xs font-mono uppercase tracking-wider text-[#176BFF] pt-3">
                Languages
              </h4>
              <p className="text-xs text-[#F4F5FA]">
                {data.personal.languages.join(' · ')}
              </p>
            </div>
          </div>

          {/* Resume Footer */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9AA4B5]">
            <span>References: Available upon request</span>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Available for Internship & Creative Roles</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
