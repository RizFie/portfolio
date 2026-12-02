import { useState } from 'react';
import { Project, LightboxImage } from './types';
import { Navbar } from './components/Navbar';
import { AmbientBackground } from './components/AmbientBackground';
import { HeroSection } from './components/HeroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsMatrix } from './components/SkillsMatrix';
import { ExperienceSection } from './components/ExperienceSection';
import { AcademicsAndContactSection } from './components/AcademicsAndContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ImageLightbox } from './components/ImageLightbox';

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  return (
    <div className="relative isolate min-h-screen bg-[#0a0d12] text-slate-100 flex flex-col font-sans selection:bg-slate-800 selection:text-sky-300">
      <AmbientBackground />

      {/* Sticky Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 flex-1">
        {/* Hero Section: Candidate Thesis, Credentials, First-Viewport Telemetry */}
        <HeroSection onPreviewImage={setLightboxImage} />

        {/* Deep Dive Case Studies & Projects */}
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onPreviewImage={setLightboxImage}
        />

        {/* Technical Competencies Matrix */}
        <SkillsMatrix />

        {/* Industry Experience & Leadership */}
        <ExperienceSection onPreviewImage={setLightboxImage} />

        {/* Academic Record & Recruiter Fast-Track Contact */}
        <AcademicsAndContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Project Architectural Breakdown Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPreviewImage={setLightboxImage}
        disableEscape={Boolean(lightboxImage)}
      />

      {/* Fullscreen Screenshot Lightbox */}
      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  );
}

export default App;
