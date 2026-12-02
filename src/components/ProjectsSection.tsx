import React, { useState } from 'react';
import { Project, LightboxImage } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';
import { Github, ChevronRight, Lock, Maximize2 } from 'lucide-react';
import { SiHuggingface } from "react-icons/si";

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
  onPreviewImage: (img: LightboxImage) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject, onPreviewImage }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = [
    'All',
    'Bioinformatics & DL',
    'Local Agentic AI',
    'Edge & Computer Vision',
    'Enterprise & NLP'
  ];

  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 md:py-28 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header - Decluttered & Spacious */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-10 border-b border-slate-800">
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50">
              Featured Engineering Projects
            </h2>
            <p className="text-base text-slate-300 leading-relaxed">
              Real-world systems spanning deep learning protein language models, offline agentic LLMs on consumer hardware, and edge predictive telemetry.
            </p>
          </div>

          {/* Filter Pills - Clean Sans & Spacious */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-slate-900 border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                  filter === cat
                    ? 'bg-slate-800 text-sky-400 shadow-sm border border-slate-700/70'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List - Clean, Spacious & Editorial */}
        <div className="mt-14 space-y-12">
          {filteredProjects.map((project) => {
            const isFeatured = project.featured;

            return (
              <div
                key={project.id}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isFeatured
                    ? 'border-slate-700/80 bg-[#0d121c]/90 backdrop-blur-sm p-8 sm:p-10 shadow-xl hover:border-slate-600'
                    : 'border-slate-800 bg-[#0c1017]/90 backdrop-blur-sm p-8 hover:border-slate-700'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${
                    isFeatured ? 'via-sky-400/25' : 'via-slate-500/20'
                  }`}
                />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  
                  {/* Left Column: Context, Problem & Description (7 Cols) */}
                  <div className="lg:col-span-7 space-y-5">
                    
                    {/* Meta Row - Clean sans text */}
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <span className="font-semibold text-sky-400 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60">
                        {project.category}
                      </span>
                      <span className="text-slate-400">
                        {project.timeline}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">
                        {project.context}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight flex items-center gap-3">
                        {project.title}
                        {project.featured && (
                          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                            Core Research
                          </span>
                        )}
                      </h3>
                      <p className="text-base text-slate-300 font-medium mt-1.5 leading-relaxed">
                        {project.subtitle}
                      </p>
                    </div>

                    {/* Problem Narrative */}
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {project.problem}
                    </p>

                    {/* Tech Stack Chips - Clean Sans, Room to Breathe */}
                    <div className="pt-2">
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="text-xs font-medium px-3 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Visual Preview, Key Results & Direct Actions (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6 lg:pl-8 lg:border-l border-slate-800/80">

                    {project.image && (
                      <button
                        type="button"
                        onClick={() =>
                          onPreviewImage({
                            src: getAssetUrl(project.image!),
                            alt: project.imageAlt || `${project.title} screenshot`,
                            caption: project.imageCaption,
                          })
                        }
                        className={`group relative block w-full aspect-[16/8.5] rounded-xl overflow-hidden border border-slate-700/80 text-left focus-visible:outline-2 focus-visible:outline-sky-400 ${
                          project.imageTheme === 'light' ? 'bg-slate-100' : 'bg-[#0c0c0c]'
                        }`}
                        title="Click to inspect full screenshot"
                      >
                        <img
                          src={getAssetUrl(project.image)}
                          alt={project.imageAlt || `${project.title} screenshot`}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-transparent px-3.5 py-2.5 flex items-center justify-between gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                          <span className="text-[11px] font-medium text-slate-100 truncate">
                            {project.imageCaption || `${project.title} Preview`}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0 rounded-md bg-slate-900/90 border border-slate-700 px-2 py-0.5 text-[10px] font-medium text-slate-200">
                            <Maximize2 className="h-3 w-3 text-sky-400" />
                            Inspect
                          </span>
                        </div>
                      </button>
                    )}

                    {/* Standout Impact Metric Strip - Clean & Uncluttered */}
                    <div className="space-y-4">
                      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                        Key Engineering Results
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {project.metrics.slice(0, 2).map((m, i) => (
                          <div
                            key={i}
                            className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-1"
                          >
                            <div className="text-xs text-slate-400 font-medium">
                              {m.label}
                            </div>
                            <div className="text-xl sm:text-2xl font-bold text-slate-100 tabular-nums">
                              {m.value}
                            </div>
                            {m.detail && (
                              <div className="text-xs text-slate-400 truncate">
                                {m.detail}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {project.metrics.length > 2 && (
                        <div className="text-xs text-slate-400 flex items-center justify-between px-1">
                          <span>Additional metrics:</span>
                          <span className="text-slate-300 font-medium">
                            {project.metrics.slice(2).map(m => `${m.label}: ${m.value}`).join(' • ')}
                          </span>
                        </div>
                      )}

                      {project.extraLinks && project.extraLinks.length > 0 && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {project.extraLinks.map((link, idx) => (
                            <a
                              key={idx}
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/80 hover:bg-slate-800 hover:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors"
                            >
                              <Github className="h-3.5 w-3.5 text-slate-400" />
                              <span>{link.label}</span>
                            </a>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Access / IP Disclaimer */}
                    {project.isPrivate ? (
                      <div className="rounded-xl bg-amber-950/20 border border-amber-900/40 p-3.5 text-xs text-amber-200/90 flex items-start gap-2.5">
                        <Lock className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
                        <span className="leading-relaxed">{project.privateReason}</span>
                      </div>
                    ) : (
                      <div className="text-xs text-slate-400">
                        Open source implementation available for review
                      </div>
                    )}

                    {/* Action Row */}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 px-5 py-3 text-xs font-semibold transition-all border border-slate-700 shadow-sm"
                      >
                        <span>View Architecture & Case Study</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                          title={project.githubUrl.includes('huggingface') ? 'View on Hugging Face' : 'View on GitHub'}
                        >
                          {project.githubUrl.includes('huggingface') ? (
                            <SiHuggingface className="h-4 w-4" />
                          ) : (
                            <Github className="h-4 w-4" />
                          )}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
