import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  RotateCcw,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Upload,
  Check,
} from 'lucide-react';
import {
  PortfolioData,
  ProjectItem,
  ExplorationArea,
  ExplorationStatus,
  ProjectStatus,
  initialPortfolioData,
} from '../data/portfolioData';

export type EditorTab = 'profile' | 'projects' | 'exploring' | 'journey';

interface EditModalProps {
  data: PortfolioData;
  isOpen: boolean;
  initialTab?: EditorTab;
  focusProjectId?: string;
  onClose: () => void;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

export const EditModal: React.FC<EditModalProps> = ({
  data,
  isOpen,
  initialTab = 'profile',
  focusProjectId,
  onClose,
  onSave,
  onReset,
}) => {
  const [draft, setDraft] = useState<PortfolioData>(data);
  const [tab, setTab] = useState<EditorTab>(initialTab);
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraft(data);
      setTab(initialTab);
      setSavedToast(false);
    }
  }, [isOpen, data, initialTab, focusProjectId]);

  if (!isOpen) return null;

  const handleFileUpload = (file: File, onLoaded: (dataUrl: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(draft);
    setSavedToast(true);
    setTimeout(() => {
      setSavedToast(false);
      onClose();
    }, 600);
  };

  const handleReset = () => {
    onReset();
    setDraft(initialPortfolioData);
    onClose();
  };

  const moveItem = <T,>(list: T[], index: number, direction: -1 | 1): T[] => {
    const target = index + direction;
    if (target < 0 || target >= list.length) return list;
    const copy = [...list];
    const [removed] = copy.splice(index, 1);
    copy.splice(target, 0, removed);
    return copy;
  };

  const addProject = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      title: 'New Experiment',
      category: 'Experiment',
      status: 'In Progress',
      summary: 'Short description of what you are exploring in this project.',
      description: 'Write a genuine note about what sparked this experiment, what you tried, and what you learned.',
      toolsExplored: [],
      isConceptualVisual: false,
    };
    const futureIdx = draft.projects.findIndex((p) => p.isFutureSlot);
    const updated = [...draft.projects];
    if (futureIdx >= 0) {
      updated.splice(futureIdx, 0, newProj);
    } else {
      updated.push(newProj);
    }
    setDraft({ ...draft, projects: updated });
  };

  const addExplorationArea = () => {
    const newArea: ExplorationArea = {
      id: `exp-${Date.now()}`,
      title: 'New Topic of Curiosity',
      status: 'Curious',
      note: 'Why this area interests you.',
    };
    setDraft({ ...draft, explorationAreas: [...draft.explorationAreas, newArea] });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#06080C]/80 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Edit Portfolio"
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#F7F8FA] text-[#0E1117] border border-white/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#0A0D13] text-white">
          <div>
            <h2 className="font-serif-editorial text-2xl font-medium leading-none">
              Edit Portfolio
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              Changes save directly in your browser so your site evolves with you.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-1 px-6 py-3 bg-[#EAEFF5] border-b border-[#0E1117]/10 text-xs font-medium">
          {(
            [
              { id: 'profile', label: 'Profile & Contact' },
              { id: 'projects', label: 'Projects & Experiments' },
              { id: 'exploring', label: 'Exploring Areas' },
              { id: 'journey', label: 'Education & Training' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                tab === item.id
                  ? 'bg-[#2E6BFF] text-white'
                  : 'text-[#475569] hover:text-[#0E1117]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5">
          {tab === 'profile' && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Name">
                  <input
                    type="text"
                    value={draft.personal.name}
                    onChange={(e) =>
                      setDraft({ ...draft, personal: { ...draft.personal, name: e.target.value } })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Positioning">
                  <input
                    type="text"
                    value={draft.personal.positioning}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personal: { ...draft.personal, positioning: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </Field>
              </div>

              <Field label="Supporting Line">
                <input
                  type="text"
                  value={draft.personal.supportingLine}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      personal: { ...draft.personal, supportingLine: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </Field>

              <Field label="Central Statement">
                <textarea
                  rows={2}
                  value={draft.personal.centralStatement}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      personal: { ...draft.personal, centralStatement: e.target.value },
                    })
                  }
                  className={inputClass}
                />
              </Field>

              <Field label="Portrait Photo (optional upload to replace)">
                <div className="flex items-center gap-4">
                  <img
                    src={draft.personal.portraitUrl}
                    alt="Current portrait preview"
                    className="w-12 h-12 object-cover border border-[#0E1117]/15 bg-white"
                  />
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-[#0E1117]/20 hover:border-[#2E6BFF] cursor-pointer bg-white">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload portrait</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          handleFileUpload(file, (url) =>
                            setDraft({ ...draft, personal: { ...draft.personal, portraitUrl: url } })
                          );
                        }
                      }}
                    />
                  </label>
                </div>
              </Field>

              <Field label="Public Email Address">
                <input
                  type="email"
                  value={draft.personal.email}
                  onChange={(e) =>
                    setDraft({ ...draft, personal: { ...draft.personal, email: e.target.value } })
                  }
                  className={inputClass}
                />
              </Field>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="LinkedIn URL">
                  <input
                    type="url"
                    value={draft.personal.linkedInUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personal: { ...draft.personal, linkedInUrl: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="GitHub URL">
                  <input
                    type="url"
                    value={draft.personal.githubUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personal: { ...draft.personal, githubUrl: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </Field>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="YouTube Channel URL">
                  <input
                    type="url"
                    value={draft.personal.youtubeUrl}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personal: { ...draft.personal, youtubeUrl: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="YouTube Handle">
                  <input
                    type="text"
                    value={draft.personal.youtubeHandle}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        personal: { ...draft.personal, youtubeHandle: e.target.value },
                      })
                    }
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>
          )}

          {tab === 'projects' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#475569]">
                  Add, edit, reorder, remove experiments, or replace conceptual visuals with real screenshots.
                </p>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#2E6BFF] text-white hover:bg-[#417AFF] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Experiment</span>
                </button>
              </div>

              <div className="space-y-4">
                {draft.projects.map((proj, idx) => (
                  <div
                    key={proj.id}
                    className={`p-4 bg-white border space-y-3 ${
                      focusProjectId === proj.id ? 'border-[#2E6BFF] ring-1 ring-[#2E6BFF]' : 'border-[#0E1117]/12'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#0E1117]/8">
                      <span className="font-mono-index text-xs text-[#475569]">
                        #{idx + 1} · {proj.isFutureSlot ? 'Future Slot' : proj.title}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, projects: moveItem(draft.projects, idx, -1) })
                          }
                          disabled={idx === 0}
                          className="p-1 text-[#64748B] hover:text-[#0E1117] disabled:opacity-30 cursor-pointer"
                          aria-label="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({ ...draft, projects: moveItem(draft.projects, idx, 1) })
                          }
                          disabled={idx === draft.projects.length - 1}
                          className="p-1 text-[#64748B] hover:text-[#0E1117] disabled:opacity-30 cursor-pointer"
                          aria-label="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              projects: draft.projects.filter((p) => p.id !== proj.id),
                            })
                          }
                          className="p-1 text-[#64748B] hover:text-[#DC2626] cursor-pointer ml-1"
                          aria-label="Remove project"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Field label="Title">
                        <input
                          type="text"
                          value={proj.title}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = { ...proj, title: e.target.value };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Category">
                        <input
                          type="text"
                          value={proj.category}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = { ...proj, category: e.target.value };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Status">
                        <select
                          value={proj.status}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = { ...proj, status: e.target.value as ProjectStatus };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={inputClass}
                        >
                          <option value="Completed">Completed</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Experiment">Experiment</option>
                          <option value="Coming Soon">Coming Soon</option>
                        </select>
                      </Field>
                    </div>

                    <Field label="Summary">
                      <input
                        type="text"
                        value={proj.summary}
                        onChange={(e) => {
                          const copy = [...draft.projects];
                          copy[idx] = { ...proj, summary: e.target.value };
                          setDraft({ ...draft, projects: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Full Description">
                      <textarea
                        rows={2}
                        value={proj.description}
                        onChange={(e) => {
                          const copy = [...draft.projects];
                          copy[idx] = { ...proj, description: e.target.value };
                          setDraft({ ...draft, projects: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>

                    <Field label="Tools Explored (comma-separated)">
                      <input
                        type="text"
                        value={proj.toolsExplored.join(', ')}
                        onChange={(e) => {
                          const copy = [...draft.projects];
                          copy[idx] = {
                            ...proj,
                            toolsExplored: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setDraft({ ...draft, projects: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <Field label="Live Link (optional)">
                        <input
                          type="url"
                          placeholder="https://..."
                          value={proj.liveUrl || ''}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = { ...proj, liveUrl: e.target.value || undefined };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={inputClass}
                        />
                      </Field>
                      <Field label="Repository URL (optional)">
                        <input
                          type="url"
                          placeholder="https://github.com/..."
                          value={proj.repoUrl || ''}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = { ...proj, repoUrl: e.target.value || undefined };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={inputClass}
                        />
                      </Field>
                    </div>

                    <Field label="Upload Real Screenshot / Replace Visual">
                      <div className="flex flex-wrap items-center gap-3">
                        <input
                          type="url"
                          placeholder="Paste image URL or upload file..."
                          value={proj.imageUrl?.startsWith('data:') ? '' : proj.imageUrl || ''}
                          onChange={(e) => {
                            const copy = [...draft.projects];
                            copy[idx] = {
                              ...proj,
                              imageUrl: e.target.value || undefined,
                              isConceptualVisual: false,
                            };
                            setDraft({ ...draft, projects: copy });
                          }}
                          className={`${inputClass} flex-1 min-w-[180px]`}
                        />
                        <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#0E1117]/20 hover:border-[#2E6BFF] cursor-pointer bg-[#EAEFF5]">
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                handleFileUpload(file, (url) => {
                                  const copy = [...draft.projects];
                                  copy[idx] = {
                                    ...proj,
                                    imageUrl: url,
                                    isConceptualVisual: false,
                                  };
                                  setDraft({ ...draft, projects: copy });
                                });
                              }
                            }}
                          />
                        </label>
                      </div>
                    </Field>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'exploring' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs text-[#475569]">
                  Add, edit, reorder, or remove topics you&apos;re exploring.
                </p>
                <button
                  type="button"
                  onClick={addExplorationArea}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#2E6BFF] text-white hover:bg-[#417AFF] cursor-pointer whitespace-nowrap"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Topic</span>
                </button>
              </div>

              <div className="space-y-3">
                {draft.explorationAreas.map((area, idx) => (
                  <div
                    key={area.id}
                    className="p-4 bg-white border border-[#0E1117]/12 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-index text-xs text-[#64748B]">
                        Area {String(idx + 1).padStart(2, '0')}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              explorationAreas: moveItem(draft.explorationAreas, idx, -1),
                            })
                          }
                          disabled={idx === 0}
                          className="p-1 text-[#64748B] hover:text-[#0E1117] disabled:opacity-30 cursor-pointer"
                          aria-label="Move up"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              explorationAreas: moveItem(draft.explorationAreas, idx, 1),
                            })
                          }
                          disabled={idx === draft.explorationAreas.length - 1}
                          className="p-1 text-[#64748B] hover:text-[#0E1117] disabled:opacity-30 cursor-pointer"
                          aria-label="Move down"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setDraft({
                              ...draft,
                              explorationAreas: draft.explorationAreas.filter((a) => a.id !== area.id),
                            })
                          }
                          className="p-1 text-[#64748B] hover:text-[#DC2626] cursor-pointer ml-1"
                          aria-label="Remove area"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-2">
                        <input
                          type="text"
                          value={area.title}
                          onChange={(e) => {
                            const copy = [...draft.explorationAreas];
                            copy[idx] = { ...area, title: e.target.value };
                            setDraft({ ...draft, explorationAreas: copy });
                          }}
                          className={inputClass}
                        />
                      </div>
                      <select
                        value={area.status}
                        onChange={(e) => {
                          const copy = [...draft.explorationAreas];
                          copy[idx] = { ...area, status: e.target.value as ExplorationStatus };
                          setDraft({ ...draft, explorationAreas: copy });
                        }}
                        className={inputClass}
                      >
                        <option value="Curious">Curious</option>
                        <option value="Exploring">Exploring</option>
                        <option value="Learning">Learning</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={area.note}
                      onChange={(e) => {
                        const copy = [...draft.explorationAreas];
                        copy[idx] = { ...area, note: e.target.value };
                        setDraft({ ...draft, explorationAreas: copy });
                      }}
                      className={inputClass}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'journey' && (
            <div className="space-y-5">
              <div className="space-y-3">
                <p className="text-xs font-mono-index uppercase tracking-wider text-[#475569]">
                  Education Entries
                </p>
                {draft.education.map((edu, idx) => (
                  <div
                    key={edu.id}
                    className="p-4 bg-white border border-[#0E1117]/12 grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    <Field label="Title">
                      <input
                        type="text"
                        value={edu.title}
                        onChange={(e) => {
                          const copy = [...draft.education];
                          copy[idx] = { ...edu, title: e.target.value };
                          setDraft({ ...draft, education: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Detail">
                      <input
                        type="text"
                        value={edu.detail}
                        onChange={(e) => {
                          const copy = [...draft.education];
                          copy[idx] = { ...edu, detail: e.target.value };
                          setDraft({ ...draft, education: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Meta / Result">
                      <input
                        type="text"
                        value={edu.meta}
                        onChange={(e) => {
                          const copy = [...draft.education];
                          copy[idx] = { ...edu, meta: e.target.value };
                          setDraft({ ...draft, education: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Status">
                      <select
                        value={edu.status}
                        onChange={(e) => {
                          const copy = [...draft.education];
                          copy[idx] = {
                            ...edu,
                            status: e.target.value as 'Currently pursuing' | 'Completed',
                          };
                          setDraft({ ...draft, education: copy });
                        }}
                        className={inputClass}
                      >
                        <option value="Currently pursuing">Currently pursuing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </Field>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <p className="text-xs font-mono-index uppercase tracking-wider text-[#475569]">
                  Training Entries
                </p>
                {draft.training.map((tr, idx) => (
                  <div
                    key={tr.id}
                    className="p-4 bg-white border border-[#0E1117]/12 space-y-3"
                  >
                    <Field label="Program Title">
                      <input
                        type="text"
                        value={tr.title}
                        onChange={(e) => {
                          const copy = [...draft.training];
                          copy[idx] = { ...tr, title: e.target.value };
                          setDraft({ ...draft, training: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Description">
                      <textarea
                        rows={2}
                        value={tr.description}
                        onChange={(e) => {
                          const copy = [...draft.training];
                          copy[idx] = { ...tr, description: e.target.value };
                          setDraft({ ...draft, training: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Platforms Explored (comma-separated)">
                      <input
                        type="text"
                        value={tr.platformsExplored.join(', ')}
                        onChange={(e) => {
                          const copy = [...draft.training];
                          copy[idx] = {
                            ...tr,
                            platformsExplored: e.target.value
                              .split(',')
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setDraft({ ...draft, training: copy });
                        }}
                        className={inputClass}
                      />
                    </Field>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="sticky bottom-0 -mx-6 -mb-6 px-6 py-4 bg-[#EAEFF5] border-t border-[#0E1117]/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#DC2626] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset to Default</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#475569] hover:text-[#0E1117] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-medium bg-[#2E6BFF] text-white hover:bg-[#417AFF] transition-colors cursor-pointer"
              >
                {savedToast ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    <span>Saved</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-[#0E1117]/16 text-[#0E1117] placeholder:text-[#64748B]/70 focus:outline-none focus:border-[#2E6BFF] transition-colors';

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block space-y-1">
    <span className="text-[11px] font-medium text-[#475569] block">{label}</span>
    {children}
  </label>
);
