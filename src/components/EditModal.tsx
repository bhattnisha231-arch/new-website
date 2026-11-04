import React, { useState } from 'react';
import { X, Save, RotateCcw, Check, Sparkles } from 'lucide-react';
import { PortfolioData, initialPortfolioData } from '../data/portfolioData';

interface EditModalProps {
  data: PortfolioData;
  isOpen: boolean;
  onClose: () => void;
  onSave: (newData: PortfolioData) => void;
  onReset: () => void;
}

export const EditModal: React.FC<EditModalProps> = ({ data, isOpen, onClose, onSave, onReset }) => {
  const [formData, setFormData] = useState<PortfolioData>(data);
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'socials'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 1000);
  };

  const handleReset = () => {
    if (window.confirm('Reset all portfolio details back to the verified initial template?')) {
      onReset();
      setFormData(initialPortfolioData);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#090B12] rounded-2xl border border-white/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#101522]">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-white font-display">
              Portfolio Content Customizer
            </span>
            <span className="text-xs font-mono text-[#9AA4B5]">
              (Live Editable)
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9AA4B5] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close editor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 px-6 py-3 bg-[#090B12] border-b border-white/10 text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'profile' ? 'bg-[#176BFF] text-white' : 'text-[#9AA4B5] hover:text-white'
            }`}
          >
            Personal & About
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('socials')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'socials' ? 'bg-[#176BFF] text-white' : 'text-[#9AA4B5] hover:text-white'
            }`}
          >
            Contact & Socials
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('projects')}
            className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
              activeTab === 'projects' ? 'bg-[#176BFF] text-white' : 'text-[#9AA4B5] hover:text-white'
            }`}
          >
            Projects
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSave} className="flex-1 overflow-y-auto p-6 space-y-5 text-[#F4F5FA]">
          {activeTab === 'profile' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#9AA4B5]">Full Name</label>
                  <input
                    type="text"
                    value={formData.personal.name}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personal: { ...formData.personal, name: e.target.value }
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-mono text-[#9AA4B5]">Location</label>
                  <input
                    type="text"
                    value={formData.personal.location}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        personal: { ...formData.personal, location: e.target.value }
                      })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">Headline (Hero Section)</label>
                <input
                  type="text"
                  value={formData.personal.headline}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, headline: e.target.value }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">Professional Identity</label>
                <input
                  type="text"
                  value={formData.personal.professionalIdentity}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, professionalIdentity: e.target.value }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">About Me (Bio)</label>
                <textarea
                  rows={4}
                  value={formData.personal.aboutText}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, aboutText: e.target.value }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">Career Objective</label>
                <textarea
                  rows={3}
                  value={formData.personal.careerObjective}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, careerObjective: e.target.value }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none resize-none"
                />
              </div>
            </>
          )}

          {activeTab === 'socials' && (
            <>
              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">Primary Email</label>
                <input
                  type="email"
                  value={formData.personal.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: { ...formData.personal, email: e.target.value }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">LinkedIn Profile URL</label>
                <input
                  type="url"
                  value={formData.personal.socials.linkedin}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: {
                        ...formData.personal,
                        socials: { ...formData.personal.socials, linkedin: e.target.value }
                      }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">GitHub Profile URL</label>
                <input
                  type="url"
                  value={formData.personal.socials.github}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: {
                        ...formData.personal,
                        socials: { ...formData.personal.socials, github: e.target.value }
                      }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-mono text-[#9AA4B5]">Instagram Profile URL</label>
                <input
                  type="url"
                  value={formData.personal.socials.instagram}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      personal: {
                        ...formData.personal,
                        socials: { ...formData.personal.socials, instagram: e.target.value }
                      }
                    })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#101522] border border-white/10 text-sm focus:border-[#176BFF] focus:outline-none"
                />
              </div>
            </>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-5">
              <p className="text-xs text-[#9AA4B5]">
                Edit titles and descriptions for your portfolio gallery items:
              </p>
              {formData.projects.map((proj, idx) => (
                <div key={proj.id} className="p-4 rounded-xl bg-[#101522] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-[#176BFF]">
                    <span>Item 0{idx + 1} ({proj.category})</span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#9AA4B5]">Title</label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => {
                        const newProjects = [...formData.projects];
                        newProjects[idx] = { ...proj, title: e.target.value };
                        setFormData({ ...formData, projects: newProjects });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#090B12] border border-white/10 text-xs focus:border-[#176BFF] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-mono text-[#9AA4B5]">Short Summary</label>
                    <input
                      type="text"
                      value={proj.summary}
                      onChange={(e) => {
                        const newProjects = [...formData.projects];
                        newProjects[idx] = { ...proj, summary: e.target.value };
                        setFormData({ ...formData, projects: newProjects });
                      }}
                      className="w-full px-3 py-1.5 rounded-lg bg-[#090B12] border border-white/10 text-xs focus:border-[#176BFF] focus:outline-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Footer Controls */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#9AA4B5] hover:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-[#9AA4B5] hover:text-white transition-colors cursor-pointer"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#176BFF] hover:bg-[#176BFF]/90 text-white text-xs font-semibold shadow-lg shadow-[#176BFF]/25 cursor-pointer active:scale-95"
              >
                {saveSuccess ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Saved!</span>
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
