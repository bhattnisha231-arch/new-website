import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Plus, X, ExternalLink, Github, Pencil, Play } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ExperimentVisualPlate } from './LabVisuals';

interface ProjectsProps {
  projects: ProjectItem[];
  onEditProject: (projectId?: string) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ projects, onEditProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const uniqueCategories = ['All', ...Array.from(new Set(projects.map((p) => p.category)))];

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const getStatusColor = (status: ProjectItem['status']) => {
    switch (status) {
      case 'Completed':
        return 'text-[#C8D0DC]';
      case 'In Progress':
        return 'text-[#5B8FFF]';
      case 'Experiment':
        return 'text-[#93C5FD]';
      default:
        return 'text-[#94A3B8]';
    }
  };

  return (
    <section
      id="experiments"
      className="relative bg-[#0E1117] text-[#F7F8FA] py-24 sm:py-32 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-studio-grid-dark [mask-image:radial-gradient(ellipse_85%_70%_at_50%_0%,black,transparent)] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-[560px] h-[340px] bg-[#2E6BFF]/18 blur-[130px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-[10%] w-[400px] h-[260px] bg-[#38BDF8]/10 blur-[120px] pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/12">
          <div>
            <div className="flex items-center gap-3 text-xs font-mono-index tracking-[0.14em] uppercase text-[#94A3B8] mb-3">
              <span className="text-[#38BDF8]">02</span>
              <span aria-hidden="true">—</span>
              <span>Selected Experiments &amp; Projects</span>
            </div>
            <h2 className="font-display-condensed uppercase text-5xl sm:text-6xl font-bold tracking-tight leading-[0.9] text-chrome-gradient">
              Creative{' '}
              <span className="font-serif-editorial italic font-normal normal-case tracking-normal text-tech-gradient-dark">
                Experiments
              </span>
            </h2>
            <p className="mt-4 text-[15px] text-[#94A3B8] max-w-xl leading-relaxed">
              Learning projects documented honestly. Abstract 3D glass visuals act as conceptual artwork until real screenshots and public links are uploaded.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onEditProject()}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-tech-accent hover:brightness-110 shadow-[0_8px_24px_-6px_rgba(46,107,255,0.5)] transition-all cursor-pointer whitespace-nowrap self-start lg:self-auto"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Experiment</span>
          </button>
        </div>

        {/* Category filter bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2">
          {uniqueCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap border ${
                  active
                    ? 'bg-[#2E6BFF] text-white border-[#38BDF8]/60 shadow-[0_0_20px_-6px_rgba(46,107,255,0.7)]'
                    : 'text-[#94A3B8] border-white/15 hover:border-[#38BDF8]/50 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {filtered.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: Math.min(index * 0.06, 0.24), ease: [0.16, 1, 0.3, 1] }}
              onClick={() => {
                if (project.isFutureSlot) {
                  onEditProject();
                } else {
                  setActiveProject(project);
                }
              }}
              className={`group cursor-pointer flex flex-col justify-between border transition-all duration-300 ${
                project.isFutureSlot
                  ? 'border-dashed border-white/22 bg-[#121620]/45 hover:border-[#38BDF8]/70'
                  : 'glass-studio-card tech-card-frame hover:border-[#38BDF8]/65 hover:-translate-y-1 hover:shadow-[0_24px_52px_-20px_rgba(46,107,255,0.34)]'
              }`}
            >
              <div>
                <ExperimentVisualPlate project={project} />

                <div className="p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-3">
                    <span className="font-mono-index text-[#C8D0DC]/70">
                      {project.isFutureSlot ? 'NEXT' : String(index + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate flex-1">{project.category}</span>
                    <span className={`font-medium whitespace-nowrap ${getStatusColor(project.status)}`}>
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-serif-editorial text-2xl font-medium text-white leading-snug group-hover:text-[#5B8FFF] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                <span className="text-[#94A3B8] truncate">
                  {project.toolsExplored.length > 0
                    ? project.toolsExplored.join(' · ')
                    : 'Open for your next project'}
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium text-white whitespace-nowrap shrink-0">
                  {project.mediaLinks && project.mediaLinks.length > 0 ? (
                    <>
                      <Play className="w-3 h-3 text-[#5B8FFF] fill-[#5B8FFF]" />
                      <span>
                        {project.mediaLinks.length === 1
                          ? 'Watch'
                          : `Play (${project.mediaLinks.length})`}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>{project.isFutureSlot ? 'Add' : 'Inspect'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </>
                  )}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed Experiment Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#06080C]/85 backdrop-blur-md"
            onClick={() => setActiveProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="experiment-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0E1117] border border-white/18 text-white shadow-2xl"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#0E1117]/95 backdrop-blur-md border-b border-white/12">
                <div className="flex items-center gap-2 text-xs font-mono-index text-[#94A3B8]">
                  <span>{activeProject.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className={getStatusColor(activeProject.status)}>
                    {activeProject.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const id = activeProject.id;
                      setActiveProject(null);
                      onEditProject(id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#E2E8F0] border border-white/20 hover:border-[#5B8FFF] transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="p-1.5 text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
                    aria-label="Close experiment details"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {(!activeProject.mediaLinks || activeProject.mediaLinks.length === 0) && (
                <div className="group">
                  <ExperimentVisualPlate project={activeProject} />
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                <div>
                  <h3
                    id="experiment-modal-title"
                    className="font-serif-editorial text-3xl sm:text-4xl font-medium text-white"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#C8D0DC]">
                    {activeProject.description}
                  </p>
                </div>

                {/* Playable YouTube embeds when mediaLinks are present */}
                {activeProject.mediaLinks && activeProject.mediaLinks.length > 0 && (
                  <div className="space-y-6 pt-2">
                    {activeProject.mediaLinks.map((media, idx) => (
                      <div
                        key={media.url}
                        className="bg-[#151A24] border border-white/12 overflow-hidden"
                      >
                        {media.youtubeId && (
                          <div
                            className={`relative w-full bg-black mx-auto ${
                              media.isShort
                                ? 'max-w-[340px] aspect-[9/16]'
                                : 'aspect-video'
                            }`}
                          >
                            <iframe
                              src={`https://www.youtube-nocookie.com/embed/${media.youtubeId}`}
                              title={media.label}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              loading="lazy"
                              className="w-full h-full border-0"
                            />
                          </div>
                        )}
                        <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {activeProject.mediaLinks && activeProject.mediaLinks.length > 1
                                ? `${String(idx + 1).padStart(2, '0')} · ${media.label}`
                                : media.label}
                            </p>
                            {media.note && (
                              <p className="text-xs text-[#94A3B8] mt-0.5">{media.note}</p>
                            )}
                          </div>
                          <a
                            href={media.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#2E6BFF] hover:bg-[#417AFF] transition-colors shrink-0 whitespace-nowrap"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Open on YouTube</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeProject.learningNote && (
                  <div className="p-5 bg-[#151A24] border border-white/10">
                    <p className="text-[11px] font-mono-index uppercase tracking-[0.12em] text-[#5B8FFF] mb-1.5">
                      Learning Note
                    </p>
                    <p className="text-sm leading-relaxed text-[#C8D0DC]">
                      {activeProject.learningNote}
                    </p>
                  </div>
                )}

                {activeProject.toolsExplored.length > 0 && (
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-[11px] font-mono-index uppercase tracking-[0.12em] text-[#94A3B8] mb-2">
                      Tools Explored
                    </p>
                    <p className="text-sm text-white">
                      {activeProject.toolsExplored.join(' · ')}
                    </p>
                  </div>
                )}

                {activeProject.liveUrl || activeProject.repoUrl ? (
                  <div className="pt-4 border-t border-white/10 flex flex-wrap gap-3">
                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white bg-[#2E6BFF] hover:bg-[#417AFF] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>
                          {activeProject.liveUrl.includes('youtube.com/@')
                            ? 'Visit YouTube Channel'
                            : activeProject.liveUrl.includes('youtu')
                            ? 'Watch on YouTube'
                            : 'View Project'}
                        </span>
                      </a>
                    )}
                    {activeProject.repoUrl && (
                      <a
                        href={activeProject.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium text-white border border-white/25 hover:border-white transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-[#94A3B8]">
                    <span>Currently showing conceptual artwork — replace with your real screenshot or link anytime.</span>
                    <button
                      type="button"
                      onClick={() => {
                        const id = activeProject.id;
                        setActiveProject(null);
                        onEditProject(id);
                      }}
                      className="text-[#5B8FFF] hover:underline font-medium cursor-pointer"
                    >
                      Replace visual or add link →
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
