import React from 'react';
import { WORK_EXPERIENCE, LEADERSHIP } from '../data/portfolioData';
import { LightboxImage } from '../types';
import { getAssetUrl } from '../utils/assets';
import { Briefcase, Users, CheckCircle2, Calendar, MapPin, Maximize2 } from 'lucide-react';

interface ExperienceSectionProps {
  onPreviewImage?: (img: LightboxImage) => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onPreviewImage }) => {
  return (
    <section id="experience" className="py-20 md:py-28 border-b border-slate-800/80 bg-slate-950/45">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl space-y-3 pb-10 border-b border-slate-800">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-50">
            Experience & Leadership
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Delivering deployed full-stack systems during industry internship, leading state-level technology festivals, and competing in national AI hackathons.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left: Work Experience (6 Cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800/60">
              <Briefcase className="h-5 w-5 text-sky-400" />
              <h3 className="text-xl font-bold text-slate-100">
                Industry Internship
              </h3>
            </div>

            {WORK_EXPERIENCE.map((exp, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-800 bg-[#0d121c]/90 backdrop-blur-sm p-8 space-y-6 hover:border-slate-700 transition-colors shadow-sm"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="font-semibold text-sky-400 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60">
                      {exp.type}
                    </span>
                    <span className="text-slate-400 flex items-center gap-1.5 font-medium">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.period}
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-slate-100 mt-2">
                    {exp.role}
                  </h4>
                  
                  <div className="text-sm text-slate-300 font-medium flex items-center gap-2 mt-1">
                    <span>{exp.organization}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 flex items-center gap-1 text-xs">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Achievements List */}
                <div className="space-y-3.5 pt-4 border-t border-slate-800">
                  {exp.achievements.map((ach, aIdx) => (
                    <div key={aIdx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{ach}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="pt-4 border-t border-slate-800 space-y-2">
                  <div className="text-xs font-medium text-slate-400">
                    Methods & Technologies Deployed:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-900 text-slate-300 border border-slate-800"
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
          <div className="lg:col-span-6 space-y-8">
            <div className="flex items-center gap-2.5 pb-2 border-b border-slate-800/60">
              <Users className="h-5 w-5 text-emerald-400" />
              <h3 className="text-xl font-bold text-slate-100">
                Leadership & Competitions
              </h3>
            </div>

            <div className="space-y-6">
              {LEADERSHIP.map((item, idx) => {
                const hasPhotos = Boolean(item.photos && item.photos.length > 0);

                return (
                  <div
                    key={idx}
                    className={`relative overflow-hidden rounded-2xl border p-7 space-y-4 transition-colors shadow-sm bg-[#0d121c]/90 backdrop-blur-sm ${
                      hasPhotos
                        ? 'border-emerald-900/50 hover:border-emerald-700/60'
                        : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {hasPhotos && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/35 to-transparent"
                      />
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-emerald-400 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-800/60">
                        {item.organization}
                      </span>
                      <span className="text-slate-400 font-medium">
                        {item.period}
                      </span>
                    </div>

                    <h4 className="text-lg font-bold text-slate-100">
                      {item.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>

                    {item.photos && item.photos.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                        {item.photos.map((photo, pIdx) => (
                          <button
                            key={pIdx}
                            type="button"
                            onClick={() =>
                              onPreviewImage?.({
                                src: getAssetUrl(photo.src),
                                alt: photo.alt,
                                caption: photo.caption,
                              })
                            }
                            className="group relative block w-full aspect-[16/10] rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 text-left focus-visible:outline-2 focus-visible:outline-emerald-400"
                            title="Click to inspect full photo"
                          >
                            <img
                              src={getAssetUrl(photo.src)}
                              alt={photo.alt}
                              loading="lazy"
                              decoding="async"
                              style={{ objectPosition: photo.objectPosition || 'center' }}
                              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/55 to-transparent px-3 py-2 flex items-center justify-between gap-2 opacity-90 group-hover:opacity-100 transition-opacity">
                              <span className="text-[11px] font-medium text-slate-100 truncate">
                                {photo.caption}
                              </span>
                              <span className="inline-flex items-center gap-1 shrink-0 rounded-md bg-slate-900/90 border border-slate-700 px-1.5 py-0.5 text-[10px] font-medium text-slate-200">
                                <Maximize2 className="h-2.5 w-2.5 text-emerald-400" />
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="space-y-2 pt-2 border-t border-slate-800/70">
                      {item.highlights.map((hl, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs text-slate-300">
                          <span className="text-emerald-400 font-bold">›</span>
                          <span>{hl}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
