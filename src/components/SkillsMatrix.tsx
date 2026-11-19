import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Dna, Layers, Terminal, Sparkles, Check } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const getCategoryIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Dna className="h-4 w-4 text-sky-400" />;
      case 1:
        return <Cpu className="h-4 w-4 text-amber-400" />;
      case 2:
        return <Layers className="h-4 w-4 text-emerald-400" />;
      default:
        return <Terminal className="h-4 w-4 text-slate-300" />;
    }
  };

  return (
    <section id="skills" className="py-16 md:py-24 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
            Technical Competencies & Engineering Stack
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">
            Hands-on proficiency verified across deep learning model fine-tuning, hardware telemetry, typed full-stack interfaces, and reproducible scientific workflows.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.category}
              className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 shadow-sm hover:border-slate-700 transition-colors"
            >
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-800/80">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 border border-slate-800">
                  {getCategoryIcon(idx)}
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-100">
                    {cat.category}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {cat.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-1.5 rounded-lg border border-slate-800/90 bg-slate-950/60 px-3 py-1.5 text-xs text-slate-200 font-mono hover:border-slate-700 transition-colors"
                  >
                    <Check className="h-3 w-3 text-sky-400" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
