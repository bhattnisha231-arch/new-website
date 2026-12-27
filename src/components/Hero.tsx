import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'motion/react';
import { ArrowRight, Compass, Mail } from 'lucide-react';
import { HERO_STUDIO_ART, PortfolioData } from '../data/portfolioData';
import { RotatingEmblem } from './LabVisuals';

interface HeroProps {
  personal: PortfolioData['personal'];
  experimentCount: number;
  seeResult: string;
}

export const Hero: React.FC<HeroProps> = ({ personal, experimentCount, seeResult }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle compositor-only scroll parallax on backdrop sculpture
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  // Subtle interactive mouse depth for floating glass accents
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });
  const accentX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const accentY = useTransform(springY, [-0.5, 0.5], [-10, 10]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#0A0D13] text-[#F7F8FA] pt-24 sm:pt-28 overflow-hidden"
    >
      {/* Full-bleed generated 3D liquid chrome & frosted glass sculpture backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <img
          src={HERO_STUDIO_ART}
          alt=""
          className="w-full h-full object-cover object-center opacity-55"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Architectural scrims ensuring dramatic contrast behind typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0A0D13] via-[#0A0D13]/80 to-[#0A0D13]/32 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-1/4 right-[8%] w-[520px] h-[520px] rounded-full bg-[#2E6BFF]/22 blur-[140px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-10 left-[6%] w-[360px] h-[260px] rounded-full bg-[#38BDF8]/12 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0A0D13] via-transparent to-[#0A0D13]/58 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-dark [mask-image:radial-gradient(ellipse_78%_70%_at_58%_45%,black,transparent)] pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Main Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end min-h-[calc(100vh-12rem)] pb-14 lg:pb-0">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-center pb-4 lg:pb-20">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif-editorial italic text-xl sm:text-2xl text-[#C8D0DC] mb-1.5"
            >
              Hello, I&apos;m {personal.name} —
            </motion.p>

            {/* Oversized Metallic Display Lockup with single cobalt-azure tech highlight */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="block font-serif-editorial italic font-normal text-4xl sm:text-6xl lg:text-[4.35rem] leading-[0.98] text-tech-gradient-dark tracking-tight">
                Technology &amp; AI
              </span>
              <h1 className="font-display-condensed font-extrabold uppercase text-[clamp(4.4rem,11.8vw,9.4rem)] leading-[0.84] tracking-[-0.025em] text-chrome-gradient mt-0.5">
                Explorer
              </h1>
            </motion.div>

            {/* Supporting rule + descriptor */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex items-center gap-4"
            >
              <span className="w-12 h-[2px] bg-tech-accent" aria-hidden="true" />
              <p className="text-xs sm:text-[13px] font-medium tracking-[0.04em] text-[#E2E8F0]/90">
                {personal.supportingLine}
              </p>
            </motion.div>

            {/* Central statement */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl font-serif-editorial text-2xl sm:text-[1.75rem] leading-[1.3] text-[#F7F8FA] [text-wrap:balance]"
            >
              &ldquo;{personal.centralStatement}&rdquo;
            </motion.p>

            {/* Short supporting line */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#94A3B8]"
            >
              {personal.heroIntro}
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#experiments"
                className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-white bg-tech-accent hover:brightness-110 shadow-[0_10px_30px_-6px_rgba(46,107,255,0.65)] transition-all cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0D13] focus-visible:ring-[#38BDF8]"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>

              <a
                href="#about"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#E2E8F0] glass-studio-dark hover:border-[#38BDF8]/60 transition-colors cursor-pointer"
              >
                <Compass className="w-4 h-4 text-[#38BDF8]" />
                <span>About Me</span>
              </a>

              <a
                href="#connect"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4 text-[#60A5FA]" />
                <span>Connect</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: Sculptural Dark-Glass Arch Frame + Cobalt Rim + Real Portrait */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-end items-end">
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[400px] lg:max-w-[435px]"
            >
              {/* Offset outer architectural chrome arch wireframe */}
              <div
                aria-hidden="true"
                className="absolute -top-3.5 -right-3.5 w-full h-full rounded-t-full border border-[#38BDF8]/35 pointer-events-none"
              />

              {/* Subtle floating frosted-glass geometric fragment reacting to cursor */}
              <motion.div
                style={{ x: accentX, y: accentY }}
                aria-hidden="true"
                className="hidden sm:block absolute -left-8 bottom-24 w-20 h-20 glass-studio-dark rotate-12 pointer-events-none z-20"
              >
                <div className="w-[calc(100%-16px)] h-[calc(100%-16px)] m-2 border border-[#38BDF8]/60" />
              </motion.div>

              {/* Quiet floating studio coordinate tag */}
              <motion.div
                style={{ x: accentX, y: accentY }}
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 absolute -left-14 top-28 z-20 glass-studio-dark px-3.5 py-2 text-[11px] font-mono-index text-[#E2E8F0] shadow-xl tech-card-frame"
              >
                <span>Nepal · Grade 11 CS</span>
              </motion.div>

              {/* Outer dark-glass bezel frame with cobalt-azure rim-light */}
              <div className="relative rounded-t-full p-2.5 bg-gradient-to-b from-[#1E3A6D]/75 via-[#111726]/92 to-[#0A0D13]/95 backdrop-blur-xl cobalt-arch-rim">
                {/* Inner cool frosted-silver portrait studio backdrop */}
                <div className="relative rounded-t-full overflow-hidden bg-gradient-to-b from-[#F1F5F9] via-[#E2E8F0] to-[#BFDBFE]/65 pt-9 px-4 sm:px-6 flex items-end justify-center">
                  {/* Subtle concentric hairline optics behind portrait */}
                  <div
                    aria-hidden="true"
                    className="absolute top-12 w-[78%] aspect-square rounded-full border border-[#2E6BFF]/18 pointer-events-none"
                  />
                  <img
                    src={personal.portraitUrl}
                    alt={`Portrait of ${personal.name}`}
                    className="relative z-10 w-full h-auto max-h-[480px] object-contain object-bottom mix-blend-multiply select-none"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Rotating dark chrome editorial stamp */}
              <div className="hidden sm:block absolute -right-10 top-14 z-20 rounded-full bg-[#0E1117]/85 backdrop-blur-md border border-[#38BDF8]/30 shadow-2xl">
                <RotatingEmblem variant="dark" size={112} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Anchored Midnight Chrome Fact Strip with crisp cobalt accent rule */}
      <div className="relative z-10 bg-[#0E1422]/92 backdrop-blur-xl border-t border-[#2E6BFF]/45">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="lg:border-r lg:border-white/12 pr-4">
              <p className="font-serif-editorial text-2xl sm:text-3xl font-medium text-white leading-none">
                Grade 11
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-[#94A3B8]">
                Computer Science · Nepal
              </p>
            </div>

            <div className="lg:border-r lg:border-white/12 pr-4">
              <p className="font-serif-editorial text-2xl sm:text-3xl font-medium text-white leading-none tabular-nums">
                {seeResult}
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-[#94A3B8]">
                SEE Result · 2082 BS
              </p>
            </div>

            <div className="lg:border-r lg:border-white/12 pr-4">
              <p className="font-serif-editorial text-2xl sm:text-3xl font-medium text-white leading-none tabular-nums">
                20 Days
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-[#94A3B8]">
                Practical AI Training Program
              </p>
            </div>

            <div>
              <p className="font-serif-editorial text-2xl sm:text-3xl font-medium text-white leading-none tabular-nums">
                {experimentCount} Active
              </p>
              <p className="mt-1.5 text-xs tracking-wide text-[#94A3B8]">
                Experiments Documented
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
