import React, { useState, useEffect } from 'react';
import { Menu, X, SlidersHorizontal } from 'lucide-react';

interface NavbarProps {
  name: string;
  onOpenEditor: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ name, onOpenEditor }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'About', href: '#about' },
    { label: 'Experiments', href: '#experiments' },
    { label: 'Exploring', href: '#exploring' },
    { label: 'Journey', href: '#journey' },
    { label: 'Connect', href: '#connect' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0D13]/82 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.65)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#home"
            className="flex items-center gap-3 group whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B8FFF] rounded-sm"
          >
            <span className="w-8 h-8 rounded-full border border-[#38BDF8]/40 bg-[#2E6BFF]/10 flex items-center justify-center font-serif-editorial text-sm font-medium tracking-tight text-white group-hover:border-transparent group-hover:bg-tech-accent transition-all">
              NB
            </span>
            <span className="font-serif-editorial text-xl font-medium tracking-tight text-white">
              {name}
            </span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#C8D0DC]/80"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm"
              >
                {link.label}
                <span className="absolute left-0 bottom-0 h-[1.5px] w-0 bg-tech-accent transition-all duration-200 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenEditor}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-medium tracking-wide text-white bg-white/[0.07] hover:bg-tech-accent border border-white/18 hover:border-transparent rounded-full backdrop-blur-md transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D13] focus-visible:ring-[#38BDF8]"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Edit Portfolio</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-white/[0.06] text-white hover:border-[#5B8FFF] transition-colors cursor-pointer"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0A0D13]/96 backdrop-blur-2xl border-b border-white/12 px-6 py-6 shadow-2xl">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#E2E8F0] border-b border-white/10 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-[#5B8FFF] text-sm" aria-hidden="true">→</span>
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenEditor();
              }}
              className="mt-4 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium text-white bg-[#2E6BFF] rounded-full cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Edit Portfolio</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
