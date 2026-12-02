import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { getAssetUrl } from '../utils/assets';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-[#07090d]/90 backdrop-blur-sm py-12 text-slate-400 text-xs">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5 text-center md:text-left">
            <div className="hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 border border-slate-800 shadow-inner">
              <img
                src={getAssetUrl('logo-mark.png')}
                alt="Hariz Rafie Logo"
                className="h-7 w-7 object-contain"
              />
            </div>
            <div className="space-y-1">
              <div className="font-semibold text-slate-200">
                {PERSONAL_INFO.name}
              </div>
              <div className="text-slate-400 font-medium">
                Intelligent Systems Engineering • UiTM Kedah (CGPA: 3.86)
              </div>
              <div className="text-xs text-slate-500">
                Available for AI / ML Engineer Internship: 15 March 2027 – 18 June 2027
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="Email"
            >
              <Mail className="h-4 w-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 ml-2 px-2.5 py-1 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 transition-colors"
              title="Back to top"
            >
              <ArrowUp className="h-3 w-3" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div>
            Built with React 19, TypeScript, Tailwind CSS, & Vite. Designed with Impeccable craft standards.
          </div>
          <div>
            © {new Date().getFullYear()} Mohamad Hariz Rafie. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};
