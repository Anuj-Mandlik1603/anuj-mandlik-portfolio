import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileText,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import type { ProjectCaseStudy } from "@/data/portfolio";
import { FEATURED_PROJECTS } from "@/data/portfolio";
import { InteractiveWorkflowDiagram } from "@/components/InteractiveWorkflowDiagram";
import { ProjectConceptualVisual } from "@/components/ProjectConceptualVisual";

interface ProjectCaseStudyViewProps {
  project: ProjectCaseStudy;
}

export function ProjectCaseStudyView({ project }: ProjectCaseStudyViewProps) {
  const otherProjects = FEATURED_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <article className="bg-[#111113] pb-20 pt-10 sm:pt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Breadcrumb */}
        <div>
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-1.5 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Projects
          </Link>
        </div>

        {/* Header */}
        <header className="grid gap-8 border-b border-[#35353B] pb-12 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full bg-[#790B13]/20 px-3 py-1 font-mono text-xs font-medium text-[#FFF0DC] ring-1 ring-[#790B13]/60">
                {project.category}
              </span>
              <span className="rounded-full border border-[#35353B] bg-[#19191D] px-3 py-1 font-mono text-xs text-[#B5B5BD]">
                {project.period}
              </span>
              <span className="rounded-full border border-[#35353B] bg-[#19191D] px-3 py-1 font-mono text-xs text-[#F5F2EE]">
                Status: {project.status}
              </span>
            </div>

            <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#F5F2EE] sm:text-4xl lg:text-5xl">
              {project.fullName}
            </h1>

            <p className="text-base leading-relaxed text-[#B5B5BD] sm:text-lg">
              {project.summary}
            </p>

            {/* Verified External Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-4 py-2.5 text-xs font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
                >
                  <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  {project.githubLabel ?? "View Repository on GitHub"}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.publicationUrl && (
                <a
                  href={project.publicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-4 py-2.5 text-xs font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Read Official Paper PDF
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}

              {project.slug === "automl-model-comparator" && (
                <Link
                  href="/research"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#35353B] bg-[#19191D] px-4 py-2.5 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13]"
                >
                  Research Context
                </Link>
              )}

              {!project.githubUrl && (
                <span className="rounded-lg border border-[#35353B] bg-[#19191D] px-3.5 py-2 text-xs text-[#B5B5BD]">
                  Public repository not linked (unavailable on GitHub)
                </span>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ProjectConceptualVisual
              kind={project.visualKind}
              caption={project.visualCaption}
            />
          </div>
        </header>

        {/* Problem & Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-7">
            <span className="font-mono text-xs uppercase tracking-widest text-[#FFF0DC]">
              01 // Problem Addressed
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#F5F2EE]">
              Why this system was needed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#B5B5BD]">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-2xl border border-[#FFF0DC]/20 bg-[#FFF0DC] p-6 text-[#111113] sm:p-7">
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#790B13]">
              02 // Engineering Solution
            </span>
            <h2 className="mt-2 font-display text-xl font-bold text-[#111113]">
              Architecture & approach
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B3D3A]">
              {project.proposedSolution}
            </p>
          </div>
        </section>

        {/* Interactive Conceptual Workflow */}
        <section>
          <InteractiveWorkflowDiagram
            title={project.workflowTitle}
            disclaimer={project.workflowDisclaimer}
            steps={project.workflowSteps}
          />
        </section>

        {/* Capabilities + Stack + Modules */}
        <section className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#F5F2EE]">
                Documented Capabilities
              </h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#B5B5BD]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-7">
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-[#790B13]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#F5F2EE]">
                  Core Modules & Components
                </h2>
              </div>
              <div className="mt-4 space-y-3">
                {project.technicalModules.map((mod) => (
                  <div
                    key={mod.name}
                    className="rounded-xl border border-[#35353B] bg-[#111113] p-4"
                  >
                    <p className="break-words font-mono text-xs font-semibold text-[#FFF0DC]">
                      {mod.name}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#B5B5BD]">
                      {mod.purpose}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#35353B] bg-[#202024] p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold text-[#F5F2EE]">
                Technology Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#35353B] bg-[#111113] px-3 py-1.5 font-mono text-xs text-[#FFF0DC]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-7">
              <h2 className="font-display text-lg font-bold text-[#F5F2EE]">
                Scope & Verification Note
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-[#B5B5BD]">
                This case study documents the system architecture, tools, and workflow defined for{" "}
                <span className="text-[#FFF0DC]">{project.title}</span>. No live public URL, synthetic performance benchmark, or unverified deployment metric is claimed.
              </p>
            </div>
          </aside>
        </section>

        {/* Explore Other Case Studies */}
        <section className="border-t border-[#35353B] pt-10">
          <h2 className="font-display text-xl font-bold text-[#F5F2EE]">
            More Case Studies
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {otherProjects.map((other) => (
              <Link
                key={other.slug}
                href={`/projects/${other.slug}`}
                className="group flex items-center justify-between rounded-xl border border-[#35353B] bg-[#19191D] p-5 transition-colors hover:border-[#790B13]"
              >
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#FFF0DC]">
                    {other.filterCategory}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#F5F2EE] group-hover:text-[#FFF0DC]">
                    {other.title}
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 text-[#B5B5BD] transition-transform group-hover:translate-x-1 group-hover:text-[#FFF0DC]"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
