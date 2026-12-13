"use client";

import { useState } from "react";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "@/components/SocialIcons";
import {
  FEATURED_PROJECTS,
  PERSONAL_INFO,
  VERIFIED_GITHUB_REPOS,
  type ProjectCategoryFilter,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";

const FILTERS: ProjectCategoryFilter[] = [
  "All",
  "AI & GenAI",
  "AutoML & Research",
  "ML & Monitoring",
];

export function FeaturedProjects() {
  const [selectedFilter, setSelectedFilter] =
    useState<ProjectCategoryFilter>("All");
  const [showAllRepos, setShowAllRepos] = useState(false);

  const visibleProjects =
    selectedFilter === "All"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.filterCategory === selectedFilter);

  return (
    <section
      id="projects"
      className="border-b border-[#35353B] bg-[#111113] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              indexLabel="02 / Featured Projects"
              title="Systems engineered for analytics, AutoML, and reliability."
              description="Three completed engineering projects with interactive architectural breakdowns. External repositories and papers are linked only where directly verified."
            />
          </Reveal>

          {/* Category Filter Pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const active = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  aria-pressed={active}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#790B13] bg-[#790B13] text-[#FFF0DC]"
                      : "border-[#35353B] bg-[#19191D] text-[#B5B5BD] hover:border-[#790B13]/60 hover:text-[#F5F2EE]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>

        {/* Verified GitHub Repository Showcase (Optional Secondary Index) */}
        <div className="mt-14 rounded-2xl border border-[#35353B] bg-[#19191D] p-6 sm:p-7">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFF0DC]">
                <FolderGit2 className="h-4 w-4 text-[#790B13]" aria-hidden="true" />
                Verified Public GitHub Index
              </div>
              <p className="text-sm text-[#B5B5BD]">
                Additional public repositories verified on{" "}
                <span className="font-mono text-[#F5F2EE]">
                  github.com/Anuj-Mandlik1603
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowAllRepos((prev) => !prev)}
                aria-expanded={showAllRepos}
                className="rounded-lg border border-[#35353B] bg-[#111113] px-3.5 py-2 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13]"
              >
                {showAllRepos ? "Collapse Repository List" : `Browse ${VERIFIED_GITHUB_REPOS.length} Public Repos`}
              </button>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#790B13]/20 px-3.5 py-2 text-xs font-semibold text-[#FFF0DC] ring-1 ring-[#790B13]/60 transition-colors hover:bg-[#790B13]"
              >
                <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub Profile
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>

          {showAllRepos && (
            <div className="mt-6 grid gap-3 border-t border-[#35353B] pt-6 sm:grid-cols-2 lg:grid-cols-3">
              {VERIFIED_GITHUB_REPOS.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between rounded-xl border border-[#35353B] bg-[#111113] p-4 transition-colors hover:border-[#790B13]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-[#FFF0DC] group-hover:underline">
                        {repo.name}
                      </span>
                      <ExternalLink
                        className="h-3.5 w-3.5 text-[#B5B5BD]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#B5B5BD]">
                      {repo.summary}
                    </p>
                  </div>
                  <span className="mt-3 inline-block font-mono text-[10px] uppercase tracking-wider text-[#B5B5BD]/80">
                    {repo.language}
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
