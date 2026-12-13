import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      className="border-b border-[#35353B] bg-[#19191D] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            indexLabel="03 / Experience"
            title="Applied ML, LLM post-training, and data science internships."
            description="Hands-on engineering contributions across remote AI/ML teams and social-sector analytics."
          />
        </Reveal>

        <div className="relative mt-12 space-y-6 before:absolute before:left-5 before:top-4 before:bottom-4 before:hidden before:w-px before:bg-[#35353B] md:before:block">
          {EXPERIENCE_TIMELINE.map((entry, idx) => (
            <Reveal key={entry.id} delayMs={idx * 80}>
              <article className="relative md:pl-14">
                {/* Timeline node marker */}
                <span
                  aria-hidden="true"
                  className="absolute left-3 top-7 hidden h-4 w-4 items-center justify-center rounded-full border-2 border-[#790B13] bg-[#111113] md:flex"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FFF0DC]" />
                </span>

                <div className="rounded-2xl border border-[#35353B] bg-[#202024] p-6 transition-colors hover:border-[#790B13]/70 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 border-b border-[#35353B]/80 pb-5 sm:flex-row sm:items-center">
                    <div className="flex items-start gap-4">
                      {/* Typographic Monogram Mark (no invented employer logos) */}
                      <div
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#790B13]/60 bg-[#790B13]/15 font-display text-sm font-bold tracking-wider text-[#FFF0DC]"
                      >
                        {entry.monogram}
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F5F2EE]">
                          {entry.role}
                        </h3>
                        <p className="mt-0.5 flex items-center gap-2 text-sm font-medium text-[#FFF0DC]">
                          <Briefcase className="h-3.5 w-3.5 text-[#790B13]" aria-hidden="true" />
                          {entry.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#B5B5BD]">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#35353B] bg-[#111113] px-3 py-1.5 font-mono text-[#FFF0DC]">
                        <Calendar className="h-3.5 w-3.5 text-[#790B13]" aria-hidden="true" />
                        {entry.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#35353B] bg-[#19191D] px-3 py-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#B5B5BD]" aria-hidden="true" />
                        {entry.location} • {entry.workMode}
                      </span>
                    </div>
                  </div>

                  {entry.highlights && entry.highlights.length > 0 ? (
                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#B5B5BD]">
                      {entry.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#790B13]"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-xs italic text-[#B5B5BD]/85">
                      Role, tenure, location, and remote work mode confirmed. Detailed responsibilities have not been listed yet.
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
