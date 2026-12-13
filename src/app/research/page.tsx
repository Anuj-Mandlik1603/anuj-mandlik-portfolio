import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ExternalLink,
  Info,
} from "lucide-react";
import { PERSONAL_INFO, RESEARCH_PUBLICATION } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Research & Publication",
  description:
    "Published AutoML research paper by Anuj Mandlik: AutoML-Based Machine Learning Model Comparator and Visual Report Generator.",
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchPage() {
  return (
    <div className="bg-[#111113] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-1.5 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Portfolio
          </Link>
        </div>

        <header className="space-y-4 border-b border-[#35353B] pb-8">
          <div className="inline-flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-6 rounded-full bg-[#790B13]"
            />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FFF0DC]">
              Research & Publication
            </span>
          </div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EE] sm:text-4xl">
            Academic Research & Technical Writing
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-[#B5B5BD]">
            Published work exploring automated machine learning comparison and structured evaluation reporting.
          </p>
        </header>

        {/* Primary Publication Card */}
        <article className="rounded-2xl border border-[#790B13]/60 bg-[#19191D] p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#35353B] pb-5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#790B13]/20 px-3.5 py-1 font-mono text-xs font-medium text-[#FFF0DC] ring-1 ring-[#790B13]/60">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {RESEARCH_PUBLICATION.status}
            </span>
            <span className="font-mono text-xs text-[#B5B5BD]">
              Reference ID: {RESEARCH_PUBLICATION.paperCode}
            </span>
          </div>

          <div className="mt-6 space-y-5">
            <h2 className="font-display text-2xl font-bold leading-snug text-[#F5F2EE] sm:text-3xl">
              {RESEARCH_PUBLICATION.title}
            </h2>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#B5B5BD]">
              <span>
                Author:{" "}
                <strong className="font-semibold text-[#FFF0DC]">
                  {PERSONAL_INFO.name}
                </strong>
              </span>
              <span>
                Affiliation:{" "}
                <strong className="font-semibold text-[#F5F2EE]">
                  {PERSONAL_INFO.institution}
                </strong>
              </span>
            </div>

            <p className="text-base leading-relaxed text-[#B5B5BD]">
              {RESEARCH_PUBLICATION.summary}
            </p>

            {/* Scope & Frameworks Highlight */}
            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-xl border border-[#35353B] bg-[#111113] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]">
                  AutoML Engines
                </p>
                <p className="mt-1.5 text-sm text-[#F5F2EE]">
                  PyCaret, H2O AutoML, Auto-sklearn
                </p>
              </div>
              <div className="rounded-xl border border-[#35353B] bg-[#111113] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]">
                  Evaluation Metrics
                </p>
                <p className="mt-1.5 text-sm text-[#F5F2EE]">
                  Accuracy, F1-score, RMSE
                </p>
              </div>
              <div className="rounded-xl border border-[#35353B] bg-[#111113] p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]">
                  Diagnostic Visuals
                </p>
                <p className="mt-1.5 text-sm text-[#F5F2EE]">
                  ROC Curves, Confusion Matrices, Feature Importance
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4">
              <a
                href={RESEARCH_PUBLICATION.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-5 py-3 text-sm font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
              >
                Read Research Paper
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              <Link
                href={`/projects/${RESEARCH_PUBLICATION.associatedProjectSlug}`}
                className="inline-flex items-center gap-2 rounded-lg border border-[#35353B] bg-[#111113] px-5 py-3 text-sm font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
              >
                Explore AutoML Case Study
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#35353B] bg-[#111113] p-4 text-xs leading-relaxed text-[#B5B5BD]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]" aria-hidden="true" />
            <p>{RESEARCH_PUBLICATION.verificationNote}</p>
          </div>
        </article>
      </div>
    </div>
  );
}
