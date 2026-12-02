import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LightboxImage } from '../types';
import { getAssetUrl } from '../utils/assets';
import { ProfileImage } from './ProfileImage';
import { ArrowDown, Copy, Check, MapPin, Calendar, Award, Maximize2 } from 'lucide-react';

interface HeroSectionProps {
  onPreviewImage?: (img: LightboxImage) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPreviewImage }) => {
  const [copied, setCopied] = useState(false);
  const [activePreview, setActivePreview] = useState<'bio' | 'agent' | 'edge'>('bio');

  const copyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 border-b border-slate-800/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Profile, Thesis & Background (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Top Row: 1:1 Profile Image Placeholder + Status Badge */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <ProfileImage shape="square" />
              
              <div className="space-y-3">
                {/* Status & Internship Availability Pill */}
                <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-900/60 bg-emerald-950/30 px-3.5 py-1.5 text-xs text-emerald-400">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="font-semibold">Seeking AI / ML Engineering Internship</span>
                </div>

                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-100 tracking-tight">
                    {PERSONAL_INFO.name}
                  </h2>
                  <p className="text-sm font-medium text-sky-400 mt-0.5">
                    {PERSONAL_INFO.title}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>Available: <strong className="text-slate-200 font-semibold">{PERSONAL_INFO.internshipWindow}</strong></span>
                  
                </div>
                <span className='text-xs'>(May extend internship duration until 10 September 2027)</span>
              </div>
            </div>

            {/* Main Headline - Clean, bold, authoritative sans */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-50 leading-[1.15]">
              Bridging Deep Learning Research with Production Engineering
            </h1>

            {/* Candidate Narrative & Grounding - Generous line height & spacing */}
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
              Undergraduate in Intelligent Systems Engineering at Universiti Teknologi MARA (CGPA: 3.86, continuous Dean's List). Specialized in fine-tuning Protein Language Models (Meta ESM-2 / Eleuthia-v3: 0.931 AUC), architecting resource-efficient local agentic workflows (Qwen3 on 16GB CPU laptops), and deploying predictive edge telemetry.
            </p>

            {/* Academic Credential Row - Decluttered & Spacious */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                  <Award className="h-4 w-4 text-sky-400" />
                  Academic Standing
                </div>
                <div className="text-lg font-bold text-slate-100 tabular-nums">
                  CGPA 3.86 / 4.00
                </div>
                <div className="text-xs text-slate-400">
                  Continuous Dean's List
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  Location
                </div>
                <div className="text-base font-bold text-slate-100">
                  Raub / Kuala Lumpur
                </div>
                <div className="text-xs text-slate-400">
                  Open to On-site & Hybrid
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-4 space-y-1">
                <div className="text-xs text-slate-400 flex items-center gap-1.5 font-medium">
                  <Calendar className="h-4 w-4 text-emerald-400" />
                  Attachment Duration
                </div>
                <div className="text-lg font-bold text-slate-100 tabular-nums">
                  14 Weeks
                </div>
                <div className="text-xs text-slate-400">
                  Degree Industrial Training
                </div>
              </div>
            </div>

            {/* CTAs - Clean, well-spaced, human */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <a
                href="#projects"
                className="rounded-lg bg-sky-600 hover:bg-sky-500 text-white px-5 py-3 text-xs font-semibold transition-all shadow-sm flex items-center gap-2"
              >
                <span>Explore Featured Projects</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </a>

              <a
                href="#skills"
                className="rounded-lg border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-200 px-5 py-3 text-xs font-semibold transition-all"
              >
                Technical Stack
              </a>

              <button
                onClick={copyEmail}
                className="rounded-lg border border-slate-800 bg-slate-950/60 hover:bg-slate-900 text-slate-300 px-4 py-3 text-xs transition-all flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span className="text-emerald-400 font-medium">Copied Email Address</span>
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
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#0d121c]/90 backdrop-blur-sm p-6 shadow-2xl space-y-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/35 to-transparent"
              />
              
              {/* Telemetry Switcher Tabs - Clean Sans */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-xs font-semibold text-slate-200">Featured Systems Preview</span>
                </div>
                
                <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-lg border border-slate-800 text-xs">
                  <button
                    onClick={() => setActivePreview('bio')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                      activePreview === 'bio'
                        ? 'bg-slate-800 text-sky-400 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Eleuthia-v3
                  </button>
                  <button
                    onClick={() => setActivePreview('agent')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                      activePreview === 'agent'
                        ? 'bg-slate-800 text-emerald-400 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Athena
                  </button>
                  <button
                    onClick={() => setActivePreview('edge')}
                    className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
                      activePreview === 'edge'
                        ? 'bg-slate-800 text-amber-400 shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    ESP32
                  </button>
                </div>
              </div>

              {/* Dynamic Telemetry Display - Airy & Legible */}
              <div className="text-xs space-y-4">
                {activePreview === 'bio' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Model: <strong className="text-slate-200 font-semibold">ESM-2 35M</strong></span>
                      <span className="text-sky-400 font-medium bg-sky-950/60 border border-sky-800/60 px-2 py-0.5 rounded">
                        ROC-AUC: 0.931
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onPreviewImage?.({
                          src: getAssetUrl('eleuthia.png'),
                          alt: 'Eleuthia-v3 clinical web interface displaying amino acid sequence input and pathogenic classification output',
                          caption: 'Eleuthia-v3 Clinical Web Interface — Sub-second variant pathogenicity inference',
                        })
                      }
                      className="group relative block w-full aspect-[16/8.5] rounded-xl overflow-hidden border border-slate-700/80 bg-slate-950 text-left focus-visible:outline-2 focus-visible:outline-sky-400"
                      title="Click to inspect full screenshot"
                    >
                      <img
                        src={getAssetUrl('eleuthia.png')}
                        alt="Eleuthia-v3 clinical web interface"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 border border-slate-700/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3 w-3 text-sky-400" />
                        Expand
                      </span>
                    </button>

                    <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 space-y-3">
                      <div className="flex items-center justify-between font-semibold text-slate-100">
                        <span>TP53 : Codon 175 (Arg → Cys)</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-red-950/80 border border-red-800/60 text-red-300 text-xs">
                          Pathogenic
                        </span>
                      </div>
                      
                      <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
                        <span>Test Accuracy: <strong className="text-slate-200 tabular-nums">86.6%</strong></span>
                        <span>Correlation: <strong className="text-emerald-400 tabular-nums">0.715 MCC</strong></span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Eleuthia-v3's explicit substitution inductive bias boosted accuracy from 71.2% (v1) and 70.3% (v2) to <strong>86.6%</strong> across 2,107 clean test variants.
                    </p>
                  </div>
                )}

                {activePreview === 'agent' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Inference Engine: <strong className="text-slate-200 font-semibold">Ollama GGUF</strong></span>
                      <span className="text-emerald-400 font-medium bg-emerald-950/60 border border-emerald-800/60 px-2 py-0.5 rounded">
                        CPU-Only (16GB RAM)
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onPreviewImage?.({
                          src: getAssetUrl('athena.png'),
                          alt: 'Athena local-first autonomous research agent running in Command Prompt showing thought trace and tool routing',
                          caption: 'Athena CLI Runtime — Autonomous local Qwen3 thought & tool-routing trace',
                        })
                      }
                      className="group relative block w-full aspect-[16/8.5] rounded-xl overflow-hidden border border-slate-700/80 bg-[#0c0c0c] text-left focus-visible:outline-2 focus-visible:outline-sky-400"
                      title="Click to inspect full screenshot"
                    >
                      <img
                        src={getAssetUrl('athena.png')}
                        alt="Athena local-first autonomous research agent CLI"
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 rounded-lg bg-slate-950/85 border border-slate-700/80 px-2.5 py-1 text-[11px] font-medium text-slate-200 backdrop-blur-sm opacity-90 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3 w-3 text-emerald-400" />
                        Expand
                      </span>
                    </button>

                    <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 space-y-2.5">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Raw Scraped HTML:</span>
                        <span className="text-slate-300 tabular-nums">54,200 chars (~13.5k tokens)</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-emerald-400 font-medium">Trimmed Context Budget:</span>
                        <span className="text-emerald-400 font-bold tabular-nums">3,150 chars (-94.2%)</span>
                      </div>
                      <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
                        <span>Cloud Cost: <strong className="text-emerald-400 font-bold">$0.00</strong></span>
                        <span>Storage: <strong className="text-slate-200">Local SQLite</strong></span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Athena autonomous agent trims scraped HTML windows to strict character bounds, preventing CPU memory thrashing with zero cloud API reliance.
                    </p>
                  </div>
                )}

                {activePreview === 'edge' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-slate-400">
                      <span>Edge Controller: <strong className="text-slate-200 font-semibold">ESP32 (PlatformIO)</strong></span>
                      <span className="text-amber-400 font-medium bg-amber-950/60 border border-amber-800/60 px-2 py-0.5 rounded">
                        DS18B20 OneWire
                      </span>
                    </div>

                    <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 text-slate-300 space-y-2.5">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Current Water Temp:</span>
                        <span className="font-bold text-slate-200 tabular-nums">27.8 °C</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-amber-400 font-medium">Rolling Slope (dT/dt):</span>
                        <span className="text-amber-400 font-bold tabular-nums">+0.14 °C/min</span>
                      </div>
                      <div className="text-xs text-slate-400 pt-2 border-t border-slate-800 flex justify-between">
                        <span>Threshold Alert: <strong className="text-red-400">In 5 mins</strong></span>
                        <span>Pump Relay: <strong className="text-emerald-400 font-bold">Proactively Active</strong></span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-400 leading-relaxed">
                      Microcontroller computes temperature regression slope directly on the edge, preempting aquatic hypoxia before critical thresholds breach.
                    </p>
                  </div>
                )}

                {/* Footer Link to Case Studies */}
                <div className="pt-3 flex justify-between items-center text-xs text-slate-400 border-t border-slate-800">
                  <span>Architecture details available below</span>
                  <a href="#projects" className="text-sky-400 hover:underline flex items-center gap-1 font-medium">
                    View Case Studies &rarr;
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
