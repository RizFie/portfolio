import React, { useState } from 'react';
import { Dna, ShieldCheck, AlertTriangle, Cpu, Layers, Activity } from 'lucide-react';

interface MutationData {
  gene: string;
  geneName: string;
  variant: string;
  position: number;
  wildType: string;
  mutant: string;
  pathogenicityScore: number;
  classification: 'Pathogenic' | 'Likely Benign' | 'Benign';
  esm2LogOdds: number;
  embeddingDistance: number;
  clinvarStatus: string;
  biophysicalImpact: string;
  sequenceWindow: { aa: string; isTarget: boolean; pos: number; attention: number }[];
}

const PRESET_MUTATIONS: MutationData[] = [
  {
    gene: "TP53",
    geneName: "Cellular Tumor Antigen P53",
    variant: "R273H",
    position: 273,
    wildType: "R (Arg)",
    mutant: "H (His)",
    pathogenicityScore: 0.942,
    classification: "Pathogenic",
    esm2LogOdds: -8.42,
    embeddingDistance: 0.418,
    clinvarStatus: "Pathogenic / Likely Pathogenic",
    biophysicalImpact: "Loss of basic arginine sidechain directly abolishes DNA major groove salt bridge, inactivating sequence-specific transcriptional activation.",
    sequenceWindow: [
      { aa: "L", isTarget: false, pos: 268, attention: 0.12 },
      { aa: "R", isTarget: false, pos: 269, attention: 0.18 },
      { aa: "V", isTarget: false, pos: 270, attention: 0.24 },
      { aa: "E", isTarget: false, pos: 271, attention: 0.38 },
      { aa: "G", isTarget: false, pos: 272, attention: 0.52 },
      { aa: "H", isTarget: true, pos: 273, attention: 0.98 },
      { aa: "N", isTarget: false, pos: 274, attention: 0.46 },
      { aa: "L", isTarget: false, pos: 275, attention: 0.31 },
      { aa: "R", isTarget: false, pos: 276, attention: 0.22 },
      { aa: "V", isTarget: false, pos: 277, attention: 0.15 },
    ]
  },
  {
    gene: "TP53",
    geneName: "Cellular Tumor Antigen P53",
    variant: "P72R",
    position: 72,
    wildType: "P (Pro)",
    mutant: "R (Arg)",
    pathogenicityScore: 0.118,
    classification: "Benign",
    esm2LogOdds: -0.74,
    embeddingDistance: 0.082,
    clinvarStatus: "Benign / Polymorphic",
    biophysicalImpact: "Common polymorphic variation located within the proline-rich regulatory linker. Preserves core DNA-binding domain integrity and folding kinetics.",
    sequenceWindow: [
      { aa: "A", isTarget: false, pos: 67, attention: 0.08 },
      { aa: "P", isTarget: false, pos: 68, attention: 0.11 },
      { aa: "A", isTarget: false, pos: 69, attention: 0.14 },
      { aa: "P", isTarget: false, pos: 70, attention: 0.19 },
      { aa: "A", isTarget: false, pos: 71, attention: 0.22 },
      { aa: "R", isTarget: true, pos: 72, attention: 0.34 },
      { aa: "P", isTarget: false, pos: 73, attention: 0.21 },
      { aa: "L", isTarget: false, pos: 74, attention: 0.14 },
      { aa: "S", isTarget: false, pos: 75, attention: 0.09 },
      { aa: "S", isTarget: false, pos: 76, attention: 0.06 },
    ]
  },
  {
    gene: "BRCA1",
    geneName: "Breast Cancer Susceptibility Protein 1",
    variant: "C61G",
    position: 61,
    wildType: "C (Cys)",
    mutant: "G (Gly)",
    pathogenicityScore: 0.965,
    classification: "Pathogenic",
    esm2LogOdds: -9.81,
    embeddingDistance: 0.489,
    clinvarStatus: "Pathogenic",
    biophysicalImpact: "Disrupts critical zinc-coordinating cysteine within the N-terminal RING finger domain, abolishing BARD1 heterodimerization and E3 ubiquitin ligase activity.",
    sequenceWindow: [
      { aa: "I", isTarget: false, pos: 56, attention: 0.15 },
      { aa: "C", isTarget: false, pos: 57, attention: 0.28 },
      { aa: "L", isTarget: false, pos: 58, attention: 0.35 },
      { aa: "E", isTarget: false, pos: 59, attention: 0.42 },
      { aa: "E", isTarget: false, pos: 60, attention: 0.61 },
      { aa: "G", isTarget: true, pos: 61, attention: 0.99 },
      { aa: "K", isTarget: false, pos: 62, attention: 0.54 },
      { aa: "E", isTarget: false, pos: 63, attention: 0.32 },
      { aa: "N", isTarget: false, pos: 64, attention: 0.18 },
      { aa: "I", isTarget: false, pos: 65, attention: 0.11 },
    ]
  },
  {
    gene: "EGFR",
    geneName: "Epidermal Growth Factor Receptor",
    variant: "L858R",
    position: 858,
    wildType: "L (Leu)",
    mutant: "R (Arg)",
    pathogenicityScore: 0.928,
    classification: "Pathogenic",
    esm2LogOdds: -7.65,
    embeddingDistance: 0.395,
    clinvarStatus: "Pathogenic / Drug-Sensitive",
    biophysicalImpact: "Classical lung adenocarcinoma oncogenic driver in tyrosine kinase activation loop. Destabilizes autoinhibited conformation, conferring constitutive kinase activity.",
    sequenceWindow: [
      { aa: "D", isTarget: false, pos: 853, attention: 0.14 },
      { aa: "F", isTarget: false, pos: 854, attention: 0.25 },
      { aa: "G", isTarget: false, pos: 855, attention: 0.38 },
      { aa: "L", isTarget: false, pos: 856, attention: 0.49 },
      { aa: "A", isTarget: false, pos: 857, attention: 0.64 },
      { aa: "R", isTarget: true, pos: 858, attention: 0.97 },
      { aa: "K", isTarget: false, pos: 859, attention: 0.51 },
      { aa: "L", isTarget: false, pos: 860, attention: 0.33 },
      { aa: "L", isTarget: false, pos: 861, attention: 0.20 },
      { aa: "G", isTarget: false, pos: 862, attention: 0.12 },
    ]
  }
];

export const EleuthiaSimulator: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState<'inference' | 'architecture'>('inference');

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
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-100 text-lg">Eleuthia Model Workbench</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Meta ESM-2 650M
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              PyTorch Transformer fine-tuned for oncogenic variant pathogenicity scoring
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
            Variant Inference
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
              activeTab === 'architecture'
                ? 'bg-slate-800 text-sky-400 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Model Pipeline
          </button>
        </div>
      </div>

      {activeTab === 'inference' ? (
        <div className="mt-5 space-y-6">
          {/* Preset Variant Selectors */}
          <div>
            <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2.5">
              Select Curated Oncogene Mutation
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
                </button>
              ))}
            </div>
          </div>

          {/* Sequence Window & Transformer Attention */}
          <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
              <span>Primary Sequence Locus (Residues {current.position - 5} – {current.position + 4})</span>
              <span className="font-mono text-[11px]">Attention Head Weight</span>
            </div>
            
            <div className="flex items-end justify-between gap-1 overflow-x-auto py-2">
              {current.sequenceWindow.map((tok, i) => (
                <div key={i} className="flex flex-col items-center min-w-[36px]">
                  {/* Attention bar */}
                  <div className="h-12 w-full flex items-end justify-center mb-1.5">
                    <div
                      className={`w-4 rounded-t transition-all duration-300 ${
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
                    className={`h-9 w-9 flex items-center justify-center rounded font-mono text-sm font-bold border ${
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
                  <span className="font-mono text-[10px] text-slate-500 mt-1">
                    {tok.pos}
                  </span>
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-500 mt-2 flex items-center justify-between">
              <span>Wild-Type: <strong className="text-slate-300 font-mono">{current.wildType}</strong></span>
              <span>Substituted: <strong className="text-slate-300 font-mono">{current.mutant}</strong></span>
              <span className="text-slate-400">Position: #{current.position}</span>
            </div>
          </div>

          {/* Model Output & Numerical Telemetry */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {/* Classification Score */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>Eleuthia Pathogenicity</span>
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
              {/* Progress track */}
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    isPathogenic ? 'bg-red-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${current.pathogenicityScore * 100}%` }}
                />
              </div>
            </div>

            {/* ESM-2 Log-Likelihood Ratio */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>ESM-2 Log-Odds (ΔLLR)</span>
                <Cpu className="h-4 w-4 text-sky-400" />
              </div>
              <div className="text-2xl font-bold font-mono text-slate-100 tabular-nums">
                {current.esm2LogOdds}
              </div>
              <div className="text-[11px] text-slate-400 mt-1">
                log P(x_mut) - log P(x_wt)
              </div>
            </div>

            {/* ClinVar Benchmark */}
            <div className="rounded-lg bg-slate-900/60 border border-slate-800 p-3.5">
              <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                <span>ClinVar Concordance</span>
                <Activity className="h-4 w-4 text-slate-400" />
              </div>
              <div className="text-sm font-semibold font-mono text-slate-200 mt-1">
                {current.clinvarStatus}
              </div>
              <div className="text-[11px] text-slate-500 mt-1.5">
                Embedding dist: <span className="font-mono text-slate-300">{current.embeddingDistance}</span>
              </div>
            </div>
          </div>

          {/* Biophysical Impact Note */}
          <div className="rounded-lg bg-slate-950/40 border border-slate-800/80 p-3 text-xs leading-relaxed text-slate-300">
            <span className="font-semibold text-slate-200">Biophysical Mechanism: </span>
            {current.biophysicalImpact}
          </div>
        </div>
      ) : (
        /* Architecture & Training Specs */
        <div className="mt-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4">
              <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Layers className="h-3.5 w-3.5" />
                Pipeline Topology
              </div>
              <div className="space-y-2.5 text-xs text-slate-300 font-mono">
                <div className="p-2 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">1. Tokenization</div>
                  FASTA Sequence → Per-residue amino acid BPE tokens
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">2. Backbone Feature Extraction</div>
                  Meta ESM-2 (esm2_t33_650M_UR50D) → 1280-dim hidden states
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">3. Representation Aggregation</div>
                  Mutant Locus Masking + Global Attention Mean Pooling
                </div>
                <div className="p-2 rounded bg-slate-900/80 border border-slate-800">
                  <div className="text-slate-400 text-[10px]">4. Custom Classification Head</div>
                  LayerNorm(1280) → Linear(512) → GELU → Dropout(0.2) → Linear(2)
                </div>
              </div>
            </div>

            <div className="rounded-lg bg-slate-950/60 border border-slate-800 p-4">
              <div className="text-xs font-semibold text-sky-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Cpu className="h-3.5 w-3.5" />
                PyTorch Fine-Tuning Hyperparameters
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Optimizer:</span>
                  <span className="font-mono text-slate-200">AdamW (lr=2e-5, weight_decay=0.01)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Precision:</span>
                  <span className="font-mono text-slate-200">Mixed Precision (FP16 / PyTorch AMP)</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Loss Objective:</span>
                  <span className="font-mono text-slate-200">Weighted Binary Cross-Entropy</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-800/80">
                  <span className="text-slate-400">Regularization:</span>
                  <span className="font-mono text-slate-200">Gradient Clipping (norm=1.0)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Validation Split:</span>
                  <span className="font-mono text-slate-200">Stratified 5-fold by gene family</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
