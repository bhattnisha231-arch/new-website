/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { initialPortfolioData, PortfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Exploring } from './components/Exploring';
import { SkillsTools } from './components/SkillsTools';
import { Journey } from './components/Journey';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { EditModal, EditorTab } from './components/EditModal';

const STORAGE_KEY = 'nisha_bhatt_studio_v4';

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore corrupt storage
    }
    return initialPortfolioData;
  });

  const [editorState, setEditorState] = useState<{
    open: boolean;
    tab: EditorTab;
    focusProjectId?: string;
  }>({
    open: false,
    tab: 'profile',
  });

  const openEditor = (tab: EditorTab = 'profile', focusProjectId?: string) => {
    setEditorState({ open: true, tab, focusProjectId });
  };

  const closeEditor = () => {
    setEditorState((prev) => ({ ...prev, open: false, focusProjectId: undefined }));
  };

  const handleSave = (updated: PortfolioData) => {
    setPortfolioData(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }
  };

  const handleReset = () => {
    setPortfolioData(initialPortfolioData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const activeExperimentCount = portfolioData.projects.filter((p) => !p.isFutureSlot).length;
  const seeResultText =
    portfolioData.education
      .find((e) => e.meta.includes('%'))
      ?.meta.match(/[\d.]+%/)?.[0] || '95.75%';

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0A0D13] text-[#F7F8FA] flex flex-col font-sans">
        <Navbar
          name={portfolioData.personal.name}
          onOpenEditor={() => openEditor('profile')}
        />

        <main className="flex-1">
          <Hero
            personal={portfolioData.personal}
            experimentCount={activeExperimentCount}
            seeResult={seeResultText}
          />

          <About personal={portfolioData.personal} />

          <Projects
            projects={portfolioData.projects}
            onEditProject={(projectId) => openEditor('projects', projectId)}
          />

          <Exploring
            note={portfolioData.explorationNote}
            areas={portfolioData.explorationAreas}
            onManage={() => openEditor('exploring')}
          />

          <SkillsTools groups={portfolioData.skillGroups} />

          <Journey
            education={portfolioData.education}
            training={portfolioData.training}
          />

          <Contact personal={portfolioData.personal} />
        </main>

        <Footer
          personal={portfolioData.personal}
          onOpenEditor={() => openEditor('profile')}
        />

        <EditModal
          data={portfolioData}
          isOpen={editorState.open}
          initialTab={editorState.tab}
          focusProjectId={editorState.focusProjectId}
          onClose={closeEditor}
          onSave={handleSave}
          onReset={handleReset}
        />
      </div>
    </MotionConfig>
  );
}
