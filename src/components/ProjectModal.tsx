import React from 'react';
import { Project } from '../types';
import { X, ExternalLink, Github, Lock, CheckCircle2, Cpu, Database, Activity, ShieldCheck } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-xl border border-slate-700 bg-[#0d121c] p-6 sm:p-8 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 h-8 w-8 rounded-lg border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2 pr-10">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono text-sky-400 font-medium px-2 py-0.5 rounded bg-sky-950/60 border border-sky-800/60">
              {project.category}
            </span>
            <span className="text-slate-400 font-mono">
              {project.timeline}
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-400">
              {project.context}
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100">
            {project.title}
          </h2>

          <p className="text-sm text-slate-300 font-medium leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Empirical Metrics Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6 pt-4 border-t border-slate-800">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="rounded-lg bg-slate-950/70 border border-slate-800 p-3">
              <div className="text-[11px] text-slate-400">{m.label}</div>
              <div className="text-base font-bold font-mono text-slate-100 mt-0.5 tabular-nums">
                {m.value}
              </div>
              {m.detail && (
                <div className="text-[10px] text-slate-500 truncate mt-0.5 font-mono">
                  {m.detail}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Problem & Objective */}
        <div className="space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            Problem Formulation & Engineering Challenge
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-900/40 p-4 rounded-lg border border-slate-800/80">
            {project.problem}
          </p>
        </div>

        {/* Technical Architecture & Pipeline */}
        <div className="mt-6 space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            System Architecture & Pipeline Implementation
          </h3>
          <div className="space-y-2.5">
            {project.architecture.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200">
                <CheckCircle2 className="h-4 w-4 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Trade-Offs & Decisions */}
        {project.keyDecisions && project.keyDecisions.length > 0 && (
          <div className="mt-6 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
              Key Engineering Trade-Offs & Architectural Decisions
            </h3>
            <div className="space-y-2">
              {project.keyDecisions.map((dec, idx) => (
                <div key={idx} className="rounded-lg bg-slate-950/60 border border-slate-800/90 p-3 text-xs text-slate-300 leading-relaxed">
                  {dec}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="mt-6 pt-5 border-t border-slate-800">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
            Technology Stack & Frameworks
          </div>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="font-mono text-xs px-2.5 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Access / Repository Status */}
        <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            {project.isPrivate ? (
              <span className="flex items-center gap-1.5 text-amber-400 font-mono">
                <Lock className="h-3.5 w-3.5" />
                {project.privateReason}
              </span>
            ) : (
              <span className="text-slate-400 font-mono">
                Public repository under RizFie on GitHub
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:text-white hover:border-slate-600 transition-colors"
              >
                <Github className="h-3.5 w-3.5" />
                <span>View on GitHub</span>
                <ExternalLink className="h-3 w-3 text-slate-400" />
              </a>
            )}
            <button
              onClick={onClose}
              className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-1.5 text-xs font-medium text-slate-200 transition-colors"
            >
              Close Breakdown
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
