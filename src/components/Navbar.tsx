import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Github, Linkedin, Mail, FileText, Check, Menu, X, ExternalLink } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#0a0d12]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Left: Identity */}
        <div className="flex items-center gap-3">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 border border-slate-700/80 font-mono text-sm font-bold text-sky-400 group-hover:border-sky-500/50 transition-colors">
              HR
            </div>
            <div>
              <div className="font-semibold text-sm text-slate-100 group-hover:text-sky-300 transition-colors">
                Hariz Rafie
              </div>
              <div className="text-[11px] font-mono text-slate-400">
                AI & ML Engineer
              </div>
            </div>
          </a>

          {/* Active Internship Availability Badge */}
          <div className="hidden lg:flex items-center gap-2 rounded-full border border-emerald-900/60 bg-emerald-950/30 px-3 py-1 text-[11px] text-emerald-400">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium">Internship: 15 Mar – 18 Jun 2027</span>
          </div>
        </div>

        {/* Center: Navigation Links */}
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <a href="#workbenches" className="hover:text-sky-400 transition-colors">
            Interactive Workbenches
          </a>
          <a href="#projects" className="hover:text-sky-400 transition-colors">
            Featured Projects
          </a>
          <a href="#skills" className="hover:text-sky-400 transition-colors">
            Technical Stack
          </a>
          <a href="#experience" className="hover:text-sky-400 transition-colors">
            Experience & Leadership
          </a>
          <a href="#academics" className="hover:text-sky-400 transition-colors">
            Academics
          </a>
        </nav>

        {/* Right: Direct Actions */}
        <div className="hidden sm:flex items-center gap-2.5">
          <button
            onClick={copyEmail}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-700 hover:text-white transition-all"
            title="Click to copy email address"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-mono">Copied!</span>
              </>
            ) : (
              <>
                <Mail className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy Email</span>
              </>
            )}
          </button>

          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white transition-all"
            aria-label="GitHub Profile"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700 hover:text-white transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="flex md:hidden h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-[#0c1017] px-4 py-4 space-y-3">
          <div className="flex items-center gap-2 rounded-lg border border-emerald-900/60 bg-emerald-950/30 px-3 py-2 text-xs text-emerald-400 mb-3">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>Internship: 15 Mar – 18 Jun 2027</span>
          </div>
          <div className="flex flex-col space-y-2 text-sm text-slate-200">
            <a
              href="#workbenches"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-sky-400"
            >
              Interactive Workbenches
            </a>
            <a
              href="#projects"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-sky-400"
            >
              Featured Projects
            </a>
            <a
              href="#skills"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-sky-400"
            >
              Technical Stack
            </a>
            <a
              href="#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-sky-400"
            >
              Experience & Leadership
            </a>
            <a
              href="#academics"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 hover:text-sky-400"
            >
              Academics & Contact
            </a>
          </div>

          <div className="pt-3 border-t border-slate-800 flex items-center gap-3">
            <button
              onClick={copyEmail}
              className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-slate-800 bg-slate-900 py-2 text-xs font-medium text-slate-200"
            >
              <Mail className="h-4 w-4" />
              {copied ? 'Email Copied!' : 'Copy Email'}
            </button>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
