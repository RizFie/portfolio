import React from 'react';

export const AmbientBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Studio Overhead Zenith Wash */}
      <div
        className="absolute inset-x-0 top-0 h-[880px]"
        style={{
          background:
            'radial-gradient(ellipse 78% 58% at 50% -6%, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.085) 45%, transparent 82%)',
        }}
      />

      {/* Secondary Ambient Depth Pools */}
      <div
        className="absolute right-[-10%] top-[32%] h-[820px] w-[820px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.09) 0%, rgba(148, 163, 184, 0.05) 45%, transparent 72%)',
        }}
      />
      <div
        className="absolute left-[-12%] top-[58%] h-[720px] w-[720px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute bottom-[-6%] left-[-8%] h-[780px] w-[780px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(16, 185, 129, 0.095) 0%, transparent 72%)',
        }}
      />

      {/* Masked Coordinate Dot & Subtle Architectural Grid Layers */}
      <div className="bg-dot-matrix absolute inset-x-0 top-0 h-[840px]" />
      <div className="bg-grid-subtle absolute inset-x-0 top-[680px] bottom-[480px]" />
      <div className="bg-dot-matrix-bottom absolute inset-x-0 bottom-0 h-[600px]" />

      {/* Precision Architectural Vector Geometry (Hero Upper-Right) */}
      <svg
        viewBox="0 0 960 800"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute right-0 top-0 h-[800px] w-[960px] max-w-none opacity-100"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 82% 76% at 68% 30%, black 35%, transparent 90%)',
          maskImage:
            'radial-gradient(ellipse 82% 76% at 68% 30%, black 35%, transparent 90%)',
        }}
      >
        {/* Concentric Orbital Arcs */}
        <circle
          cx="680"
          cy="210"
          r="185"
          stroke="rgba(148, 163, 184, 0.18)"
          strokeWidth="1"
        />
        <circle
          cx="680"
          cy="210"
          r="300"
          stroke="rgba(148, 163, 184, 0.15)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle
          cx="680"
          cy="210"
          r="415"
          stroke="rgba(148, 163, 184, 0.13)"
          strokeWidth="1"
        />
        <path
          d="M 355 460 A 405 405 0 0 1 875 30"
          stroke="rgba(56, 189, 248, 0.32)"
          strokeWidth="1.25"
        />

        {/* Subtle Axis Hairlines */}
        <line
          x1="120"
          y1="210"
          x2="960"
          y2="210"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1"
        />
        <line
          x1="680"
          y1="0"
          x2="680"
          y2="680"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth="1"
        />

        {/* Hairline Crosshairs & Intersection Nodes */}
        <g stroke="rgba(56, 189, 248, 0.35)" strokeWidth="1">
          <line x1="672" y1="210" x2="688" y2="210" />
          <line x1="680" y1="202" x2="680" y2="218" />

          <line x1="372" y1="210" x2="388" y2="210" />
          <line x1="380" y1="202" x2="380" y2="218" />

          <line x1="517" y1="472" x2="533" y2="472" />
          <line x1="525" y1="464" x2="525" y2="480" />
        </g>
        <g fill="rgba(56, 189, 248, 0.35)">
          <circle cx="680" cy="210" r="2.5" />
          <circle cx="380" cy="210" r="2.5" />
          <circle cx="525" cy="472" r="2.5" />
        </g>
      </svg>

      {/* Complementary Lower-Left Architectural Arcs */}
      <svg
        viewBox="0 0 680 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-0 h-[560px] w-[680px] max-w-none"
        style={{
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 75% at 24% 78%, black 25%, transparent 88%)',
          maskImage:
            'radial-gradient(ellipse 80% 75% at 24% 78%, black 25%, transparent 88%)',
        }}
      >
        <circle
          cx="150"
          cy="430"
          r="190"
          stroke="rgba(148, 163, 184, 0.13)"
          strokeWidth="1"
        />
        <circle
          cx="150"
          cy="430"
          r="300"
          stroke="rgba(148, 163, 184, 0.11)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <path
          d="M 40 205 A 255 255 0 0 1 395 495"
          stroke="rgba(16, 185, 129, 0.24)"
          strokeWidth="1.25"
        />
        <line
          x1="0"
          y1="430"
          x2="540"
          y2="430"
          stroke="rgba(148, 163, 184, 0.11)"
          strokeWidth="1"
        />
        <line
          x1="150"
          y1="140"
          x2="150"
          y2="560"
          stroke="rgba(148, 163, 184, 0.11)"
          strokeWidth="1"
        />
        <circle cx="150" cy="430" r="2.5" fill="rgba(16, 185, 129, 0.32)" />
      </svg>

      {/* Full-Height Editorial Margin Rails */}
      <div className="hidden xl:block mx-auto max-w-7xl h-full border-x border-slate-700/45" />
    </div>
  );
};
