"use client";

import { useState } from "react";

interface NodeSpec {
  id: string;
  label: string;
  sublabel: string;
  detail: string;
  x: number;
  y: number;
}

const SYSTEM_NODES: NodeSpec[] = [
  {
    id: "data",
    label: "DATA & KPI ENGINE",
    sublabel: "Pandas • NumPy • SQL",
    detail: "Structured ingestion, schema inference, and automated KPI extraction.",
    x: 92,
    y: 94,
  },
  {
    id: "ml",
    label: "ML & ANOMALY CORE",
    sublabel: "Scikit-learn • AutoML",
    detail: "Isolation Forest monitoring and multi-framework model comparison.",
    x: 348,
    y: 94,
  },
  {
    id: "llm",
    label: "LLM ALIGNMENT",
    sublabel: "Post-Training • Eval",
    detail: "Instruction tuning, evaluation benchmarks, and grounded insights.",
    x: 92,
    y: 306,
  },
  {
    id: "api",
    label: "SYSTEMS & APIS",
    sublabel: "FastAPI • Streamlit",
    detail: "Modular REST services and visual analytical interfaces.",
    x: 348,
    y: 306,
  },
];

export function HeroIllustration() {
  const [activeId, setActiveId] = useState<string>("ml");
  const activeNode =
    SYSTEM_NODES.find((node) => node.id === activeId) ?? SYSTEM_NODES[1]!;

  return (
    <div className="relative mx-auto w-full max-w-122.5 select-none">
      {/* Subtle architectural frame */}
      <div className="relative overflow-hidden rounded-2xl border border-[#35353B] bg-[#19191D] p-5 shadow-2xl shadow-black/40 sm:p-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(121,11,19,0.22),transparent_68%)]"
        />

        {/* Top header bar */}
        <div className="relative z-10 mb-4 flex items-center justify-between border-b border-[#35353B]/80 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#790B13]" />
            <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFF0DC]">
              Systems Topology // AM-LAB
            </span>
          </div>
          <span className="rounded border border-[#35353B] bg-[#111113] px-2 py-0.5 font-mono text-[10px] text-[#B5B5BD]">
            B.Tech AI & DS
          </span>
        </div>

        {/* SVG Architectural System Composition */}
        <div className="relative z-10">
          <svg
            viewBox="0 0 440 390"
            role="img"
            aria-label="Conceptual AI engineering systems diagram showing connected Data, Machine Learning, LLM Alignment, and API nodes around a central core"
            className="h-auto w-full"
          >
            <defs>
              <pattern
                id="hero-grid"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 28 0 L 0 0 0 28"
                  fill="none"
                  stroke="#35353B"
                  strokeWidth="0.6"
                  strokeOpacity="0.45"
                />
              </pattern>
              <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#790B13" stopOpacity="0.7" />
                <stop offset="70%" stopColor="#790B13" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#790B13" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Background grid */}
            <rect
              x="4"
              y="4"
              width="432"
              height="382"
              rx="12"
              fill="#111113"
              stroke="#35353B"
              strokeWidth="1"
            />
            <rect
              x="4"
              y="4"
              width="432"
              height="382"
              rx="12"
              fill="url(#hero-grid)"
            />

            {/* Orbit rings */}
            <circle
              cx="220"
              cy="200"
              r="118"
              fill="none"
              stroke="#35353B"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle
              cx="220"
              cy="200"
              r="78"
              fill="url(#core-glow)"
              stroke="#790B13"
              strokeOpacity="0.5"
              strokeWidth="1.2"
              className="animate-pulse-ring"
            />

            {/* Data-flow connection paths */}
            {SYSTEM_NODES.map((node) => {
              const isSelected = node.id === activeId;
              return (
                <g key={`path-${node.id}`}>
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2="220"
                    y2="200"
                    stroke={isSelected ? "#FFF0DC" : "#35353B"}
                    strokeWidth={isSelected ? "1.6" : "1.1"}
                    strokeOpacity={isSelected ? "0.75" : "0.8"}
                  />
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2="220"
                    y2="200"
                    stroke={isSelected ? "#790B13" : "#B5B5BD"}
                    strokeWidth="1.5"
                    strokeOpacity={isSelected ? "0.95" : "0.35"}
                    className="animate-dash-flow"
                  />
                </g>
              );
            })}

            {/* Central Architect Core */}
            <g className="animate-float-subtle">
              <polygon
                points="220,148 265,174 265,226 220,252 175,226 175,174"
                fill="#202024"
                stroke="#790B13"
                strokeWidth="2"
              />
              <polygon
                points="220,162 252,181 252,219 220,238 188,219 188,181"
                fill="#790B13"
                fillOpacity="0.24"
                stroke="#FFF0DC"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <text
                x="220"
                y="196"
                textAnchor="middle"
                fill="#FFF0DC"
                fontSize="12"
                fontWeight="700"
                letterSpacing="2"
                fontFamily="var(--font-space-grotesk), sans-serif"
              >
                AI / ML
              </text>
              <text
                x="220"
                y="214"
                textAnchor="middle"
                fill="#B5B5BD"
                fontSize="9.5"
                letterSpacing="1.2"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                SYSTEMS CORE
              </text>
            </g>

            {/* Interactive Quadrant Nodes */}
            {SYSTEM_NODES.map((node) => {
              const isSelected = node.id === activeId;
              const boxWidth = 148;
              const boxHeight = 58;
              const bx = node.x - boxWidth / 2;
              const by = node.y - boxHeight / 2;

              return (
                <g
                  key={node.id}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  aria-label={`${node.label}: ${node.detail}`}
                  onClick={() => setActiveId(node.id)}
                  onMouseEnter={() => setActiveId(node.id)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveId(node.id);
                    }
                  }}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={bx}
                    y={by}
                    width={boxWidth}
                    height={boxHeight}
                    rx="9"
                    fill={isSelected ? "#202024" : "#19191D"}
                    stroke={isSelected ? "#790B13" : "#35353B"}
                    strokeWidth={isSelected ? "1.8" : "1.1"}
                  />
                  <circle
                    cx={bx + 15}
                    cy={by + 20}
                    r="3.5"
                    fill={isSelected ? "#FFF0DC" : "#790B13"}
                  />
                  <text
                    x={bx + 26}
                    y={by + 23}
                    fill={isSelected ? "#FFF0DC" : "#F5F2EE"}
                    fontSize="9.5"
                    fontWeight="600"
                    letterSpacing="0.8"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                  >
                    {node.label}
                  </text>
                  <text
                    x={bx + 14}
                    y={by + 42}
                    fill="#B5B5BD"
                    fontSize="9.5"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    {node.sublabel}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Bottom Live Inspector Readout */}
        <div className="relative z-10 mt-4 rounded-xl border border-[#35353B] bg-[#111113] px-4 py-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FFF0DC]">
              {activeNode.label}
            </span>
            <span className="font-mono text-[10px] text-[#B5B5BD]">
              Select node to inspect
            </span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[#B5B5BD]">
            {activeNode.detail}
          </p>
        </div>
      </div>
    </div>
  );
}
