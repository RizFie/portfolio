import React, { useState } from 'react';
import { Terminal, Bot, Database, Zap, ArrowRight, CheckCircle2, Play, RefreshCw } from 'lucide-react';

interface TraceStep {
  step: number;
  phase: string;
  action: string;
  details: string;
  telemetry: { label: string; value: string };
  outputPreview?: string;
}

const PRESET_QUERIES = [
  {
    id: "internships",
    title: "AI & ML Internships (Kuala Lumpur)",
    prompt: "Scan career portals for AI / ML Engineer internships in KL starting March 2027 requiring PyTorch & Transformers",
    targetKeywords: ["internship", "machine learning", "pytorch", "kuala lumpur", "march 2027"],
    rawHtmlChars: 54200,
    trimmedChars: 3150,
    steps: [
      {
        step: 1,
        phase: "Dynamic Schema & Tool Routing",
        action: "Decompose user query into extraction schema & candidate URLs",
        details: "Generated Pydantic validation schema: Company, Role, Stipend, RequiredTech, Deadline. Selected tool: curl_cffi_scraper.",
        telemetry: { label: "Planning Latency", value: "240ms" },
        outputPreview: '{\n  "role": "AI / ML Engineer Intern",\n  "location": "Kuala Lumpur",\n  "required_skills": ["PyTorch", "Transformers", "Python"],\n  "window": "Mar-Jun 2027"\n}'
      },
      {
        step: 2,
        phase: "Anti-Bot Web Ingestion",
        action: "Fetch target portals via curl_cffi browser impersonation",
        details: "Impersonated Chrome 130 TLS fingerprint; bypassed Cloudflare challenge without headless Chromium overhead.",
        telemetry: { label: "Raw Ingestion", value: "54.2 KB HTML" }
      },
      {
        step: 3,
        phase: "Keyword-Window Context Trimming",
        action: "Extract 200-char semantic radii around target keywords",
        details: "Pruned boilerplates (navbars, scripts, tracking pixels). Trimmed context down from 54,200 to 3,150 characters (94.2% reduction) to fit CPU RAM KV-cache budget.",
        telemetry: { label: "Prompt Reduction", value: "94.2%" },
        outputPreview: "...[Window #1: 'Machine Learning Engineering Intern (UiTM / Public Uni Intake)... requirement: PyTorch, model fine-tuning... Start: 15 March 2027']..."
      },
      {
        step: 4,
        phase: "Local Ollama Inference (CPU-Only)",
        action: "Execute Qwen3-4B Q4_K_M GGUF local extraction",
        details: "Streamed tokens on 16GB RAM laptop with zero external API calls. Enforced strict JSON schema grammars.",
        telemetry: { label: "Generation Speed", value: "13.4 tok/s" },
        outputPreview: '{\n  "matched_listings": 3,\n  "top_match": "AI Research Lab - ML Intern",\n  "status": "Verified Active",\n  "cloud_api_cost": "$0.00"\n}'
      },
      {
        step: 5,
        phase: "Structured SQLite Persistence",
        action: "Commit validated records to local relational database",
        details: "Inserted rows into athena_research.db with deduplication hash and confidence score.",
        telemetry: { label: "DB Commit", value: "3 records inserted" }
      }
    ]
  },
  {
    id: "gpus",
    title: "Hardware Benchmark Telemetry",
    prompt: "Extract secondary market prices and FP16 VRAM bandwidth for RTX 3090 24GB vs RTX 4070 Ti Super",
    targetKeywords: ["RTX 3090", "VRAM", "bandwidth", "price", "FP16", "CUDA"],
    rawHtmlChars: 68400,
    trimmedChars: 4100,
    steps: [
      {
        step: 1,
        phase: "Dynamic Schema & Tool Routing",
        action: "Formulate hardware attribute schema",
        details: "Generated extraction keys: GPUModel, VRAM_GB, MemoryBus_bit, Bandwidth_GBs, AvgMarketPrice_MYR.",
        telemetry: { label: "Planning Latency", value: "210ms" },
        outputPreview: '{\n  "models": ["RTX 3090 24GB", "RTX 4070 Ti Super 16GB"],\n  "metrics": ["Memory Bandwidth", "Secondary Price"]\n}'
      },
      {
        step: 2,
        phase: "Anti-Bot Web Ingestion",
        action: "Scrape enthusiast marketplace & tech spec listings",
        details: "Fetched 3 forum marketplaces via HTTP/2 stream multiplexing.",
        telemetry: { label: "Raw Ingestion", value: "68.4 KB HTML" }
      },
      {
        step: 3,
        phase: "Keyword-Window Context Trimming",
        action: "Filter raw markup by GPU nomenclatures and price tags",
        details: "Eliminated user profile blocks and forum footers. Cut prompt character count from 68,400 to 4,100 chars (94.0% reduction).",
        telemetry: { label: "Prompt Reduction", value: "94.0%" },
        outputPreview: "...[Window: 'Selling used Palit RTX 3090 24GB GDDR6X 384-bit 936 GB/s... condition 9/10... RM 2,750 neg']..."
      },
      {
        step: 4,
        phase: "Local Ollama Inference (CPU-Only)",
        action: "Run local Qwen3-4B schema synthesis",
        details: "Synthesized comparative telemetry table directly into validated JSON without hallucination.",
        telemetry: { label: "Generation Speed", value: "14.1 tok/s" },
        outputPreview: '{\n  "RTX_3090": { "vram": "24GB", "bandwidth": "936 GB/s", "avg_price": "RM 2,800" },\n  "recommendation": "Optimal for 650M+ parameter local LLM/ESM-2 fine-tuning due to 24GB VRAM ceiling"\n}'
      },
      {
        step: 5,
        phase: "Structured SQLite Persistence",
        action: "Update local hardware price history",
        details: "Indexed against historical temporal trends in hardware_benchmark.db.",
        telemetry: { label: "DB Commit", value: "2 records updated" }
      }
    ]
  }
];

export const AthenaSimulator: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeStep, setActiveStep] = useState(1);
  const [isRunning, setIsRunning] = useState(false);

  const currentQuery = PRESET_QUERIES[selectedIdx];

  const handleRunTrace = () => {
    setIsRunning(true);
    setActiveStep(1);
    let step = 1;
    const interval = setInterval(() => {
      step++;
      if (step <= 5) {
        setActiveStep(step);
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 600);
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-[#0d121c] p-6 text-slate-100 shadow-xl">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-950/60 border border-emerald-800/50 text-emerald-400">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-100 text-lg">Athena Agent Execution Trace</span>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                Local-First Qwen3 4B GGUF
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              100% offline agentic workflow with dynamic JSON schema and keyword-window context budget trimming
            </p>
          </div>
        </div>

        <button
          onClick={handleRunTrace}
          disabled={isRunning}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-medium transition-all shadow-sm"
        >
          {isRunning ? (
            <>
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Running Trace...
            </>
          ) : (
            <>
              <Play className="h-3.5 w-3.5 fill-current" />
              Simulate Execution
            </>
          )}
        </button>
      </div>

      {/* Query Selector */}
      <div className="mt-5">
        <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
          Autonomous Research Scenario
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {PRESET_QUERIES.map((q, idx) => (
            <button
              key={q.id}
              onClick={() => {
                setSelectedIdx(idx);
                setActiveStep(1);
              }}
              className={`p-3 rounded-lg border text-left transition-all ${
                selectedIdx === idx
                  ? 'border-emerald-500/60 bg-emerald-950/20 ring-1 ring-emerald-500/40'
                  : 'border-slate-800 bg-slate-900/40 hover:bg-slate-900'
              }`}
            >
              <div className="font-medium text-xs text-slate-200">{q.title}</div>
              <div className="text-[11px] text-slate-400 truncate mt-1">"{q.prompt}"</div>
            </button>
          ))}
        </div>
      </div>

      {/* Context Budget Comparison Widget */}
      <div className="mt-4 rounded-lg bg-slate-950/60 border border-slate-800 p-3.5">
        <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
          <span className="font-medium text-slate-300">Prompt Context Window Trimming Efficiency</span>
          <span className="font-mono text-emerald-400 text-xs">
            {((1 - currentQuery.trimmedChars / currentQuery.rawHtmlChars) * 100).toFixed(1)}% Token Savings
          </span>
        </div>
        
        <div className="space-y-2">
          <div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400 mb-1">
              <span>Raw Scraped HTML (Untrimmed)</span>
              <span>{currentQuery.rawHtmlChars.toLocaleString()} chars (~13,550 tokens)</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-slate-600 w-full" />
            </div>
          </div>
          <div>
            <div className="flex justify-between text-[11px] font-mono text-emerald-300 mb-1">
              <span>Keyword-Window Trimmed Context (Sent to Ollama)</span>
              <span>{currentQuery.trimmedChars.toLocaleString()} chars (~780 tokens)</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${(currentQuery.trimmedChars / currentQuery.rawHtmlChars) * 100}%` }}
              />
            </div>
          </div>
        </div>
        <div className="text-[11px] text-slate-500 mt-2">
          Strict budget enforcement keeps KV-cache memory below 450 MB, preventing CPU swap thrashing on 16GB RAM hardware.
        </div>
      </div>

      {/* 5-Step Pipeline Trace */}
      <div className="mt-5">
        <div className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
          Step-by-Step Agent Pipeline
        </div>
        <div className="space-y-2.5">
          {currentQuery.steps.map((st) => {
            const isCurrent = activeStep === st.step;
            const isCompleted = activeStep > st.step;

            return (
              <div
                key={st.step}
                onClick={() => setActiveStep(st.step)}
                className={`p-3 rounded-lg border transition-all cursor-pointer ${
                  isCurrent
                    ? 'border-emerald-500/80 bg-slate-900/90 shadow-md ring-1 ring-emerald-500/30'
                    : isCompleted
                    ? 'border-slate-800/80 bg-slate-950/40 hover:bg-slate-900/50'
                    : 'border-slate-800/40 bg-slate-950/20 opacity-50'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-mono font-bold ${
                        isCompleted
                          ? 'bg-emerald-950 text-emerald-400 border border-emerald-700'
                          : isCurrent
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {isCompleted ? <CheckCircle2 className="h-4 w-4" /> : st.step}
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-200">
                        {st.phase}
                      </span>
                      <p className="text-xs text-slate-400 mt-0.5">{st.action}</p>
                    </div>
                  </div>

                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap">
                    {st.telemetry.value}
                  </span>
                </div>

                {isCurrent && (
                  <div className="mt-3 pl-8.5 space-y-2">
                    <p className="text-xs text-slate-300 leading-relaxed">{st.details}</p>
                    {st.outputPreview && (
                      <pre className="rounded bg-black/60 p-2.5 text-[11px] font-mono text-emerald-300/90 border border-emerald-950 overflow-x-auto">
                        {st.outputPreview}
                      </pre>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
