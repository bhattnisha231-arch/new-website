import React from 'react';
import { Target, Globe2, Lightbulb, Compass, Award, BookOpen } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface AboutProps {
  personal: PortfolioData['personal'];
}

export const About: React.FC<AboutProps> = ({ personal }) => {
  return (
    <section id="about" className="py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-14">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
            <span className="text-[#176BFF]">02</span>
            <span aria-hidden="true">/</span>
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
            Creative Curiosity Driven by Technology
          </h2>
          <p className="mt-2 text-base text-[#9AA4B5] max-w-2xl">
            A snapshot of my academic journey, creative approach, and professional aspirations in AI and design.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 1: Main Narrative (Spans 8 columns) */}
          <div className="md:col-span-8 glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono text-[#176BFF]">
                <BookOpen className="w-4 h-4" />
                <span>GRADE 11 COMPUTER SCIENCE STUDENT</span>
              </div>
              <h3 className="text-2xl font-bold font-display text-[#F4F5FA] leading-snug">
                Bridging Visual Design with Artificial Intelligence Workflows
              </h3>
              <p className="text-[#9AA4B5] text-base leading-relaxed">
                {personal.aboutText}
              </p>
              <p className="text-[#9AA4B5] text-base leading-relaxed">
                My education in Computer Science at Morning Glory Secondary School provides me with a grounded understanding of logic, programming structures, and algorithmic reasoning. Concurrently, my self-driven creative work in Canva, prompt engineering, and generative AI gives me the agility to translate concepts into polished visuals, audio prototypes, and promotional collateral.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#9AA4B5] font-mono">
              <div>
                <span className="text-white/40">LOCATION: </span>
                <span className="text-[#F4F5FA]">{personal.location}</span>
              </div>
              <div>
                <span className="text-white/40">SCHOOL: </span>
                <span className="text-[#F4F5FA]">Morning Glory Secondary School</span>
              </div>
              <div>
                <span className="text-white/40">FOUNDATION: </span>
                <span className="text-[#F4F5FA]">SEE Completed 2082 BS</span>
              </div>
            </div>
          </div>

          {/* Card 2: Career Objective (Spans 4 columns) */}
          <div className="md:col-span-4 glass-panel p-7 rounded-2xl border border-white/10 flex flex-col justify-between bg-gradient-to-b from-[#101522] to-[#12192b]">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-[#176BFF]/15 border border-[#176BFF]/30 flex items-center justify-center text-[#176BFF]">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold font-display text-[#F4F5FA]">
                Career Objective
              </h3>
              <p className="text-sm text-[#9AA4B5] leading-relaxed">
                {personal.careerObjective}
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <a
                href="#contact"
                className="text-xs font-mono font-medium text-[#176BFF] hover:text-[#176BFF]/80 flex items-center gap-1 group"
              >
                <span>Discuss an internship opportunity</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>

          {/* Card 3: Soft Skills (Spans 6 columns) */}
          <div className="md:col-span-6 glass-panel p-7 rounded-2xl border border-white/10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#873DFF] mb-4">
              <Lightbulb className="w-4 h-4" />
              <span>CORE ATTRIBUTES & SOFT SKILLS</span>
            </div>
            <h3 className="text-lg font-bold font-display text-[#F4F5FA] mb-4">
              Work Ethic & Interpersonal Strengths
            </h3>
            <div className="grid grid-cols-2 gap-3.5">
              {personal.softSkills.map((skill) => (
                <div
                  key={skill}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#090B12]/60 border border-white/5 text-sm text-[#F4F5FA]"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#176BFF]" />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Languages & Global Communication (Spans 6 columns) */}
          <div className="md:col-span-6 glass-panel p-7 rounded-2xl border border-white/10 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#176BFF] mb-4">
                <Globe2 className="w-4 h-4" />
                <span>LINGUISTIC PROFICIENCY</span>
              </div>
              <h3 className="text-lg font-bold font-display text-[#F4F5FA] mb-4">
                Languages for Collaboration
              </h3>
              <p className="text-sm text-[#9AA4B5] mb-5">
                Fluent communication enables seamless interaction across local and international collaborative teams:
              </p>
              <div className="space-y-2.5">
                {personal.languages.map((lang) => (
                  <div
                    key={lang}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#090B12]/60 border border-white/5 text-sm"
                  >
                    <span className="font-medium text-[#F4F5FA]">{lang.split(' ')[0]}</span>
                    <span className="text-xs font-mono text-[#9AA4B5]">
                      {lang.includes('Native') ? 'Primary Language' : 'Professional Working'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 text-xs text-[#9AA4B5] font-mono">
              References available upon request.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
