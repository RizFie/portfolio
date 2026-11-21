import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MapPin, Github, Copy, Check, Send, UserCheck, Calendar } from 'lucide-react';

export const AcademicsAndContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="academics" className="py-20 md:py-28 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left: Academic Credentials & Honors (6 Cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="max-w-xl space-y-2 pb-2 border-b border-slate-800">
              <h2 className="text-3xl font-bold tracking-tight text-slate-50">
                Academic Background & Honors
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Formal education in Intelligent Systems Engineering with continuous top-tier academic standing.
              </p>
            </div>

            {/* Degree Card */}
            <div className="rounded-2xl border border-slate-800 bg-[#0d121c] p-7 space-y-4 hover:border-slate-700 transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-sky-400 px-3 py-1 rounded-full bg-sky-950/60 border border-sky-800/60">
                  Bachelor's Degree
                </span>
                <span className="text-slate-400 font-medium">
                  Expected July 2027
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-100">
                  {PERSONAL_INFO.degree.title}
                </h3>
                <div className="text-sm text-slate-300 mt-1">
                  {PERSONAL_INFO.degree.institution}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Cumulative CGPA</div>
                  <div className="text-2xl font-bold text-emerald-400 tabular-nums mt-0.5">
                    {PERSONAL_INFO.degree.cgpa}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 font-medium">Academic Recognition</div>
                  <div className="text-sm font-semibold text-sky-300 mt-0.5">
                    {PERSONAL_INFO.degree.honors}
                  </div>
                </div>
              </div>
            </div>

            {/* Diploma Card */}
            <div className="rounded-2xl border border-slate-800 bg-[#0d121c] p-7 space-y-4 hover:border-slate-700 transition-colors shadow-sm">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-300 px-3 py-1 rounded-full bg-slate-900 border border-slate-800">
                  Diploma
                </span>
                <span className="text-slate-400 font-medium">
                  Graduated {PERSONAL_INFO.diploma.gradDate}
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-100">
                  {PERSONAL_INFO.diploma.title}
                </h3>
                <div className="text-sm text-slate-300 mt-1">
                  {PERSONAL_INFO.diploma.institution}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400 font-medium">Graduation CGPA</div>
                  <div className="text-2xl font-bold text-slate-100 tabular-nums mt-0.5">
                    {PERSONAL_INFO.diploma.cgpa}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-400 font-medium">Academic Award</div>
                  <div className="text-sm font-semibold text-emerald-300 mt-0.5">
                    {PERSONAL_INFO.diploma.honors}
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Reference */}
            <div className="rounded-xl border border-slate-800/80 bg-slate-950/50 p-5 text-xs space-y-2">
              <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
                <UserCheck className="h-4 w-4 text-sky-400" />
                <span>Academic Reference</span>
              </div>
              <div className="text-slate-100 font-bold text-sm">
                Jasmin Ilyani Binti Ahmad
              </div>
              <div className="text-slate-400">
                Academic Advisor & Senior Lecturer, UiTM Sungai Petani
              </div>
              <div className="text-sky-400 font-medium">
                jasmin464@uitm.edu.my
              </div>
            </div>
          </div>

          {/* Right: Internship Fast-Track & Contact (6 Cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div className="max-w-xl space-y-2 pb-2 border-b border-slate-800">
              <h2 className="text-3xl font-bold tracking-tight text-slate-50">
                Direct Recruiter Contact
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Currently open for AI/ML engineering internship interviews and discussions for 2027 intake.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0d121c] p-8 space-y-7 shadow-lg">
              
              {/* Internship Window Callout */}
              <div className="rounded-xl border border-emerald-900/60 bg-emerald-950/25 p-5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  Degree Industrial Training Period
                </div>
                <div className="text-2xl font-bold text-slate-100">
                  {PERSONAL_INFO.internshipWindow}
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  Full-time 14-week attachment. Available for on-site placement in Kuala Lumpur, Selangor, or hybrid/remote arrangements.
                </div>
              </div>

              {/* Direct Contact Matrix */}
              <div className="space-y-3.5">
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-5 w-5 text-sky-400" />
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Personal Email</div>
                      <div className="text-sm font-semibold text-slate-200">{PERSONAL_INFO.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={copyEmail}
                    className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <Mail className="h-5 w-5 text-slate-400" />
                    <div>
                      <div className="text-xs text-slate-400 font-medium">University Email</div>
                      <div className="text-sm font-semibold text-slate-200">{PERSONAL_INFO.altEmail}</div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <Phone className="h-5 w-5 text-emerald-400" />
                    <div>
                      <div className="text-xs text-slate-400 font-medium">Mobile / WhatsApp</div>
                      <div className="text-sm font-semibold text-slate-200">{PERSONAL_INFO.phone}</div>
                    </div>
                  </div>
                  <a
                    href="https://wa.me/601125743013"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    Message
                  </a>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <Github className="h-5 w-5 text-slate-400" />
                    <div>
                      <div className="text-xs text-slate-400 font-medium">GitHub Profile</div>
                      <div className="text-sm font-semibold text-slate-200">github.com/RizFie</div>
                    </div>
                  </div>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 text-xs font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors"
                  >
                    Visit
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=AI%20Engineering%20Internship%20Inquiry%20-%20Hariz%20Rafie`}
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white py-3 text-xs font-semibold transition-all shadow-sm"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Direct Email</span>
                </a>

                <button
                  onClick={copyEmail}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 py-3 px-5 text-xs font-semibold transition-all"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-slate-400" />}
                  <span>{copied ? 'Email Copied' : 'Copy Email Address'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
