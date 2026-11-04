import React from 'react';
import { ArrowUp, Heart, Github, Linkedin, Instagram, Mail } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  personal: PortfolioData['personal'];
  onOpenCv: () => void;
  onOpenEditor: () => void;
}

export const Footer: React.FC<FooterProps> = ({ personal, onOpenCv, onOpenEditor }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-16 border-t border-white/10 bg-[#07090F] relative no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          {/* Brand & Philosophy */}
          <div className="text-center md:text-left space-y-2">
            <h3 className="text-xl font-bold font-display text-white tracking-tight">
              {personal.name}
            </h3>
            <p className="text-sm font-medium text-[#176BFF] font-display">
              {personal.name} — Learning. Creating. Experimenting. Growing.
            </p>
            <p className="text-xs text-[#9AA4B5]">
              Grade 11 Computer Science · Morning Glory Secondary School, Nepal
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#9AA4B5]">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#skills" className="hover:text-white transition-colors">Skills</a>
            <a href="#projects" className="hover:text-white transition-colors">Projects</a>
            <a href="#tools" className="hover:text-white transition-colors">Tools</a>
            <a href="#education" className="hover:text-white transition-colors">Education</a>
            <a href="#journey" className="hover:text-white transition-colors">Journey</a>
            <button onClick={onOpenCv} className="hover:text-white transition-colors cursor-pointer">Curriculum Vitae</button>
            <button onClick={onOpenEditor} className="text-[#176BFF] hover:underline cursor-pointer">Edit Content</button>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="p-3 rounded-xl bg-[#101522] border border-white/10 text-[#9AA4B5] hover:text-white hover:border-[#176BFF]/40 transition-all cursor-pointer shadow-md"
            aria-label="Back to top"
            title="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9AA4B5]">
          <div>
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href={`mailto:${personal.email}`} className="hover:text-white transition-colors">
              {personal.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>Nepal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
