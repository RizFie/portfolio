import React, { useEffect } from 'react';
import { Project, LightboxImage } from '../types';
import { getAssetUrl } from '../utils/assets';
import { X, ExternalLink, Github, Lock, CheckCircle2, Maximize2 } from 'lucide-react';
import { SiHuggingface } from 'react-icons/si';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onPreviewImage?: (img: LightboxImage) => void;
  disableEscape?: boolean;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onPreviewImage,
  disableEscape = false,
}) => {
  useEffect(() => {
    if (!project || disableEscape) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, disableEscape, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-700 bg-[#0d121c] p-6 sm:p-10 text-slate-100 shadow-2xl space-y-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-6 right-6 h-9 w-9 rounded-xl border border-slate-700 bg-slate-900 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-600 transition-colors"
          aria-label="Close modal"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="space-y-3 pr-10">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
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

          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            {project.title}
          </h2>

          <p className="text-base text-slate-300 font-medium leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Full-Width Project Screenshot */}
        {project.image && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() =>
                onPreviewImage?.({
                  src: getAssetUrl(project.image!),
                  alt: project.imageAlt || `${project.title} screenshot`,
                  caption: project.imageCaption,
                })
              }
              className={`group relative block w-full rounded-xl overflow-hidden border border-slate-700/80 text-left focus-visible:outline-2 focus-visible:outline-sky-400 ${
                project.imageTheme === 'light' ? 'bg-slate-100' : 'bg-[#0c0c0c]'
              }`}
              title="Click to inspect full resolution"
            >
              <img
                src={getAssetUrl(project.image)}
                alt={project.imageAlt || `${project.title} screenshot`}
                className="w-full max-h-80 object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 border border-slate-700/80 px-2.5 py-1 text-xs font-medium text-slate-200 backdrop-blur-sm">
                <Maximize2 className="h-3.5 w-3.5 text-sky-400" />
                Inspect Full Resolution
              </span>
            </button>
            {project.imageCaption && (
              <p className="text-xs text-slate-400 px-1">
                {project.imageCaption}
              </p>
            )}
          </div>
        )}

        {/* Key Benchmark Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-slate-800">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-1">
              <div className="text-xs text-slate-400 font-medium">{m.label}</div>
              <div className="text-lg font-bold text-slate-100 tabular-nums">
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

        {/* Problem & Objective */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Problem Formulation & Engineering Challenge
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-5 rounded-xl border border-slate-800/80">
            {project.problem}
          </p>
        </div>

        {/* Technical Architecture & Pipeline */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            System Architecture & Pipeline Implementation
          </h3>
          <div className="space-y-3">
            {project.architecture.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3.5 text-sm text-slate-200">
                <CheckCircle2 className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Trade-Offs & Decisions */}
        {project.keyDecisions && project.keyDecisions.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Key Engineering Trade-Offs & Architectural Decisions
            </h3>
            <div className="space-y-3">
              {project.keyDecisions.map((dec, idx) => (
                <div key={idx} className="rounded-xl bg-slate-950/60 border border-slate-800/90 p-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {dec}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Tags */}
        <div className="pt-4 border-t border-slate-800 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Technology Stack & Frameworks
          </div>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs font-medium px-3 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Access / Repository Status */}
        <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            {project.isPrivate ? (
              <span className="flex items-center gap-2 text-amber-400 font-medium">
                <Lock className="h-4 w-4 shrink-0" />
                <span>{project.privateReason}</span>
              </span>
            ) : (
              <span className="text-slate-400">
                Open source repository available on GitHub
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.extraLinks?.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:border-slate-600 transition-colors"
              >
                <Github className="h-4 w-4" />
                <span>{link.label}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ))}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:border-slate-600 transition-colors"
              >
                {project.githubUrl.includes('huggingface') ? (
                  <>
                    <SiHuggingface className="h-4 w-4 text-amber-300" />
                    <span>Hugging Face</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </>
                )}
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl bg-slate-800 hover:bg-slate-700 px-5 py-2 text-xs font-semibold text-slate-200 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
