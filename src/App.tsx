/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { initialPortfolioData, PortfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Tools } from './components/Tools';
import { EducationTraining } from './components/EducationTraining';
import { Journey } from './components/Journey';
import { CvSection } from './components/CvSection';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CvModal } from './components/CvModal';
import { EditModal } from './components/EditModal';

const STORAGE_KEY = 'nisha_bhatt_portfolio_data_v1';

export default function App() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback on JSON parse error
    }
    return initialPortfolioData;
  });

  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleSaveData = (newData: PortfolioData) => {
    setPortfolioData(newData);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    } catch {
      // Ignore storage errors
    }
  };

  const handleResetData = () => {
    setPortfolioData(initialPortfolioData);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#090B12] text-[#F4F5FA] relative selection:bg-[#176BFF]/30 selection:text-white flex flex-col font-sans">
      {/* Top Navigation */}
      <Navbar
        name={portfolioData.personal.name}
        onOpenCv={() => setIsCvModalOpen(true)}
        onOpenEditor={() => setIsEditModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* 1. Hero */}
        <Hero
          data={portfolioData.personal}
          onOpenCv={() => setIsCvModalOpen(true)}
        />

        {/* 2. About Me */}
        <About personal={portfolioData.personal} />

        {/* 3. My Skills */}
        <Skills skills={portfolioData.skills} />

        {/* 4. My Projects */}
        <Projects projects={portfolioData.projects} />

        {/* 5. My Tools */}
        <Tools tools={portfolioData.tools} />

        {/* 6 & 7. Education & Training */}
        <EducationTraining
          education={portfolioData.education}
          training={portfolioData.training}
        />

        {/* 8. My Journey */}
        <Journey timeline={portfolioData.timeline} />

        {/* 9. My CV */}
        <CvSection
          data={portfolioData}
          onOpenModal={() => setIsCvModalOpen(true)}
        />

        {/* 10. Contact */}
        <Contact personal={portfolioData.personal} />
      </main>

      {/* 11. Footer */}
      <Footer
        personal={portfolioData.personal}
        onOpenCv={() => setIsCvModalOpen(true)}
        onOpenEditor={() => setIsEditModalOpen(true)}
      />

      {/* Modals */}
      <CvModal
        data={portfolioData}
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />

      <EditModal
        data={portfolioData}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveData}
        onReset={handleResetData}
      />
    </div>
  );
}
