import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data/portfolioData';
import { ExternalLink, Github, Lock, ChevronRight, Layers, ArrowUpRight, Cpu, Sparkles } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [filter, setFilter] = useState<string>('All');

  const categories = ['All', 'Bioinformatics & DL', 'Local Agentic AI', 'Edge & Computer Vision', 'Enterprise & NLP'];

  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-16 md:py-24 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header - Clean heading without banned kickers */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
              Engineered Systems & Research Projects
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">
              Real-world implementations spanning transformer fine-tuning, resource-constrained agentic inference, edge microcontroller ML, and production full-stack platforms.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-slate-900 border border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                  filter === cat
                    ? 'bg-slate-800 text-sky-400 shadow-sm border border-slate-700/60'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects List - Asymmetric, Varied Hierarchy */}
        <div className="mt-10 space-y-8">
          {filteredProjects.map((project, idx) => {
            const isTopFeatured = project.id === 'eleuthia' || project.id === 'athena';

            return (
              <div
                key={project.id}
                className={`rounded-xl border transition-all ${
                  isTopFeatured
                    ? 'border-slate-700/90 bg-[#0d121c] p-6 sm:p-8 shadow-xl hover:border-slate-600'
                    : 'border-slate-800 bg-[#0c1017] p-6 hover:border-slate-700'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column: Metadata, Problem & Narrative (7 Cols) */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono text-sky-400 px-2 py-0.5 rounded bg-sky-950/60 border border-sky-800/60">
                        {project.category}
                      </span>
                      <span className="font-mono text-slate-400">
                        {project.timeline}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400">
                        {project.context}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
                        {project.title}
                        {project.featured && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                            Core Research
                          </span>
                        )}
                      </h3>
                      <p className="text-sm font-medium text-slate-300 mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {project.problem}
                    </p>

                    {/* Architecture Highlights */}
                    <div className="space-y-1.5 pt-1">
                      {project.architecture.slice(0, 2).map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                          <span className="text-sky-400 font-mono font-bold">›</span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.tags.map((t, i) => (
                        <span
                          key={i}
                          className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column: Metrics, Status & Actions (5 Cols) */}
                  <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-5 lg:pl-6 lg:border-l border-slate-800/80">
                    {/* Metrics Grid */}
                    <div className="grid grid-cols-2 gap-2.5">
                      {project.metrics.map((m, i) => (
                        <div key={i} className="rounded-lg bg-slate-950/80 border border-slate-800/90 p-3">
                          <div className="text-[11px] text-slate-400">{m.label}</div>
                          <div className="text-sm sm:text-base font-bold font-mono text-slate-200 mt-0.5 tabular-nums">
                            {m.value}
                          </div>
                          {m.detail && (
                            <div className="text-[10px] text-slate-500 font-mono truncate mt-0.5">
                              {m.detail}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Access / IP Notice */}
                    {project.isPrivate ? (
                      <div className="rounded-lg bg-amber-950/20 border border-amber-900/40 p-2.5 text-[11px] text-amber-300/90 flex items-start gap-2">
                        <Lock className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-400" />
                        <span>{project.privateReason}</span>
                      </div>
                    ) : (
                      <div className="text-[11px] font-mono text-slate-400">
                        Open source implementation on GitHub
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center gap-3 pt-2">
                      <button
                        onClick={() => onSelectProject(project)}
                        className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 px-4 py-2 text-xs font-semibold transition-all border border-slate-700/80 shadow-sm"
                      >
                        <span>Deep Dive Architecture</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>

                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:text-white hover:border-slate-700 transition-colors"
                          aria-label="View on GitHub"
                        >
                          <Github className="h-4 w-4" />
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
