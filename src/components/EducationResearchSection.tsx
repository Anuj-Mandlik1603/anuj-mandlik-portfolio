import Link from "next/link";
import {
  Award,
  BadgeCheck,
  BookOpen,
  ExternalLink,
  GraduationCap,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  PERSONAL_INFO,
  RESEARCH_PUBLICATION,
} from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function EducationResearchSection() {
  return (
    <section
      id="research"
      className="border-b border-[#35353B] bg-[#19191D] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Research & Publication Spotlight */}
        <div>
          <Reveal>
            <SectionHeading
              indexLabel="05 / Research & Education"
              title="Published AutoML research, academic foundation, and credentials."
              description="Peer-accessible research publication alongside undergraduate AI & Data Science studies and verified technical credentials."
            />
          </Reveal>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Publication Card */}
            <Reveal className="lg:col-span-7">
              <article className="flex h-full flex-col justify-between rounded-2xl border border-[#790B13]/60 bg-[#202024] p-6 sm:p-8">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#790B13]/20 px-3 py-1 font-mono text-xs font-medium text-[#FFF0DC] ring-1 ring-[#790B13]/60">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      {RESEARCH_PUBLICATION.status}
                    </span>
                    <span className="font-mono text-xs text-[#B5B5BD]">
                      ID: {RESEARCH_PUBLICATION.paperCode}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold leading-snug text-[#F5F2EE]">
                    {RESEARCH_PUBLICATION.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#B5B5BD]">
                    {RESEARCH_PUBLICATION.summary}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#35353B] pt-5">
                  <a
                    href={RESEARCH_PUBLICATION.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-4 py-2.5 text-xs font-semibold text-[#FFF0DC] transition-colors hover:bg-[#91121c]"
                  >
                    Read Research Paper
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <Link
                    href="/research"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#35353B] bg-[#19191D] px-4 py-2.5 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
                  >
                    Full Research View
                  </Link>
                  <Link
                    href={`/projects/${RESEARCH_PUBLICATION.associatedProjectSlug}`}
                    className="text-xs font-medium text-[#FFF0DC] underline decoration-[#790B13] underline-offset-4 hover:text-[#F5F2EE]"
                  >
                    Related AutoML Case Study
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Compact Education + Achievement Column */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Reveal delayMs={80}>
                <article className="rounded-2xl border border-[#35353B] bg-[#111113] p-6">
                  <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#FFF0DC]">
                    <GraduationCap className="h-4 w-4 text-[#790B13]" aria-hidden="true" />
                    Education
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#F5F2EE]">
                    {PERSONAL_INFO.institution}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#FFF0DC]">
                    Bachelor of Technology (B.Tech)
                  </p>
                  <p className="text-sm text-[#B5B5BD]">
                    Specialization: Artificial Intelligence and Data Science
                  </p>
                  <p className="mt-3 inline-block rounded border border-[#35353B] bg-[#19191D] px-2.5 py-1 font-mono text-xs text-[#B5B5BD]">
                    {PERSONAL_INFO.educationPeriod}
                  </p>
                </article>
              </Reveal>

              <Reveal delayMs={140}>
                {ACHIEVEMENTS.map((item) => (
                  <article
                    key={item.title}
                    className="rounded-2xl border border-[#FFF0DC]/20 bg-[#FFF0DC] p-6 text-[#111113]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-[#790B13]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                        Achievement
                      </span>
                      <span className="rounded bg-[#790B13] px-2.5 py-0.5 font-mono text-xs font-semibold text-[#FFF0DC]">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-[#111113]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#790B13]">
                      {item.award}
                    </p>
                  </article>
                ))}
              </Reveal>
            </div>
          </div>
        </div>

        {/* Certifications Compact Grid */}
        <Reveal>
          <div className="rounded-2xl border border-[#35353B] bg-[#111113] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 border-b border-[#35353B] pb-4 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2.5">
                <BadgeCheck className="h-5 w-5 text-[#790B13]" aria-hidden="true" />
                <h3 className="font-display text-xl font-bold text-[#F5F2EE]">
                  Certifications
                </h3>
              </div>
              <p className="text-xs text-[#B5B5BD]">
                Supporting credentials across AI, BI, algorithms, and databases
              </p>
            </div>

            <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert) => (
                <li
                  key={`${cert.title}-${cert.issuer}`}
                  className="flex flex-col justify-between rounded-xl border border-[#35353B]/80 bg-[#19191D] p-4"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#FFF0DC]/80">
                      {cert.category}
                    </span>
                    <p className="mt-1 text-sm font-semibold text-[#F5F2EE]">
                      {cert.title}
                    </p>
                  </div>
                  <p className="mt-3 text-xs text-[#B5B5BD]">
                    Issued by {cert.issuer}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
