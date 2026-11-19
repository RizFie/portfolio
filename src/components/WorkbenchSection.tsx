import React, { useState } from 'react';
import { EleuthiaSimulator } from './EleuthiaSimulator';
import { AthenaSimulator } from './AthenaSimulator';
import { AerationSimulator } from './AerationSimulator';
import { Dna, Bot, Activity, Terminal } from 'lucide-react';

export const WorkbenchSection: React.FC = () => {
  const [activeWorkbench, setActiveWorkbench] = useState<'eleuthia' | 'athena' | 'aeration'>('eleuthia');

  return (
    <section id="workbenches" className="py-16 md:py-24 border-b border-slate-800/80 bg-[#090c10]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-50">
              Interactive Systems Workbenches
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-2 leading-relaxed">
              Directly inspect and test working models, agentic execution traces, and edge algorithmic predictions. Zero static screenshots—pure interactive technical proof.
            </p>
          </div>

          {/* Workbench Tabs */}
          <div className="flex flex-wrap gap-2 p-1 rounded-lg bg-slate-900 border border-slate-800">
            <button
              onClick={() => setActiveWorkbench('eleuthia')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-all ${
                activeWorkbench === 'eleuthia'
                  ? 'bg-slate-800 text-sky-400 shadow-sm border border-slate-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Dna className="h-3.5 w-3.5" />
              <span>Eleuthia-v3 (ESM-2)</span>
            </button>

            <button
              onClick={() => setActiveWorkbench('athena')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-all ${
                activeWorkbench === 'athena'
                  ? 'bg-slate-800 text-emerald-400 shadow-sm border border-slate-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bot className="h-3.5 w-3.5" />
              <span>Athena Agent (Qwen3)</span>
            </button>

            <button
              onClick={() => setActiveWorkbench('aeration')}
              className={`flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-md transition-all ${
                activeWorkbench === 'aeration'
                  ? 'bg-slate-800 text-amber-400 shadow-sm border border-slate-700/60'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Smart Aeration (ESP32)</span>
            </button>
          </div>
        </div>

        {/* Active Workbench Render */}
        <div className="mt-8">
          {activeWorkbench === 'eleuthia' && <EleuthiaSimulator />}
          {activeWorkbench === 'athena' && <AthenaSimulator />}
          {activeWorkbench === 'aeration' && <AerationSimulator />}
        </div>
      </div>
    </section>
  );
};
