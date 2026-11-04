import React from 'react';
import { X, Printer, Copy, Check, Download, ExternalLink } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface CvModalProps {
  data: PortfolioData;
  isOpen: boolean;
  onClose: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({ data, isOpen, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const textCv = `
CURRICULUM VITAE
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
- ${data.training[0].title} (${data.training[0].duration}): ${data.training[0].status}
- ${data.training[1].title} (${data.training[1].duration}): ${data.training[1].status}

TECHNICAL & CREATIVE SKILLS
${data.skills.map(s => `• ${s.category}: ${s.items.map(i => i.name).join(', ')}`).join('\n')}

TOOLS AND TECHNOLOGIES
${data.tools.map(t => `• ${t.name}`).join('\n')}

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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-[#090B12] rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#101522] no-print">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white font-display">
              Curriculum Vitae — {data.personal.name}
            </span>
            <span className="text-xs font-mono text-[#9AA4B5]">
              (Official Document View)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyText}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#090B12] border border-white/10 text-xs font-mono text-[#F4F5FA] hover:text-white transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#9AA4B5]" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#176BFF] text-white text-xs font-semibold hover:bg-[#176BFF]/90 transition-all cursor-pointer shadow-md shadow-[#176BFF]/20"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / PDF</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#9AA4B5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer ml-1"
              aria-label="Close CV viewer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Printable Document Container */}
        <div className="overflow-y-auto p-6 sm:p-12 text-[#F4F5FA] space-y-8 print-cv-container">
          {/* Document Header */}
          <div className="border-b border-white/15 pb-6 text-center sm:text-left flex flex-col sm:flex-row justify-between items-start gap-4">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                {data.personal.name.toUpperCase()}
              </h1>
              <p className="text-sm text-[#176BFF] font-semibold tracking-wide uppercase mt-1">
                {data.personal.professionalIdentity}
              </p>
              <p className="text-xs text-[#9AA4B5] mt-1 font-mono">
                Morning Glory Secondary School · Grade 11 Computer Science
              </p>
            </div>

            <div className="text-xs font-mono text-[#9AA4B5] space-y-1 sm:text-right">
              <div>Location: {data.personal.location}</div>
              <div>Email: <a href={`mailto:${data.personal.email}`} className="text-[#F4F5FA] underline">{data.personal.email}</a></div>
              <div>Foundation: SEE Completed 2082 BS</div>
            </div>
          </div>

          {/* Career Objective */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
              Career Objective
            </h2>
            <p className="text-sm text-[#F4F5FA]/90 leading-relaxed">
              {data.personal.careerObjective}
            </p>
          </div>

          {/* Professional Summary */}
          <div className="space-y-2">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
              Professional Summary
            </h2>
            <p className="text-sm text-[#9AA4B5] leading-relaxed">
              {data.personal.aboutText}
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {data.education.map((edu, i) => (
                <div key={i} className="flex justify-between items-start gap-4 text-xs">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{edu.degree}</h3>
                    <p className="text-[#9AA4B5]">{edu.institution}, {edu.location}</p>
                  </div>
                  <span className="font-mono text-[#176BFF] whitespace-nowrap">
                    {edu.status} · {edu.period}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Training */}
          <div className="space-y-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
              Courses & Specialized Training
            </h2>
            <div className="space-y-3">
              {data.training.map((t, i) => (
                <div key={i} className="flex justify-between items-start gap-4 text-xs">
                  <div>
                    <h3 className="text-sm font-semibold text-white">{t.title}</h3>
                    <p className="text-[#9AA4B5]">{t.duration} · {t.focus.join(', ')}</p>
                    <p className="text-[11px] text-[#9AA4B5]/80 mt-0.5">{t.description}</p>
                  </div>
                  <span className={`font-mono text-xs px-2 py-0.5 rounded border whitespace-nowrap ${
                    t.status === 'Completed' ? 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' : 'text-[#873DFF] bg-[#873DFF]/10 border-[#873DFF]/20'
                  }`}>
                    {t.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
                Technical & Creative Skills
              </h2>
              <ul className="text-xs space-y-1.5 text-[#9AA4B5]">
                {data.skills.flatMap(s => s.items).map((item, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-[#176BFF]">▪</span>
                    <span className="text-white">{item.name}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <h2 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold border-b border-white/10 pb-1">
                  Tools & Technologies
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {data.tools.map((t) => (
                    <span key={t.name} className="text-xs font-mono px-2 py-1 rounded bg-[#101522] border border-white/10 text-white">
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold">
                  Languages
                </h3>
                <p className="text-xs text-[#9AA4B5] font-mono">
                  {data.personal.languages.join(' · ')}
                </p>
              </div>

              <div className="space-y-1">
                <h3 className="text-xs font-mono uppercase tracking-widest text-[#176BFF] font-bold">
                  Soft Skills
                </h3>
                <p className="text-xs text-[#9AA4B5]">
                  {data.personal.softSkills.join(', ')}
                </p>
              </div>
            </div>
          </div>

          {/* Document Signoff */}
          <div className="pt-4 border-t border-white/10 text-center text-xs font-mono text-[#9AA4B5]">
            References available upon request. · Verified Student Profile
          </div>
        </div>
      </div>
    </div>
  );
};
