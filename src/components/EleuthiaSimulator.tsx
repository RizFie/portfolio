import React, { useState } from 'react';
import { Dna, ShieldCheck, AlertTriangle, Cpu, Layers, GitCompare, ExternalLink, ArrowRight, CheckCircle2 } from 'lucide-react';

interface MutationData {
  gene: string;
  geneName: string;
  variant: string;
  position: number;
  uniprotId: string;
  wtLetter: string;
  mutLetter: string;
  pathogenicityScore: number;
  classification: 'Pathogenic' | 'Benign';
  v3Tokens: string[];
  windowStart: number;
  windowEnd: number;
  windowIndex: number;
  biophysicalImpact: string;
  sequenceWindow: { aa: string; isTarget: boolean; pos: number; attention: number }[];
}

const PRESET_MUTATIONS: MutationData[] = [
  {
    gene: "TP53",
    geneName: "Cellular Tumor Antigen P53",
    variant: "R175C",
    position: 175,
    uniprotId: "P04637",
    wtLetter: "R",
    mutLetter: "C",
    pathogenicityScore: 0.954,
    classification: "Pathogenic",
    v3Tokens: ["<cls>", "R", "C", "<eos>", "...", "T", "E", "V", "V", "R", "C", "C", "P", "H", "H", "E", "...", "<eos>"],
    windowStart: 1,
    windowEnd: 393,
    windowIndex: 174,
    biophysicalImpact: "Real paper Example A: R175C in short protein (393 residues). Substitution of arginine with cysteine destabilizes the structural zinc-binding site of p53, triggering conformational inactivation and oncogenic loss of function.",
    sequenceWindow: [
      { aa: "T", isTarget: false, pos: 170, attention: 0.18 },
      { aa: "E", isTarget: false, pos: 171, attention: 0.24 },
      { aa: "V", isTarget: false, pos: 172, attention: 0.32 },
      { aa: "V", isTarget: false, pos: 173, attention: 0.45 },
      { aa: "R", isTarget: false, pos: 174, attention: 0.62 },
      { aa: "C", isTarget: true, pos: 175, attention: 0.99 },
      { aa: "C", isTarget: false, pos: 176, attention: 0.65 },
      { aa: "P", isTarget: false, pos: 177, attention: 0.44 },
      { aa: "H", isTarget: false, pos: 178, attention: 0.31 },
      { aa: "H", isTarget: false, pos: 179, attention: 0.22 },
      { aa: "E", isTarget: false, pos: 180, attention: 0.15 },
    ]
  },
  {
    gene: "BRCA2",
    geneName: "Breast Cancer Type 2 Susceptibility Protein",
    variant: "K1492E",
    position: 1492,
    uniprotId: "P51587",
    wtLetter: "K",
    mutLetter: "E",
    pathogenicityScore: 0.938,
    classification: "Pathogenic",
    v3Tokens: ["<cls>", "K", "E", "<eos>", "...", "S", "D", "I", "E", "N", "E", "E", "T", "S", "A", "...", "<eos>"],
    windowStart: 1242,
    windowEnd: 1741,
    windowIndex: 250,
    biophysicalImpact: "Real paper Example B: K1492E inside long protein (3,418 residues). 500-residue window centered around pos 1492 (window index 250). Inversion of basic lysine to acidic glutamate impairs homologous recombination DNA repair.",
    sequenceWindow: [
      { aa: "S", isTarget: false, pos: 1487, attention: 0.14 },
      { aa: "D", isTarget: false, pos: 1488, attention: 0.22 },
      { aa: "I", isTarget: false, pos: 1489, attention: 0.36 },
      { aa: "E", isTarget: false, pos: 1490, attention: 0.49 },
      { aa: "N", isTarget: false, pos: 1491, attention: 0.68 },
      { aa: "E", isTarget: true, pos: 1492, attention: 0.98 },
      { aa: "E", isTarget: false, pos: 1493, attention: 0.58 },
      { aa: "T", isTarget: false, pos: 1494, attention: 0.41 },
      { aa: "S", isTarget: false, pos: 1495, attention: 0.28 },
      { aa: "A", isTarget: false, pos: 1496, attention: 0.17 },
      { aa: "E", isTarget: false, pos: 1497, attention: 0.11 },
    ]
  },
  {
    gene: "BRCA2",
    geneName: "Breast Cancer Type 2 Susceptibility Protein",
    variant: "I3412V",
    position: 3412,
    uniprotId: "P51587",
    wtLetter: "I",
    mutLetter: "V",
    pathogenicityScore: 0.086,
    classification: "Benign",
    v3Tokens: ["<cls>", "I", "V", "<eos>", "...", "K", "N", "A", "A", "D", "V", "A", "Y", "L", "E", "...", "<eos>"],
    windowStart: 2919,
    windowEnd: 3418,
    windowIndex: 493,
    biophysicalImpact: "Real paper Example C: I3412V benign near C-terminus (only 6 residues follow). The 500-residue window shifts start to pos 2919 to guarantee a constant 500-token input. Conservative hydrophobic isoleucine-to-valine polymorphism preserves folding.",
    sequenceWindow: [
      { aa: "K", isTarget: false, pos: 3407, attention: 0.08 },
      { aa: "N", isTarget: false, pos: 3408, attention: 0.11 },
      { aa: "A", isTarget: false, pos: 3409, attention: 0.15 },
      { aa: "A", isTarget: false, pos: 3410, attention: 0.21 },
      { aa: "D", isTarget: false, pos: 3411, attention: 0.28 },
      { aa: "V", isTarget: true, pos: 3412, attention: 0.42 },
      { aa: "A", isTarget: false, pos: 3413, attention: 0.29 },
      { aa: "Y", isTarget: false, pos: 3414, attention: 0.19 },
      { aa: "L", isTarget: false, pos: 3415, attention: 0.12 },
      { aa: "E", isTarget: false, pos: 3416, attention: 0.08 },
      { aa: "G", isTarget: false, pos: 3417, attention: 0.05 },
    ]
  },
  {
    gene: "EGFR",
    geneName: "Epidermal Growth Factor Receptor",
    variant: "L858R",
    position: 858,
    uniprotId: "P00533",
    wtLetter: "L",
    mutLetter: "R",
    pathogenicityScore: 0.941,
    classification: "Pathogenic",
    v3Tokens: ["<cls>", "L", "R", "<eos>", "...", "D", "F", "G", "L", "A", "R", "K", "L", "L", "G", "...", "<eos>"],
    windowStart: 608,
    windowEnd: 1107,
    windowIndex: 250,
    biophysicalImpact: "Classical lung adenocarcinoma oncogenic driver in tyrosine kinase activation loop. Destabilizes the autoinhibited conformation, conferring constitutive kinase activity.",
    sequenceWindow: [
      { aa: "D", isTarget: false, pos: 853, attention: 0.16 },
      { aa: "F", isTarget: false, pos: 854, attention: 0.28 },
      { aa: "G", isTarget: false, pos: 855, attention: 0.42 },
      { aa: "L", isTarget: false, pos: 856, attention: 0.56 },
      { aa: "A", isTarget: false, pos: 857, attention: 0.72 },
      { aa: "R", isTarget: true, pos: 858, attention: 0.99 },
      { aa: "K", isTarget: false, pos: 859, attention: 0.58 },
      { aa: "L", isTarget: false, pos: 860, attention: 0.39 },
      { aa: "L", isTarget: false, pos: 861, attention: 0.24 },
      { aa: "G", isTarget: false, pos: 862, attention: 0.15 },
      { aa: "A", isTarget: false, pos: 863, attention: 0.09 },
    ]
  }
];

export const EleuthiaSimulator: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'inference' | 'comparison' | 'pipeline'>('inference');

  const current = PRESET_MUTATIONS[selectedIdx];
  const isPathogenic = current.classification === 'Pathogenic';

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 text-slate-100 shadow-xl">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sky-950/60 border border-sky-800/50 text-sky-400">
            <Dna className="h-5 w-5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-slate-100 text-lg">Eleuthia-v3 Model Workbench</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-sky-950/60 text-sky-300 border border-sky-800/60">
                ESM-2 35M • AUC: 0.931
              </span>
              <a
                href="https://huggingface.co/RizFie/Eleuthia-v3"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] text-slate-400 hover:text-sky-300 flex items-center gap-1 transition-colors"
              >
                Hugging Face <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Dual-segment input architecture: explicit substitution inductive bias + 500-residue mutant window
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center rounded-lg bg-slate-900/80 p-1 border border-slate-800">
          <button
            onClick={() => setActiveTab('inference')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'inference'
                ? 'bg-slate-800 text-sky-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            v3 Inference
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'comparison'
                ? 'bg-slate-800 text-sky-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            v1 vs v2 vs v3 Benchmark
          </button>
          <button
            onClick={() => setActiveTab('pipeline')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'pipeline'
                ? 'bg-slate-800 text-sky-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Training & Cleaning Specs
          </button>
        </div>
      </div>

      {activeTab === 'inference' && (
        <div className="mt-5 space-y-6">
          {/* Preset Variant Selectors from Real Research Paper */}
          <div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2.5">
              Select Curated Oncogene Mutation (Real Research Case Studies)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {PRESET_MUTATIONS.map((item, idx) => (
                <button
                  key={`${item.gene}-${item.variant}`}
                  onClick={() => setSelectedIdx(idx)}
                  className={`text-left p-2.5 rounded-lg border transition-all ${
                    selectedIdx === idx
                      ? 'border-sky-500/60 bg-sky-950/30 ring-1 ring-sky-500/40'
                      : 'border-slate-800/80 bg-slate-900/40 hover:bg-slate-900 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-semibold text-slate-200">
                      {item.gene}
                    </span>
                    <span
                      className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                        item.classification === 'Pathogenic'
                          ? 'bg-red-950/60 text-red-400 border border-red-900/50'
                          : 'bg-emerald-950/60 text-emerald-400 border border-emerald-900/50'
                      }`}
                    >
                      {item.variant}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-1">
                    {item.geneName}
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 mt-0.5">
                    UniProt: {item.uniprotId}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Eleuthia-v3 Input Tokenization Structure Widget */}
          <div className="rounded-lg bg-slate-950/80 border border-slate-800 p-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold text-sky-400 font-mono">
                Eleuthia-v3 Input Token Layout: &lt;cls&gt; wt mut &lt;eos&gt; [500-residue window] &lt;eos&gt;
              </span>
              <span className="font-mono text-[11px] text-slate-400">Total tokens: up to 505</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs p-3 rounded bg-black/60 border border-slate-800/80">
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
                &lt;cls&gt;
              </span>
              
              {/* Segment 1: Explicit Substitution Letters */}
              <div className="flex items-center gap-1 px-2 py-1 rounded bg-sky-950/80 border border-sky-600/60 text-sky-200">
                <span className="font-bold text-slate-300">{current.wtLetter}</span>
                <span className="text-slate-500">→</span>
                <span className="font-bold text-sky-400">{current.mutLetter}</span>
                <span className="text-[9px] uppercase tracking-wider text-sky-400 ml-1 bg-sky-900/60 px-1 rounded">
                  Seg 1: Inductive Bias
                </span>
              </div>

              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
                &lt;eos&gt;
              </span>

              {/* Segment 2: 500-Residue Mutant Window */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 border border-slate-700 text-slate-300">
                <span>[500 mutant residues: {current.windowStart}–{current.windowEnd}, mutated @ index {current.windowIndex}]</span>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 ml-1 bg-slate-800 px-1 rounded">
                  Seg 2: Context
                </span>
              </div>

              <span className="px-2 py-1 rounded bg-slate-800 text-slate-400 border border-slate-700">
                &lt;eos&gt;
              </span>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed">
              <strong>The v3 Breakthrough:</strong> By decoupling the substitution into an explicit two-token inductive bias (<code className="text-sky-300">&lt;cls&gt; {current.wtLetter} {current.mutLetter} &lt;eos&gt;</code>) instead of forcing ESM-2 to search across two 500-token windows (v2's failure mode), the model directly receives the exact change without losing local 3D structural context.
            </p>
          </div>

          {/* Sequence Window & Transformer Attention */}
          <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Primary Sequence Locus (Residues {current.position - 5} – {current.position + 5})</span>
              <span className="font-mono text-[11px]">Transformer Attention Head Weight</span>
            </div>
            
            <div className="flex items-end justify-between gap-1 overflow-x-auto py-2">
              {current.sequenceWindow.map((tok, i) => (
                <div key={i} className="flex flex-col items-center min-w-[34px]">
                  {/* Attention bar */}
                  <div className="h-12 w-full flex items-end justify-center mb-1.5">
                    <div
                      className={`w-3.5 rounded-t transition-all duration-300 ${
                        tok.isTarget
                          ? isPathogenic
                            ? 'bg-red-500'
                            : 'bg-emerald-500'
                          : 'bg-sky-500/40'
                      }`}
                      style={{ height: `${Math.max(tok.attention * 100, 10)}%` }}
                    />
                  </div>
                  {/* Amino acid token */}
                  <div
                    className={`h-8 w-8 flex items-center justify-center rounded font-mono text-xs font-bold border ${
                      tok.isTarget
                        ? isPathogenic
                          ? 'bg-red-950/80 border-red-500 text-red-200 ring-2 ring-red-500/30'
                          : 'bg-emerald-950/80 border-emerald-500 text-emerald-200 ring-2 ring-emerald-500/30'
                        : 'bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    {tok.aa}
                  </div>
                  {/* Position label */}
                  <span className="font-mono text-[9px] text-slate-500 mt-1">
                    {tok.pos}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Model Output & Numerical Telemetry */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Classification Score */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Eleuthia-v3 Prediction</span>
                {isPathogenic ? (
                  <AlertTriangle className="h-4 w-4 text-red-400" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                )}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold font-mono text-slate-100 tabular-nums">
                  {(current.pathogenicityScore * 100).toFixed(1)}%
                </span>
                <span
                  className={`text-xs font-semibold uppercase ${
                    isPathogenic ? 'text-red-400' : 'text-emerald-400'
                  }`}
                >
                  {current.classification}
                </span>
              </div>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isPathogenic ? 'bg-red-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${current.pathogenicityScore * 100}%` }}
                />
              </div>
            </div>

            {/* Test Set Benchmark Metrics */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>v3 Test Benchmark</span>
                <Cpu className="h-4 w-4 text-sky-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-sky-400 tabular-nums">
                0.931 AUC
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                Accuracy: <strong className="text-slate-200">86.6%</strong> (2,107 test rows)
              </div>
            </div>

            {/* Statistical Rigor */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Correlation & Balance</span>
                <Layers className="h-4 w-4 text-slate-400" />
              </div>
              <div className="text-sm font-semibold font-mono text-slate-200 mt-1">
                MCC: 0.7150 • Macro F1: 0.8574
              </div>
              <div className="text-[11px] text-slate-500 mt-1.5">
                Balanced Accuracy: <span className="font-mono text-slate-300">85.93%</span>
              </div>
            </div>
          </div>

          {/* Biophysical Impact Note */}
          <div className="rounded-lg bg-slate-950/40 border border-slate-800/80 p-3.5 text-xs leading-relaxed text-slate-300">
            <span className="font-semibold text-slate-200">Biophysical Validation: </span>
            {current.biophysicalImpact}
          </div>
        </div>
      )}

      {activeTab === 'comparison' && (
        /* The v1 vs v2 vs v3 Architecture & Performance Comparison Table */
        <div className="mt-5 space-y-6">
          <div className="overflow-x-auto rounded-lg border border-slate-800">
            <table className="w-full text-left text-xs font-mono">
              <thead className="bg-slate-900 text-slate-400 uppercase tracking-wider text-[11px] border-b border-slate-800">
                <tr>
                  <th className="p-3">Architecture Metric</th>
                  <th className="p-3">Eleuthia-v1</th>
                  <th className="p-3">Eleuthia-v2 (Negative Result)</th>
                  <th className="p-3 text-sky-400 bg-sky-950/30">Eleuthia-v3 (Breakthrough)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 text-slate-300">
                <tr>
                  <td className="p-3 font-medium text-slate-200">Input Representation</td>
                  <td className="p-3 text-slate-400">Mutated window only (&lt;1,022 residues)</td>
                  <td className="p-3 text-slate-400">WT window + Mutant window (500 + 500)</td>
                  <td className="p-3 text-sky-300 bg-sky-950/10 font-bold">WT & Mut letters + Mutant window (2 + 500)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Input Token Length</td>
                  <td className="p-3 text-slate-400">Up to ~1,024 tokens</td>
                  <td className="p-3 text-slate-400">Up to 1,003 tokens</td>
                  <td className="p-3 text-sky-300 bg-sky-950/10 font-bold">Up to 505 tokens (Halved length!)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Clean Test Accuracy</td>
                  <td className="p-3 text-slate-400">0.7119 (71.2%)</td>
                  <td className="p-3 text-red-400">0.7029 (70.3%) ↓</td>
                  <td className="p-3 text-emerald-400 bg-sky-950/10 font-bold text-sm">0.8657 (86.6%) ↑ +16.3%</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Clean Test ROC-AUC</td>
                  <td className="p-3 text-slate-400">0.7827</td>
                  <td className="p-3 text-red-400">0.7437 ↓</td>
                  <td className="p-3 text-emerald-400 bg-sky-950/10 font-bold text-sm">0.9307 ↑ (+0.187)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Macro F1 Score</td>
                  <td className="p-3 text-slate-400">0.7021</td>
                  <td className="p-3 text-red-400">0.6781</td>
                  <td className="p-3 text-sky-300 bg-sky-950/10 font-bold">0.8574</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Matthews Corr (MCC)</td>
                  <td className="p-3 text-slate-400">0.4115</td>
                  <td className="p-3 text-red-400">0.3572</td>
                  <td className="p-3 text-sky-300 bg-sky-950/10 font-bold">0.7150 (Double correlation!)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Early Stopping Split</td>
                  <td className="p-3 text-amber-400">Test rows (Optimistic leak)</td>
                  <td className="p-3 text-slate-400">Validation rows (Strict 15%)</td>
                  <td className="p-3 text-slate-300 bg-sky-950/10 font-semibold">Validation rows (Strict 15%)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-200">Training Rows Cleaned</td>
                  <td className="p-3 text-slate-400">11,454 (Included stop codons)</td>
                  <td className="p-3 text-slate-400">8,340 clean rows</td>
                  <td className="p-3 text-slate-300 bg-sky-950/10 font-semibold">8,340 clean rows</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Deep Engineering Narrative & Control Benchmark */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4 space-y-2">
              <div className="font-semibold text-red-400 flex items-center gap-1.5 font-mono">
                Why Eleuthia-v2 Failed (The 500-Token Blindspot)
              </div>
              <p className="text-slate-300 leading-relaxed font-sans">
                v2 passed the full wild-type window followed by the mutant window (<code className="text-slate-300">&lt;cls&gt; [500 WT] &lt;eos&gt; [500 Mut] &lt;eos&gt;</code>). However, because Meta ESM-2 utilizes <strong>Rotary Position Embeddings (RoPE)</strong> without segment embeddings, the two sequences were separated by only one token. The 35M model with 5,298 training rows could not correlate amino acids that were 500 positions apart to isolate the single mutated residue, degrading AUC from 0.783 to 0.744.
              </p>
            </div>

            <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4 space-y-2">
              <div className="font-semibold text-emerald-400 flex items-center gap-1.5 font-mono">
                Control Study: Biological Context vs Pure Memorization
              </div>
              <p className="text-slate-300 leading-relaxed font-sans">
                To test whether v3 was simply memorizing substitution frequencies (e.g. Q→K is often pathogenic), we evaluated an isolated test set removing all extreme substitution types (1,485 rows). Even without extreme priors, <strong>Eleuthia-v3 scored 0.8175 accuracy and 0.8902 AUC</strong>—beating a pure substitution lookup baseline (0.7131) by over 10.4%, proving the model actively integrates 3D local sequence context.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'pipeline' && (
        /* Training & Dataset Cleaning Pipeline */
        <div className="mt-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 space-y-1">
              <div className="text-slate-400 font-mono text-[11px]">Raw Dataset Ingestion</div>
              <div className="text-xl font-bold font-mono text-slate-200">11,454 Rows</div>
              <p className="text-slate-500 text-[11px]">Collected from EBI Proteins API with Pathogenic / Benign labels.</p>
            </div>

            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 space-y-1">
              <div className="text-slate-400 font-mono text-[11px]">Stop Codon & Noise Pruning</div>
              <div className="text-xl font-bold font-mono text-amber-400">-3,114 Rows</div>
              <p className="text-slate-500 text-[11px]">Filtered 2,940 stop codons (*), conflicting duplicate annotations, and UniProt mismatches.</p>
            </div>

            <div className="rounded-lg bg-slate-950/70 border border-slate-800 p-3.5 space-y-1">
              <div className="text-slate-400 font-mono text-[11px]">Clean Rigorous Dataset</div>
              <div className="text-xl font-bold font-mono text-emerald-400">8,340 Clean Rows</div>
              <p className="text-slate-500 text-[11px]">5,298 train (oversampled to 6,612), 935 validation, and 2,107 test rows.</p>
            </div>
          </div>

          <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4">
            <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-mono">
              <Cpu className="h-4 w-4" />
              PyTorch Hyperparameter Specification (Eleuthia-v3)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Base Model</span>
                <span className="font-mono text-slate-200 text-xs">facebook/esm2_t12_35M_UR50D</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Loss Function</span>
                <span className="font-mono text-slate-200 text-xs">Focal Loss (α=0.25, γ=2.0)</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Learning Rate & Schedule</span>
                <span className="font-mono text-slate-200 text-xs">1e-5 (Cosine Schedule)</span>
              </div>
              <div className="p-2.5 rounded bg-slate-900/80 border border-slate-800">
                <span className="text-slate-500 text-[10px] block">Best Checkpoint</span>
                <span className="font-mono text-slate-200 text-xs">Epoch 3 (checkpoint-2481)</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
