import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GraduationCap, Award, Mail, Phone, MapPin, Github, Linkedin, Copy, Check, FileText, Send, UserCheck } from 'lucide-react';

export const AcademicsAndContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="academics" className="py-16 md:py-24 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Academic Credentials & Honors (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="max-w-xl pb-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
                Academic Background & Honors
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                Formal education in Intelligent Systems Engineering with continuous top-tier academic distinctions.
              </p>
            </div>

            {/* Degree Card */}
            <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 space-y-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-sky-400 font-medium px-2 py-0.5 rounded bg-sky-950/60 border border-sky-800/60">
                  Bachelor's Degree
                </span>
                <span className="font-mono text-slate-400">
                  Exp. July 2027
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100">
                  {PERSONAL_INFO.degree.title}
                </h3>
                <div className="text-xs text-slate-300 mt-0.5">
                  {PERSONAL_INFO.degree.institution}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Cumulative GPA</div>
                  <div className="text-xl font-bold font-mono text-emerald-400 tabular-nums">
                    {PERSONAL_INFO.degree.cgpa}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 font-mono">Academic Honor</div>
                  <div className="text-xs font-semibold text-sky-300">
                    {PERSONAL_INFO.degree.honors}
                  </div>
                </div>
              </div>
            </div>

            {/* Diploma Card */}
            <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 space-y-3 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-mono text-slate-400 font-medium px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                  Diploma
                </span>
                <span className="font-mono text-slate-400">
                  Graduated: {PERSONAL_INFO.diploma.gradDate}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-slate-100">
                  {PERSONAL_INFO.diploma.title}
                </h3>
                <div className="text-xs text-slate-300 mt-0.5">
                  {PERSONAL_INFO.diploma.institution}
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-[11px] text-slate-400 font-mono">Graduation GPA</div>
                  <div className="text-xl font-bold font-mono text-slate-200 tabular-nums">
                    {PERSONAL_INFO.diploma.cgpa}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[11px] text-slate-400 font-mono">Academic Honor</div>
                  <div className="text-xs font-semibold text-emerald-300">
                    {PERSONAL_INFO.diploma.honors}
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Reference */}
            <div className="rounded-lg border border-slate-800/80 bg-slate-950/40 p-4 text-xs space-y-1.5">
              <div className="flex items-center gap-2 text-slate-300 font-semibold">
                <UserCheck className="h-4 w-4 text-sky-400" />
                <span>Academic Reference</span>
              </div>
              <div className="text-slate-200 font-medium">
                Jasmin Ilyani Binti Ahmad
              </div>
              <div className="text-slate-400">
                Academic Advisor & Senior Lecturer, UiTM Sungai Petani
              </div>
              <div className="font-mono text-[11px] text-sky-400">
                jasmin464@uitm.edu.my
              </div>
            </div>
          </div>

          {/* Right: Internship Fast-Track & Contact (6 Cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="max-w-xl pb-2">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
                Recruiter Direct Fast-Track
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 mt-1.5 leading-relaxed">
                Currently open for AI/ML engineering internship interviews and discussions for 2027 intake.
              </p>
            </div>

            <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 sm:p-8 space-y-6">
              {/* Internship Window Callout */}
              <div className="rounded-lg border border-emerald-900/50 bg-emerald-950/20 p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Official Degree Internship Period
                </div>
                <div className="text-xl sm:text-2xl font-bold text-slate-100 font-mono">
                  15 March 2027 – 18 June 2027
                </div>
                <div className="text-xs text-slate-400">
                  Full-time industrial attachment requirement (14 Weeks). Open to on-site in Kuala Lumpur/Selangor or remote/hybrid arrangements.
                </div>
              </div>

              {/* Direct Contact Matrix */}
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-sky-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">Personal Email</div>
                      <div className="text-xs sm:text-sm font-mono text-slate-200">{PERSONAL_INFO.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="px-3 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">University Student Email</div>
                      <div className="text-xs sm:text-sm font-mono text-slate-200">{PERSONAL_INFO.altEmail}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-emerald-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">Mobile / WhatsApp</div>
                      <div className="text-xs sm:text-sm font-mono text-slate-200">{PERSONAL_INFO.phone}</div>
                    </div>
                  </div>
                  <a
                    href={`https://wa.me/601125743013`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    Chat
                  </a>
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3">
                    <Github className="h-4 w-4 text-slate-400" />
                    <div>
                      <div className="text-[11px] text-slate-400 font-mono">GitHub Repositories</div>
                      <div className="text-xs sm:text-sm font-mono text-slate-200">github.com/RizFie</div>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    Visit
                  </a>
                </div>
              </div>

              {/* Instant Action Row */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=AI%20Engineering%20Internship%20Inquiry%20-%20Hariz%20Rafie`}
                  className="flex-1 flex items-center justify-center gap-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white py-2.5 text-xs font-semibold transition-all shadow-sm"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send Direct Email</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 py-2.5 px-4 text-xs font-semibold transition-all"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 text-slate-400" />}
                  <span>{copied ? 'Email Copied!' : 'Copy Email Address'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
