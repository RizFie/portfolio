import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Terminal, Dna, Cpu, ArrowDown, ExternalLink, Mail, Copy, Check, Sparkles, MapPin, Calendar, Award } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [activePreview, setActivePreview] = useState<'bio' | 'agent' | 'edge'>('bio');

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Thesis & Background (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Status & Internship Availability Pill */}
            <div className="inline-flex items-center gap-2 rounded-md border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
              <span className="font-mono text-emerald-400">Internship Window:</span>
              <span className="font-medium text-slate-200">15 March 2027 – 18 June 2027</span>
            </div>

            {/* Main Headline - No gradient text, pure typographical power */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-50 leading-[1.12]">
              AI & Machine Learning Systems Engineer
            </h1>

            {/* Candidate Narrative & Grounding */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Undergraduate in Intelligent Systems Engineering at Universiti Teknologi MARA (CGPA: 3.86 continuous Dean's List). Fine-tuning Protein Language Models (Meta ESM-2), engineering resource-constrained local agentic workflows (Qwen3 on 16GB CPU laptops), and deploying predictive edge telemetry.
            </p>

            {/* Academic Credential Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-3">
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-sky-400" />
                  Academic Merit
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1 font-mono">
                  CGPA 3.86 / 4.00
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  Continuous Dean's List
                </div>
              </div>

              <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-3">
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  Location
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1">
                  Raub / Kuala Lumpur
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Malaysia (Open to Hybrid)
                </div>
              </div>

              <div className="rounded-lg border border-slate-800/90 bg-slate-900/40 p-3">
                <div className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-emerald-400" />
                  Availability
                </div>
                <div className="text-sm font-semibold text-slate-100 mt-1 font-mono">
                  14 Weeks
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5">
                  Degree Industrial Training
                </div>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#workbenches"
                className="rounded-lg bg-sky-600 hover:bg-sky-500 text-white px-4 py-2.5 text-xs font-semibold transition-all shadow-sm flex items-center gap-2"
              >
                <span>Inspect Live Workbenches</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href="#projects"
                className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 px-4 py-2.5 text-xs font-semibold transition-all"
              >
                View Deep Dive Projects
              </a>

              <button
                onClick={copyEmail}
                className="rounded-lg border border-slate-800 bg-slate-950/60 hover:bg-slate-900 text-slate-300 px-3.5 py-2.5 text-xs font-mono transition-all flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">Copied {PERSONAL_INFO.email}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-slate-400" />
                    <span>{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: First-Viewport Interactive Telemetry Preview (5 Cols) */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-slate-800 bg-[#0c1017] p-5 shadow-2xl">
              {/* Telemetry Switcher Tabs */}
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                  <span className="font-mono text-xs text-slate-300">Model Telemetry & Traces</span>
                </div>
                <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-md border border-slate-800 text-[11px] font-mono">
                  <button
                    onClick={() => setActivePreview('bio')}
                    className={`px-2 py-0.5 rounded transition-all ${
                      activePreview === 'bio'
                        ? 'bg-slate-800 text-sky-400 font-medium'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    ESM-2
                  </button>
                  <button
                    onClick={() => setActivePreview('agent')}
                    className={`px-2 py-0.5 rounded transition-all ${
                      activePreview === 'agent'
                        ? 'bg-slate-800 text-emerald-400 font-medium'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Qwen3 4B
                  </button>
                  <button
                    onClick={() => setActivePreview('edge')}
                    className={`px-2 py-0.5 rounded transition-all ${
                      activePreview === 'edge'
                        ? 'bg-slate-800 text-amber-400 font-medium'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    ESP32
                  </button>
                </div>
              </div>

              {/* Dynamic Telemetry Display */}
              <div className="mt-4 font-mono text-xs space-y-3.5">
                {activePreview === 'bio' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Model: <strong className="text-slate-200 font-bold">Eleuthia-v3 (ESM-2 35M)</strong></span>
                      <span className="text-sky-400">AUC: 0.931 • Acc: 86.6%</span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/90 text-slate-300 space-y-2">
                      <div className="text-[11px] text-slate-400 flex justify-between">
                        <span>Input Format:</span>
                        <span className="text-sky-400 font-mono text-[10px]">&lt;cls&gt; wt mut &lt;eos&gt; [500 win] &lt;eos&gt;</span>
                      </div>
                      <div className="flex items-center justify-between font-bold text-slate-100">
                        <span>TP53 : Codon 175 (R → C)</span>
                        <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-800/60 text-red-300 text-[10px]">
                          PATHOGENIC (95.4%)
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60 flex justify-between">
                        <span>Focal Loss: <strong className="text-slate-200">α=0.25, γ=2.0</strong></span>
                        <span>MCC: <strong className="text-emerald-400">0.7150</strong></span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      Eleuthia-v3 explicit substitution inductive bias surges test accuracy from 71.2% (v1) and 70.3% (v2) to 86.6% across 2,107 clean test rows.
                    </p>
                  </div>
                )}

                {activePreview === 'agent' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Engine: <strong className="text-slate-200 font-bold">Ollama / GGUF</strong></span>
                      <span className="text-emerald-400">CPU-Only (16GB RAM)</span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/90 text-slate-300 space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Raw HTML Scrape:</span>
                        <span className="text-slate-400">54,200 chars</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-emerald-400">Keyword-Window Budget:</span>
                        <span className="text-emerald-400 font-bold">3,150 chars (-94.2%)</span>
                      </div>
                      <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60 flex justify-between">
                        <span>Token Rate: <strong className="text-slate-200">13.8 tok/s</strong></span>
                        <span>API Cost: <strong className="text-emerald-400">$0.00</strong></span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      Athena autonomous research agent executes dynamic schema planning and keyword context budget windowing to prevent KV-cache explosion on standard laptops.
                    </p>
                  </div>
                )}

                {activePreview === 'edge' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-slate-400 text-[11px]">
                      <span>Hardware: <strong className="text-slate-200 font-bold">ESP32 (PlatformIO)</strong></span>
                      <span className="text-amber-400">DS18B20 OneWire</span>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950/80 border border-slate-800/90 text-slate-300 space-y-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="text-slate-400">Current Water Temp:</span>
                        <span className="font-bold text-slate-200">27.8 °C</span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="text-amber-400">Rolling Slope (dT/dt):</span>
                        <span className="text-amber-400 font-bold">+0.14 °C/min</span>
                      </div>
                      <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800/60 flex justify-between">
                        <span>Forecast &gt; 28.5°C: <strong className="text-red-400">In 5 mins</strong></span>
                        <span>Pump Relay: <strong className="text-emerald-400">Proactively Fired</strong></span>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                      Rolling-window linear regression executes directly on edge microcontroller, preempting aquatic hypoxia before threshold crossings.
                    </p>
                  </div>
                )}

                {/* Footer Link to Interactive Bench */}
                <div className="pt-2 flex justify-between items-center text-[11px] text-slate-400 border-t border-slate-800/80 font-sans">
                  <span>Interactive simulation ready below</span>
                  <a href="#workbenches" className="text-sky-400 hover:underline flex items-center gap-1 font-mono">
                    Open Workbench &rarr;
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
