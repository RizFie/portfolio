# Design System

<!-- impeccable:design-schema 1 -->

## Visual World: Precision Computational Slate

A restrained, high-signal engineering aesthetic built for technical recruiters and ML hiring managers. No flashy neon glows, no generic card grids, no decorative gradients. Clean typographic hierarchy, purposeful whitespace, and authentic technical artifacts (tensor dimensions, memory footprints, sequence alignments, architecture topologies).

### Palette

- **Canvas Root**: `#0a0d12` (Deep Charcoal Slate)
- **Canvas Raised / Panels**: `#10151f` (Subtle dark surface for interactive workbenches)
- **Canvas Hover / Active**: `#161d2b`
- **Border Subtle**: `#1e2738` (Precision hairline stroke)
- **Border Focus / Signal**: `#334155`
- **Text Primary**: `#f8fafc` (Slate 50 — high-contrast, crisp legibility)
- **Text Secondary**: `#94a3b8` (Slate 400 — ≥4.8:1 contrast on canvas)
- **Text Muted / Data**: `#64748b` (Slate 500 — ≥3.2:1 contrast for supporting metadata)
- **Functional Accents** (functional status and state signaling, never decorative neon wash):
  - **Pathogenic / Alert**: `#f87171` (Crimson rose)
  - **Benign / Safe / Online**: `#34d399` (Restrained emerald)
  - **Compute / Embedding / Pipeline**: `#38bdf8` (Calm sky blue)
  - **Local Model / Edge Telemetry**: `#fbbf24` (Amber indicator)

### Typography

- **Headings & Body**: `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `sans-serif`
  - Body measure strictly held between 60–75ch for effortless reading.
  - Tight tracking on large display headings (-0.025em), never below -0.04em.
  - Headings carry their own clear hierarchy without artificial eyebrows or kickers.
- **Data, Metrics & Code**: `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `monospace`
  - Tabular numerals (`font-variant-numeric: tabular-nums`) across all benchmark tables, latencies, dates, and token counts.

### Craft & Interaction Floor

- **Browser Surfaces**: Text selection styled with slate tint (`selection:bg-slate-700 selection:text-white`), custom subtle scrollbars, explicit `:focus-visible` ring (`2px solid #38bdf8`).
- **Interactive Demonstrations**:
  - Interactive mutation pathogenicity analyzer (Meta ESM-2 simulation with real biochemical logic).
  - Athena local agent dynamic planning trace & character budget trimmer.
  - Interactive system architecture flows and live latency vs. accuracy trade-off toggles.
- **Zero-Tolerance Anti-Patterns**:
  - No eyebrows / kickers above section titles.
  - No gradient text fills.
  - No uniform repeating 3-card grids.
  - No emoji standing in for technical iconography.
