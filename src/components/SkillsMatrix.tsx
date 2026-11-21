import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { Cpu, Dna, Layers, Terminal, Check } from 'lucide-react';

export const SkillsMatrix: React.FC = () => {
  const getCategoryIcon = (idx: number) => {
    switch (idx) {
      case 0:
        return <Dna className="h-5 w-5 text-sky-400" />;
      case 1:
        return <Cpu className="h-5 w-5 text-amber-400" />;
      case 2:
        return <Layers className="h-5 w-5 text-emerald-400" />;
      default:
        return <Terminal className="h-5 w-5 text-slate-300" />;
    }
  };

  return (
    <section id="skills" className="py-20 md:py-28 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 pb-10 border-b border-slate-800">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50">
            Technical Competencies & Stack
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Hands-on technical proficiency across deep learning model fine-tuning, physical hardware telemetry, typed full-stack interfaces, and scientific workflows.
          </p>
        </div>

        {/* Categories Grid - Generous Spacing */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {SKILL_CATEGORIES.map((cat, idx) => (
            <div
              key={cat.category}
              className="rounded-2xl border border-slate-800 bg-[#0d121c] p-8 shadow-sm hover:border-slate-700 transition-all space-y-6"
            >
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-800">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 border border-slate-800">
                  {getCategoryIcon(idx)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-100">
                    {cat.category}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {cat.description}
                  </p>
                </div>
              </div>

              {/* Clean Sans Skill Chips */}
              <div className="flex flex-wrap gap-2.5">
                {cat.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-700 hover:text-white transition-colors"
                  >
                    <Check className="h-3.5 w-3.5 text-sky-400" />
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
