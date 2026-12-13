"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { ProjectConceptualVisual } from "@/components/ProjectConceptualVisual";

interface ProjectCardProps {
  project: ProjectCaseStudy;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="group flex flex-col justify-between rounded-2xl border border-[#35353B] bg-[#202024] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#790B13]/80 sm:p-7">
      <div className="space-y-5">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#FFF0DC]">
            Project 0{index + 1}
          </span>
          <span className="rounded-full border border-[#35353B] bg-[#111113] px-3 py-0.5 text-[11px] font-medium text-[#B5B5BD]">
            {project.period}
          </span>
        </div>

        {/* Visual Schematic */}
        <ProjectConceptualVisual kind={project.visualKind} />

        {/* Title & Category */}
        <div className="space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]/90">
            {project.category}
          </p>
          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F5F2EE] transition-colors group-hover:text-[#FFF0DC]">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-[#B5B5BD]">
            {project.summary}
          </p>
        </div>

        {/* Tech Labels */}
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[#35353B] bg-[#19191D] px-2.5 py-1 font-mono text-[11px] text-[#F5F2EE]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 6 && (
            <span className="rounded border border-[#35353B] bg-[#111113] px-2.5 py-1 font-mono text-[11px] text-[#B5B5BD]">
              +{project.techStack.length - 6} more
            </span>
          )}
        </div>

        {/* Expandable Technical Workflow Preview */}
        <div className="border-t border-[#35353B]/80 pt-3">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="flex w-full items-center justify-between rounded-md py-1 text-left text-xs font-medium text-[#FFF0DC] transition-colors hover:text-[#F5F2EE]"
          >
            <span>{expanded ? "Hide architecture summary" : "Inspect workflow & capabilities"}</span>
            {expanded ? (
              <ChevronUp className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
            )}
          </button>

          {expanded && (
            <div className="mt-3 space-y-3 rounded-xl border border-[#35353B] bg-[#111113] p-4 text-xs">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#B5B5BD]">
                Conceptual Flow
              </p>
              <div className="flex flex-wrap items-center gap-1.5 text-[#FFF0DC]">
                {project.workflowSteps.map((step, stepIdx) => (
                  <span key={step.id} className="inline-flex items-center gap-1.5">
                    <span className="rounded bg-[#19191D] px-2 py-0.5 font-medium text-[#F5F2EE]">
                      {step.title}
                    </span>
                    {stepIdx < project.workflowSteps.length - 1 && (
                      <span aria-hidden="true" className="text-[#790B13]">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <ul className="space-y-1.5 pt-1 text-[#B5B5BD]">
                {project.features.slice(0, 3).map((feat) => (
                  <li key={feat} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#790B13]"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Card Actions */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#35353B] pt-5">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-4 py-2.5 text-xs font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
        >
          View Case Study
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.title} source repository on GitHub`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#35353B] bg-[#19191D] px-3.5 py-2.5 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
          >
            <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
            GitHub
            <ExternalLink className="h-3 w-3 text-[#B5B5BD]" aria-hidden="true" />
          </a>
        )}

        {project.publicationUrl && (
          <a
            href={project.publicationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read research paper for ${project.title}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#35353B] bg-[#19191D] px-3.5 py-2.5 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
          >
            <FileText className="h-3.5 w-3.5 text-[#FFF0DC]" aria-hidden="true" />
            Paper PDF
            <ExternalLink className="h-3 w-3 text-[#B5B5BD]" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
