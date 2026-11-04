import React, { useState } from 'react';
import { Sparkles, Eye, Play, Square, Music, Mic, Layers, ExternalLink, X, Info } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { playAmbientSynthesizer, playSyntheticSpeechFormant, stopAudioPlayback } from '../utils/audioPlayer';

interface ProjectsProps {
  projects: ProjectItem[];
}

export const Projects: React.FC<ProjectsProps> = ({ projects }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);

  const categories = [
    'All',
    'Graphic Design',
    'Advertisements',
    'AI-generated Images',
    'AI Music',
    'AI Speeches',
  ];

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  const handleToggleAudio = (e: React.MouseEvent, project: ProjectItem) => {
    e.stopPropagation();
    if (playingAudioId === project.id) {
      stopAudioPlayback();
      setPlayingAudioId(null);
    } else {
      if (project.category === 'AI Music') {
        setPlayingAudioId(project.id);
        playAmbientSynthesizer(() => setPlayingAudioId(null));
      } else if (project.category === 'AI Speeches') {
        setPlayingAudioId(project.id);
        playSyntheticSpeechFormant(() => setPlayingAudioId(null));
      }
    }
  };

  const handleCloseModal = () => {
    stopAudioPlayback();
    setPlayingAudioId(null);
    setSelectedProject(null);
  };

  return (
    <section id="projects" className="py-24 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#9AA4B5] mb-2">
              <span className="text-[#176BFF]">04</span>
              <span aria-hidden="true">/</span>
              <span>Selected Works & Explorations</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#F4F5FA] tracking-tight">
              Featured Creative Gallery
            </h2>
            <p className="mt-2 text-base text-[#9AA4B5] max-w-xl">
              An interactive collection of graphic designs, advertising creatives, generative imagery, AI music, and synthetic speech experiments.
            </p>
          </div>

          {/* Interactive Category Filter Tabs (Segmented control) */}
          <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#101522] border border-white/10 rounded-xl overflow-x-auto">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                  activeCategory === category
                    ? 'bg-[#176BFF] text-white shadow-sm'
                    : 'text-[#9AA4B5] hover:text-[#F4F5FA] hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => {
            const isAudioType = project.category === 'AI Music' || project.category === 'AI Speeches';
            const isPlayingThis = playingAudioId === project.id;

            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer glass-panel rounded-2xl border border-white/10 overflow-hidden glass-card-hover flex flex-col justify-between"
              >
                {/* Visual Image Container */}
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#090B12]">
                    <img
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Gradient scrim */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#090B12] via-transparent to-black/20" />

                    {/* Category Label (clean typographic pill-free header) */}
                    <div className="absolute top-3 left-3 text-[11px] font-mono tracking-wider uppercase text-[#F4F5FA] bg-[#090B12]/80 backdrop-blur-md px-2.5 py-1 rounded-md border border-white/10">
                      {project.category}
                    </div>

                    {/* Audio Interactive Button if Music or Speech */}
                    {isAudioType && (
                      <button
                        onClick={(e) => handleToggleAudio(e, project)}
                        title={isPlayingThis ? 'Stop Audio Sample' : 'Play Interactive Audio Sample'}
                        className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium rounded-lg bg-[#176BFF] text-white shadow-lg shadow-[#176BFF]/30 hover:scale-105 transition-all z-10"
                      >
                        {isPlayingThis ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            <span>Stop Audio</span>
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5 fill-current" />
                            <span>Play Demo</span>
                          </>
                        )}
                      </button>
                    )}

                    {/* Quick Expand Affordance */}
                    <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-md p-1.5 rounded-lg text-white">
                      <Eye className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold font-display text-[#F4F5FA] group-hover:text-[#176BFF] transition-colors line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#9AA4B5] line-clamp-2 leading-relaxed">
                      {project.summary}
                    </p>
                  </div>
                </div>

                {/* Footer Tools & Details */}
                <div className="px-6 pb-6 pt-3 border-t border-white/5 flex items-center justify-between text-xs text-[#9AA4B5]">
                  <div className="flex items-center gap-2 truncate">
                    {project.toolsUsed.map((tool, idx) => (
                      <React.Fragment key={tool}>
                        {idx > 0 && <span aria-hidden="true" className="text-white/20">·</span>}
                        <span className="truncate">{tool}</span>
                      </React.Fragment>
                    ))}
                  </div>

                  <span className="text-xs font-mono text-[#176BFF] whitespace-nowrap ml-2 flex items-center gap-1">
                    Details
                    <span className="transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox & Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={handleCloseModal}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-panel rounded-2xl border border-white/20 shadow-2xl p-6 sm:p-8 bg-[#090B12]/95 text-[#F4F5FA]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-white/10">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#176BFF] mb-1">
                  <span>{selectedProject.category.toUpperCase()}</span>
                  <span aria-hidden="true">·</span>
                  <span>PROJECT CASE STUDY</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                onClick={handleCloseModal}
                className="p-2 rounded-xl bg-[#101522] border border-white/10 text-[#9AA4B5] hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Media Showcase */}
            <div className="mt-6 rounded-xl overflow-hidden bg-black/50 border border-white/10 relative">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[420px] object-contain mx-auto"
              />

              {/* Interactive Audio banner if Music / Speech */}
              {(selectedProject.category === 'AI Music' || selectedProject.category === 'AI Speeches') && (
                <div className="p-4 bg-[#101522]/90 backdrop-blur-md border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg bg-[#176BFF]/20 text-[#176BFF]">
                      {selectedProject.category === 'AI Music' ? <Music className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">Interactive Synthesizer Sample</h4>
                      <p className="text-xs text-[#9AA4B5]">Synthesized via Web Audio harmonic frequencies in real time.</p>
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleToggleAudio(e, selectedProject)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#176BFF] to-[#873DFF] text-white font-medium text-xs shadow-lg shadow-[#176BFF]/30 hover:brightness-110 transition-all cursor-pointer"
                  >
                    {playingAudioId === selectedProject.id ? (
                      <>
                        <Square className="w-4 h-4 fill-current" />
                        <span>Stop Synthesizer</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4 fill-current" />
                        <span>Listen to Synthesized Demo</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* Modal Details Bento */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-4">
                <h4 className="text-base font-semibold text-white font-display">Overview & Rationale</h4>
                <p className="text-sm text-[#9AA4B5] leading-relaxed">
                  {selectedProject.description}
                </p>

                {selectedProject.metadata?.prompt && (
                  <div className="p-4 rounded-xl bg-[#101522] border border-white/10 space-y-2">
                    <span className="text-xs font-mono text-[#873DFF] uppercase tracking-wider block">
                      Generative Prompt Formulation
                    </span>
                    <p className="text-xs font-mono text-[#F4F5FA]/90 bg-[#090B12] p-3 rounded-lg border border-white/5 leading-relaxed">
                      "{selectedProject.metadata.prompt}"
                    </p>
                  </div>
                )}
              </div>

              {/* Sidebar Metadata */}
              <div className="p-5 rounded-xl bg-[#101522] border border-white/10 space-y-4">
                <h4 className="text-xs font-mono uppercase tracking-wider text-[#9AA4B5]">
                  Technical Parameters
                </h4>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-[#9AA4B5] block mb-0.5">Category:</span>
                    <span className="text-white font-medium">{selectedProject.category}</span>
                  </div>

                  <div>
                    <span className="text-[#9AA4B5] block mb-0.5">Tools Applied:</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {selectedProject.toolsUsed.map((tool) => (
                        <span key={tool} className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white font-mono text-[11px]">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {selectedProject.metadata?.style && (
                    <div>
                      <span className="text-[#9AA4B5] block mb-0.5">Visual Style:</span>
                      <span className="text-white">{selectedProject.metadata.style}</span>
                    </div>
                  )}

                  {selectedProject.metadata?.duration && (
                    <div>
                      <span className="text-[#9AA4B5] block mb-0.5">Runtime:</span>
                      <span className="text-white font-mono">{selectedProject.metadata.duration}</span>
                    </div>
                  )}

                  {selectedProject.metadata?.dimensions && (
                    <div>
                      <span className="text-[#9AA4B5] block mb-0.5">Canvas Geometry:</span>
                      <span className="text-white font-mono">{selectedProject.metadata.dimensions}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-white/10 flex justify-end">
              <button
                onClick={handleCloseModal}
                className="px-5 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
