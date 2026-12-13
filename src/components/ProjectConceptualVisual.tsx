import type { ProjectCaseStudy } from "@/data/portfolio";

interface Props {
  kind: ProjectCaseStudy["visualKind"];
  caption?: string;
}

export function ProjectConceptualVisual({ kind, caption }: Props) {
  return (
    <figure className="overflow-hidden rounded-xl border border-[#35353B] bg-[#111113]">
      <div className="flex items-center justify-between border-b border-[#35353B] bg-[#19191D] px-3.5 py-2">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[#FFF0DC]">
          Conceptual Architecture Schematic
        </span>
        <span className="rounded bg-[#790B13]/20 px-2 py-0.5 font-mono text-[10px] text-[#FFF0DC]">
          Illustrative
        </span>
      </div>

      <div className="p-3 sm:p-4">
        {kind === "bi-dashboard" && (
          <svg
            viewBox="0 0 420 210"
            role="img"
            aria-label="Conceptual BI pipeline diagram for AutoInsight AI showing CSV/Excel ingestion, KPI profiling, Plotly charts, and Gemini API summary"
            className="h-auto w-full"
          >
            <rect x="6" y="6" width="408" height="198" rx="8" fill="#19191D" stroke="#35353B" />
            {/* Left input card */}
            <rect x="20" y="24" width="96" height="64" rx="6" fill="#202024" stroke="#35353B" />
            <text x="30" y="44" fill="#FFF0DC" fontSize="9.5" fontWeight="600" fontFamily="monospace">
              CSV / XLSX
            </text>
            <rect x="30" y="54" width="76" height="6" rx="2" fill="#35353B" />
            <rect x="30" y="66" width="54" height="6" rx="2" fill="#35353B" />

            {/* Middle KPI & Chart conceptual blocks */}
            <rect x="134" y="24" width="136" height="64" rx="6" fill="#202024" stroke="#790B13" />
            <text x="146" y="43" fill="#FFF0DC" fontSize="9.5" fontWeight="600" fontFamily="monospace">
              KPI + TREND ENGINE
            </text>
            <path
              d="M 146 74 L 172 64 L 196 68 L 222 50 L 254 44"
              fill="none"
              stroke="#FFF0DC"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="222" cy="50" r="3" fill="#790B13" stroke="#FFF0DC" strokeWidth="1" />

            {/* Right Gemini AI output */}
            <rect x="288" y="24" width="112" height="162" rx="6" fill="#202024" stroke="#790B13" />
            <rect x="288" y="24" width="112" height="24" rx="6" fill="#790B13" fillOpacity="0.3" />
            <text x="298" y="40" fill="#FFF0DC" fontSize="9" fontWeight="600" fontFamily="monospace">
              GEMINI SUMMARY
            </text>
            <rect x="298" y="60" width="92" height="6" rx="2" fill="#FFF0DC" fillOpacity="0.65" />
            <rect x="298" y="74" width="84" height="5" rx="2" fill="#B5B5BD" fillOpacity="0.45" />
            <rect x="298" y="86" width="88" height="5" rx="2" fill="#B5B5BD" fillOpacity="0.45" />
            <rect x="298" y="106" width="92" height="24" rx="4" fill="#111113" stroke="#35353B" />
            <text x="305" y="121" fill="#FFF0DC" fontSize="8" fontFamily="monospace">
              + Recommendations
            </text>
            <rect x="298" y="140" width="92" height="24" rx="4" fill="#111113" stroke="#35353B" />
            <text x="305" y="155" fill="#B5B5BD" fontSize="8" fontFamily="monospace">
              + Anomaly Alerts
            </text>

            {/* Bottom conceptual Plotly bar strip */}
            <rect x="20" y="104" width="250" height="82" rx="6" fill="#111113" stroke="#35353B" />
            <text x="32" y="122" fill="#B5B5BD" fontSize="8.5" fontFamily="monospace">
              VISUALIZATION LAYER (PLOTLY / SEABORN)
            </text>
            <rect x="36" y="148" width="22" height="26" rx="2" fill="#35353B" />
            <rect x="68" y="138" width="22" height="36" rx="2" fill="#790B13" />
            <rect x="100" y="144" width="22" height="30" rx="2" fill="#35353B" />
            <rect x="132" y="130" width="22" height="44" rx="2" fill="#FFF0DC" fillOpacity="0.85" />
            <rect x="164" y="142" width="22" height="32" rx="2" fill="#790B13" />
            <rect x="196" y="135" width="22" height="39" rx="2" fill="#35353B" />
            <rect x="228" y="152" width="22" height="22" rx="2" fill="#35353B" />
          </svg>
        )}

        {kind === "automl-matrix" && (
          <svg
            viewBox="0 0 420 210"
            role="img"
            aria-label="Conceptual AutoML pipeline schematic showing PyCaret, H2O AutoML, and Auto-sklearn feeding evaluation metrics and visual comparison reports"
            className="h-auto w-full"
          >
            <rect x="6" y="6" width="408" height="198" rx="8" fill="#19191D" stroke="#35353B" />
            {/* AutoML Engine Nodes */}
            {[
              { y: 24, label: "PyCaret" },
              { y: 78, label: "H2O AutoML" },
              { y: 132, label: "Auto-sklearn" },
            ].map((item) => (
              <g key={item.label}>
                <rect x="20" y={item.y} width="106" height="42" rx="6" fill="#202024" stroke="#35353B" />
                <circle cx="34" cy={item.y + 21} r="3.5" fill="#790B13" />
                <text x="44" y={item.y + 24} fill="#F5F2EE" fontSize="9.5" fontWeight="600" fontFamily="monospace">
                  {item.label}
                </text>
                <line x1="126" y1={item.y + 21} x2="164" y2="99" stroke="#790B13" strokeWidth="1.2" strokeDasharray="3 3" />
              </g>
            ))}

            {/* Central Evaluator */}
            <rect x="164" y="54" width="102" height="90" rx="8" fill="#202024" stroke="#790B13" strokeWidth="1.5" />
            <text x="215" y="78" textAnchor="middle" fill="#FFF0DC" fontSize="9" fontWeight="700" fontFamily="monospace">
              EVALUATION
            </text>
            <text x="215" y="98" textAnchor="middle" fill="#B5B5BD" fontSize="8.5" fontFamily="monospace">
              Accuracy • F1
            </text>
            <text x="215" y="114" textAnchor="middle" fill="#B5B5BD" fontSize="8.5" fontFamily="monospace">
              RMSE • ROC
            </text>
            <text x="215" y="130" textAnchor="middle" fill="#B5B5BD" fontSize="8.5" fontFamily="monospace">
              Feature Imp.
            </text>

            <line x1="266" y1="99" x2="294" y2="99" stroke="#FFF0DC" strokeWidth="1.3" />

            {/* Right Visual Report Blocks */}
            <rect x="294" y="24" width="106" height="74" rx="6" fill="#111113" stroke="#35353B" />
            <text x="304" y="41" fill="#FFF0DC" fontSize="8.5" fontFamily="monospace">
              ROC CONCEPT
            </text>
            <path d="M 308 86 Q 320 46 386 44" fill="none" stroke="#FFF0DC" strokeWidth="1.8" />
            <line x1="308" y1="86" x2="386" y2="44" stroke="#35353B" strokeDasharray="3 3" />

            <rect x="294" y="108" width="106" height="78" rx="6" fill="#111113" stroke="#35353B" />
            <text x="304" y="125" fill="#FFF0DC" fontSize="8.5" fontFamily="monospace">
              CONFUSION GRID
            </text>
            <rect x="314" y="134" width="28" height="20" rx="2" fill="#790B13" />
            <rect x="348" y="134" width="28" height="20" rx="2" fill="#202024" stroke="#35353B" />
            <rect x="314" y="158" width="28" height="20" rx="2" fill="#202024" stroke="#35353B" />
            <rect x="348" y="158" width="28" height="20" rx="2" fill="#FFF0DC" fillOpacity="0.8" />
          </svg>
        )}

        {kind === "telemetry-monitor" && (
          <svg
            viewBox="0 0 420 210"
            role="img"
            aria-label="Conceptual telemetry architecture diagram for FailureGuardAI showing 5 metric signals, FastAPI ingest/predict endpoints, Isolation Forest model, and status thresholds"
            className="h-auto w-full"
          >
            <rect x="6" y="6" width="408" height="198" rx="8" fill="#19191D" stroke="#35353B" />
            {/* Left Signal List */}
            <rect x="20" y="24" width="112" height="162" rx="6" fill="#111113" stroke="#35353B" />
            <text x="30" y="42" fill="#FFF0DC" fontSize="8.5" fontWeight="600" fontFamily="monospace">
              POST /ingest
            </text>
            {[
              "cpu_usage",
              "memory_usage",
              "response_time",
              "disk_io",
              "network_latency",
            ].map((sig, idx) => (
              <g key={sig}>
                <rect x="30" y={56 + idx * 24} width="92" height="18" rx="3" fill="#202024" stroke="#35353B" />
                <text x="36" y={68 + idx * 24} fill="#B5B5BD" fontSize="8" fontFamily="monospace">
                  {sig}
                </text>
              </g>
            ))}

            {/* Middle Isolation Forest Engine */}
            <line x1="132" y1="105" x2="156" y2="105" stroke="#790B13" strokeWidth="1.5" />
            <rect x="156" y="46" width="114" height="118" rx="8" fill="#202024" stroke="#790B13" strokeWidth="1.5" />
            <text x="213" y="70" textAnchor="middle" fill="#FFF0DC" fontSize="9" fontWeight="700" fontFamily="monospace">
              ISOLATION FOREST
            </text>
            <text x="213" y="88" textAnchor="middle" fill="#B5B5BD" fontSize="8" fontFamily="monospace">
              FastAPI + SQLite
            </text>
            <rect x="170" y="102" width="86" height="16" rx="3" fill="#111113" stroke="#35353B" />
            <text x="213" y="113" textAnchor="middle" fill="#F5F2EE" fontSize="7.5" fontFamily="monospace">
              GET /predict
            </text>
            <rect x="170" y="124" width="86" height="16" rx="3" fill="#111113" stroke="#35353B" />
            <text x="213" y="135" textAnchor="middle" fill="#F5F2EE" fontSize="7.5" fontFamily="monospace">
              GET /history
            </text>

            {/* Right Status Classification Thresholds */}
            <line x1="270" y1="105" x2="292" y2="105" stroke="#FFF0DC" strokeWidth="1.4" />
            <rect x="292" y="24" width="108" height="162" rx="6" fill="#111113" stroke="#35353B" />
            <text x="302" y="42" fill="#FFF0DC" fontSize="8.5" fontWeight="600" fontFamily="monospace">
              ALERT STATES
            </text>
            <rect x="302" y="58" width="88" height="30" rx="4" fill="#202024" stroke="#35353B" />
            <text x="310" y="71" fill="#F5F2EE" fontSize="8" fontWeight="600" fontFamily="monospace">
              Normal
            </text>
            <text x="310" y="82" fill="#B5B5BD" fontSize="7.5" fontFamily="monospace">
              score &lt; 0.3
            </text>

            <rect x="302" y="96" width="88" height="30" rx="4" fill="#202024" stroke="#FFF0DC" strokeOpacity="0.45" />
            <text x="310" y="109" fill="#FFF0DC" fontSize="8" fontWeight="600" fontFamily="monospace">
              Warning
            </text>
            <text x="310" y="120" fill="#B5B5BD" fontSize="7.5" fontFamily="monospace">
              0.3 – 0.6
            </text>

            <rect x="302" y="134" width="88" height="30" rx="4" fill="#790B13" fillOpacity="0.35" stroke="#790B13" />
            <text x="310" y="147" fill="#FFF0DC" fontSize="8" fontWeight="600" fontFamily="monospace">
              Abnormal
            </text>
            <text x="310" y="158" fill="#FFF0DC" fontSize="7.5" fontFamily="monospace">
              score &gt; 0.6
            </text>
          </svg>
        )}
      </div>

      {caption && (
        <figcaption className="border-t border-[#35353B]/70 bg-[#19191D]/60 px-3.5 py-2 text-[11px] leading-relaxed text-[#B5B5BD]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
