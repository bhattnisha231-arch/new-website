import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Edit3, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenCv: () => void;
  onOpenEditor: () => void;
  name: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCv, onOpenEditor, name }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Tools', href: '#tools' },
    { label: 'Education', href: '#education' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
        scrolled
          ? 'bg-[#090B12]/80 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-lg shadow-black/20'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight text-[#F4F5FA] hover:text-[#176BFF] transition-colors whitespace-nowrap shrink-0 font-display"
          >
            <span>{name}</span>
          </a>

          {/* Zone 2: Navigation Links (Single-line, concise) */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#9AA4B5]">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-[#F4F5FA] transition-colors whitespace-nowrap shrink-0 relative group py-1"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#176BFF] transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Primary Action & Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Quick edit button so Nisha can customize anything on her site */}
            <button
              onClick={onOpenEditor}
              title="Edit Profile & Content"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-[#9AA4B5] hover:text-[#F4F5FA] bg-[#101522] border border-white/10 rounded-lg transition-colors whitespace-nowrap"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Data</span>
            </button>

            <button
              onClick={onOpenCv}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-white bg-gradient-to-r from-[#176BFF] to-[#873DFF] hover:brightness-110 rounded-lg shadow-sm shadow-[#176BFF]/25 transition-all whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>View CV</span>
              <ArrowUpRight className="w-3 h-3 opacity-80" />
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-[#9AA4B5] hover:text-white rounded-lg bg-[#101522] border border-white/10"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#090B12]/95 backdrop-blur-xl border-b border-white/10 px-6 py-5 shadow-2xl animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-3.5">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-[#9AA4B5] hover:text-white transition-colors py-1 border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEditor();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-mono text-[#9AA4B5] bg-[#101522] border border-white/10 rounded-lg"
              >
                <Edit3 className="w-4 h-4" />
                <span>Edit Portfolio Content</span>
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCv();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-[#176BFF] to-[#873DFF] rounded-lg"
              >
                <FileText className="w-4 h-4" />
                <span>View My Full CV</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
