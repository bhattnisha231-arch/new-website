import React from 'react';
import { ArrowDown, FileText, Mail, Sparkles, MapPin, GraduationCap, Compass } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface HeroProps {
  data: PortfolioData['personal'];
  onOpenCv: () => void;
}

export const Hero: React.FC<HeroProps> = ({ data, onOpenCv }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Ambient gradient mesh background */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-[#176BFF]/15 via-[#873DFF]/10 to-transparent blur-[140px] pointer-events-none -z-10 rounded-full" />
      <div className="absolute top-12 right-10 w-96 h-96 bg-[#176BFF]/10 blur-[120px] pointer-events-none -z-10 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typographic Hierarchy */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            {/* Editorial kicker (Clean unboxed text, no pills) */}
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5]">
              <span className="text-[#176BFF]">01</span>
              <span aria-hidden="true">/</span>
              <span>Portfolio & Creative Research</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#F4F5FA]/80">{data.location}</span>
            </div>

            {/* Large Typography Greeting */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F4F5FA] font-display leading-[1.08] [text-wrap:balance]">
              Hi, I'm <span className="bg-gradient-to-r from-white via-[#F4F5FA] to-[#176BFF] bg-clip-text text-transparent">{data.name}</span>.
            </h1>

            {/* Headline */}
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#F4F5FA]/90 font-display leading-snug [text-wrap:balance]">
              {data.headline}
            </h2>

            {/* Short Introduction */}
            <p className="text-base sm:text-lg text-[#9AA4B5] leading-relaxed max-w-2xl">
              Grade 11 Computer Science student at <span className="text-[#F4F5FA] font-medium">Morning Glory Secondary School, Nepal</span>. Combining graphic design intuition, AI prompt engineering, and generative multimodal media to create intentional, modern digital experiences.
            </p>

            {/* Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#176BFF] hover:bg-[#176BFF]/90 rounded-xl shadow-lg shadow-[#176BFF]/25 hover:shadow-[#176BFF]/40 transition-all cursor-pointer active:scale-[0.98]"
              >
                <Compass className="w-4 h-4" />
                <span>Explore My Work</span>
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#F4F5FA] bg-[#101522] hover:bg-[#161D2E] border border-white/10 hover:border-white/20 rounded-xl transition-all cursor-pointer active:scale-[0.98]"
              >
                <FileText className="w-4 h-4 text-[#873DFF]" />
                <span>View My CV</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-[#9AA4B5] hover:text-[#F4F5FA] hover:bg-white/5 rounded-xl transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>
          </div>

          {/* Right Column: Futuristic Abstract Visual */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl p-2.5 glass-panel border border-white/10 shadow-2xl shadow-black/60 overflow-hidden group">
              {/* Glass subtle backdrop aura */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#176BFF]/10 via-transparent to-[#873DFF]/10 pointer-events-none" />

              <div className="relative aspect-[4/3] sm:aspect-[16/11] rounded-xl overflow-hidden bg-[#090B12]">
                <img
                  src="/src/assets/images/hero_abstract_mesh_1793759486977.jpg"
                  alt="Futuristic abstract 3D crystal lattice intersecting with electric blue and violet energy ribbons"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Editorial Overlay Scrim */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B12]/85 via-transparent to-black/20" />

                {/* Visual Label HUD */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs font-mono text-[#F4F5FA]/90">
                  <span className="flex items-center gap-1.5 bg-[#090B12]/75 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                    <Sparkles className="w-3 h-3 text-[#176BFF]" />
                    AI & Design Synthesis
                  </span>
                  <span className="text-[11px] text-[#9AA4B5] font-mono">
                    NEPAL · 2082+
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width metadata status strip below hero split */}
        <div className="mt-16 pt-8 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-[#9AA4B5]">
          <div className="flex flex-col space-y-1">
            <span className="text-xs font-mono text-[#9AA4B5]/70 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#176BFF]" />
              BASE LOCATION
            </span>
            <span className="text-[#F4F5FA] font-medium font-display">Nepal</span>
          </div>

          <div className="flex flex-col space-y-1">
            <span className="text-xs font-mono text-[#9AA4B5]/70 flex items-center gap-1">
              <GraduationCap className="w-3.5 h-3.5 text-[#873DFF]" />
              ACADEMIC STATUS
            </span>
            <span className="text-[#F4F5FA] font-medium font-display">Grade 11 CS · Morning Glory</span>
          </div>

          <div className="flex flex-col space-y-1">
            <span className="text-xs font-mono text-[#9AA4B5]/70">SPECIALTY FOCUS</span>
            <span className="text-[#F4F5FA] font-medium font-display">Graphic Design & AI Workflows</span>
          </div>

          <div className="flex flex-col space-y-1">
            <span className="text-xs font-mono text-[#9AA4B5]/70">OPPORTUNITY STATUS</span>
            <span className="text-[#F4F5FA] font-medium font-display">Open for Internships & Projects</span>
          </div>
        </div>
      </div>
    </section>
  );
};
