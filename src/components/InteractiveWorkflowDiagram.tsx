"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { WorkflowStep } from "@/data/portfolio";

interface InteractiveWorkflowDiagramProps {
  title: string;
  disclaimer: string;
  steps: WorkflowStep[];
}

export function InteractiveWorkflowDiagram({
  title,
  disclaimer,
  steps,
}: InteractiveWorkflowDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(steps[0]?.id ?? "");
  const activeStep = steps.find((s) => s.id === selectedId) ?? steps[0];

  if (!activeStep) return null;

  return (
    <div className="rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-8">
      <div className="flex flex-col justify-between gap-2 border-b border-[#35353B] pb-4 sm:flex-row sm:items-center">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-widest text-[#FFF0DC]">
            Interactive System Pipeline
          </span>
          <h2 className="mt-1 font-display text-xl font-bold text-[#F5F2EE]">
            {title}
          </h2>
        </div>
        <span className="rounded-full border border-[#35353B] bg-[#111113] px-3 py-1 font-mono text-[11px] text-[#B5B5BD]">
          Click any stage to inspect
        </span>
      </div>

      {/* Pipeline Steps Strip */}
      <div
        role="tablist"
        aria-label={title}
        className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center"
      >
        {steps.map((step, idx) => {
          const isSelected = step.id === activeStep.id;
          return (
            <div
              key={step.id}
              className="flex flex-1 flex-col items-stretch gap-3 lg:flex-row lg:items-center"
            >
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(step.id)}
                className={`flex flex-1 flex-col items-start rounded-xl border p-4 text-left transition-all ${
                  isSelected
                    ? "border-[#790B13] bg-[#790B13]/20 text-[#FFF0DC] shadow-md shadow-black/25"
                    : "border-[#35353B] bg-[#111113] text-[#F5F2EE] hover:border-[#790B13]/60"
                }`}
              >
                <span className="font-mono text-[11px] font-semibold text-[#FFF0DC]">
                  STAGE {step.label}
                </span>
                <span className="mt-1 font-display text-sm font-bold">
                  {step.title}
                </span>
              </button>

              {idx < steps.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="hidden h-4 w-4 shrink-0 text-[#790B13] lg:block"
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Stage Details */}
      <div
        role="tabpanel"
        className="mt-6 rounded-xl border border-[#35353B] bg-[#111113] p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="rounded bg-[#790B13] px-2 py-0.5 font-mono text-xs font-bold text-[#FFF0DC]">
              {activeStep.label}
            </span>
            <h3 className="font-display text-lg font-semibold text-[#F5F2EE]">
              {activeStep.title}
            </h3>
          </div>
          {activeStep.artifacts && activeStep.artifacts.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {activeStep.artifacts.map((artifact) => (
                <span
                  key={artifact}
                  className="rounded border border-[#35353B] bg-[#19191D] px-2.5 py-0.5 font-mono text-[11px] text-[#FFF0DC]"
                >
                  {artifact}
                </span>
              ))}
            </div>
          )}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[#B5B5BD]">
          {activeStep.detail}
        </p>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#B5B5BD]/85">
        {disclaimer}
      </p>
    </div>
  );
}
