import React from 'react';
import { Plus } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

/**
 * Displays either Nisha's uploaded screenshot OR the cohesive 3D chrome/cobalt
 * conceptual artwork — always labeled honestly so viewers never confuse mood
 * art with actual project screenshots.
 */
export const ExperimentVisualPlate: React.FC<{ project: ProjectItem }> = ({ project }) => {
  if (project.isFutureSlot && !project.imageUrl) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0E1117] border-b border-white/10 flex items-center justify-center">
        <div className="absolute inset-0 bg-studio-grid-dark opacity-80" />
        <div className="relative w-24 h-24 border border-dashed border-[#C8D0DC]/35 rotate-45 flex items-center justify-center transition-transform duration-500 group-hover:rotate-90 group-hover:border-[#5B8FFF]/70">
          <Plus className="w-7 h-7 text-[#C8D0DC]/75 -rotate-45 group-hover:rotate-[-90deg] group-hover:text-[#5B8FFF] transition-all duration-500" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0D13] border-b border-white/10">
      {project.imageUrl ? (
        <img
          src={project.imageUrl}
          alt={
            project.isConceptualVisual
              ? `Conceptual 3D glass visual representing ${project.title}`
              : project.title
          }
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#151A24] via-[#0E1117] to-[#1A2438]" />
      )}

      {/* Measured contrast scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0D13]/85 via-[#0A0D13]/15 to-transparent" />

      {/* Honest conceptual label when using generated studio mood art */}
      {project.isConceptualVisual && (
        <span className="absolute bottom-3 left-4 text-[11px] font-mono-index text-[#E2E8F0]/90 bg-[#0A0D13]/75 backdrop-blur-md px-2.5 py-1 border border-white/12">
          Conceptual visual
        </span>
      )}
    </div>
  );
};

/**
 * Refined rotating orbital studio stamp emblem in chrome/cobalt.
 */
export const RotatingEmblem: React.FC<{
  text?: string;
  variant?: 'dark' | 'light';
  size?: number;
}> = ({
  text = 'EXPLORING · EXPERIMENTING · LEARNING · NEPAL · ',
  variant = 'dark',
  size = 112,
}) => {
  const textColor = variant === 'dark' ? '#E2E8F0' : '#0E1117';
  const dotColor = variant === 'dark' ? '#5B8FFF' : '#2E6BFF';
  const ringBorder =
    variant === 'dark' ? 'rgba(200, 208, 220, 0.25)' : 'rgba(14, 17, 23, 0.18)';
  const id = React.useId();

  return (
    <div
      style={{ width: size, height: size }}
      className="relative flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full animate-slow-spin">
        <defs>
          <path
            id={`orbit-${id}`}
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill={textColor}
          fillOpacity={0.82}
          fontSize="8.6"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.95"
        >
          <textPath href={`#orbit-${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <div
        className="absolute w-7 h-7 rounded-full border flex items-center justify-center"
        style={{ borderColor: ringBorder }}
      >
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: dotColor }} />
      </div>
    </div>
  );
};
