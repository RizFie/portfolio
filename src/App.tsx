import React, { useState } from 'react';
import { Project } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WorkbenchSection } from './components/WorkbenchSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceSection } from './components/ExperienceSection';
import { AcademicsAndContactSection } from './components/AcademicsAndContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="min-h-screen bg-[#0a0d12] text-slate-100 flex flex-col font-sans selection:bg-slate-800 selection:text-sky-300">
      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section: Candidate Thesis, Credentials, First-Viewport Telemetry */}
        <HeroSection />

        {/* Live Interactive Systems Workbenches */}
        <WorkbenchSection />

        {/* Deep Dive Case Studies & Projects */}
        <ProjectsSection onSelectProject={setSelectedProject} />

        {/* Technical Competencies Matrix */}
        <SkillsMatrix />

        {/* Industry Experience & Leadership */}
        <ExperienceSection />

        {/* Academic Record & Recruiter Fast-Track Contact */}
        <AcademicsAndContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Architectural Breakdown Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
