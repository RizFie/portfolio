import React from 'react';
import { WORK_EXPERIENCE, LEADERSHIP } from '../data/portfolioData';
import { Briefcase, Users, Trophy, Award, CheckCircle2, Calendar, MapPin } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-b border-slate-800/80 bg-[#090c10]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-slate-800">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
            Industry Experience & Technical Leadership
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">
            Delivering deployed full-stack systems during industry internship, leading state-level technology festivals, and competing in national AI hackathons.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Work Experience (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-2">
              <Briefcase className="h-4 w-4 text-sky-400" />
              <h3 className="text-lg font-bold text-slate-100">
                Industry Internship Experience
              </h3>
            </div>

            {WORK_EXPERIENCE.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 space-y-4 hover:border-slate-700 transition-colors"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-sky-400 font-medium">
                      {exp.type}
                    </span>
                    <span className="font-mono text-slate-400 flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-100 mt-1">
                    {exp.role}
                  </h4>
                  <div className="text-xs text-slate-300 font-medium flex items-center gap-1.5 mt-0.5">
                    <span>{exp.organization}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-800">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t border-slate-800">
                  <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                    Stack & Methods Deployed:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="font-mono text-[10px] px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Leadership & Hackathons (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-2 pb-2">
              <Users className="h-4 w-4 text-emerald-400" />
              <h3 className="text-lg font-bold text-slate-100">
                Leadership, Festivals & Hackathons
              </h3>
            </div>

            <div className="space-y-4">
              {LEADERSHIP.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-slate-800 bg-[#0d121c] p-5 space-y-3 hover:border-slate-700 transition-colors"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-emerald-400 font-medium">
                      {item.organization}
                    </span>
                    <span className="font-mono text-slate-400">
                      {item.period}
                    </span>
                  </div>

                  <h4 className="text-base font-bold text-slate-100">
                    {item.title}
                  </h4>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {item.highlights.map((hl, hIdx) => (
                      <div key={hIdx} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-emerald-400 font-mono">›</span>
                        <span>{hl}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
