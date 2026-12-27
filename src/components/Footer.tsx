import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Youtube } from 'lucide-react';
import { PortfolioData } from '../data/portfolioData';

interface FooterProps {
  personal: PortfolioData['personal'];
  onOpenEditor: () => void;
}

export const Footer: React.FC<FooterProps> = ({ personal, onOpenEditor }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070A0F] text-[#94A3B8] border-t border-[#38BDF8]/18 py-12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-full border border-[#38BDF8]/40 bg-[#2E6BFF]/10 flex items-center justify-center font-serif-editorial text-sm font-medium text-white">
                NB
              </span>
              <span className="font-serif-editorial text-xl text-white">
                {personal.name}
              </span>
            </div>
            <p className="text-sm text-[#94A3B8] max-w-sm">
              {personal.footerLine}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs">
            <a href="#about" className="hover:text-white transition-colors">
              About
            </a>
            <a href="#experiments" className="hover:text-white transition-colors">
              Experiments
            </a>
            <a href="#exploring" className="hover:text-white transition-colors">
              Exploring
            </a>
            <a href="#journey" className="hover:text-white transition-colors">
              Journey
            </a>
            <button
              type="button"
              onClick={onOpenEditor}
              className="text-[#E2E8F0] underline underline-offset-4 hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              Edit Portfolio
            </button>
          </div>

          <div className="flex items-center gap-3">
            {personal.email && (
              <a
                href={`mailto:${personal.email}`}
                aria-label="Send email"
                className="w-9 h-9 rounded-full border border-white/18 flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            )}
            <a
              href={personal.linkedInUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-9 h-9 rounded-full border border-white/18 flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-9 h-9 rounded-full border border-white/18 flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            {personal.youtubeUrl && (
              <a
                href={personal.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube channel"
                className="w-9 h-9 rounded-full border border-white/18 flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-9 h-9 rounded-full border border-white/18 flex items-center justify-center hover:border-[#38BDF8] hover:text-[#38BDF8] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#64748B]">
          <p>© {year} {personal.name}. All rights reserved.</p>
          <p>{personal.positioning} · {personal.country}</p>
        </div>
      </div>
    </footer>
  );
};
