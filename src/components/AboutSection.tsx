import { GraduationCap, Layers, MapPin, Sparkles } from "lucide-react";
import { ABOUT_CONTENT, PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[#35353B] bg-[#19191D] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            indexLabel="01 / About"
            title="Engineering practical AI systems from data to deployment."
            description={ABOUT_CONTENT.lead}
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Warm Ivory Cream Editorial Profile Panel (Light contrast accent) */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#FFF0DC]/20 bg-[#FFF0DC] p-6 text-[#111113] shadow-xl sm:p-8">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-[#111113]/15 pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#790B13]">
                    Profile Snapshot
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#790B13] font-display text-xs font-bold text-[#FFF0DC]">
                    {PERSONAL_INFO.initials}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-2xl font-bold tracking-tight text-[#111113]">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#790B13]">
                    {PERSONAL_INFO.title}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#111113]/15 pt-4 text-sm">
                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#111113]">
                        {PERSONAL_INFO.institution}
                      </p>
                      <p className="text-[#4B3D3A]">
                        {PERSONAL_INFO.educationShort}
                      </p>
                      <p className="text-xs text-[#4B3D3A]">
                        {PERSONAL_INFO.educationPeriod}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#790B13]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-[#111113]">Location</p>
                      <p className="text-[#4B3D3A]">{PERSONAL_INFO.location}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-[#111113]/15 pt-5">
                <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#790B13]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Focus Domains
                </p>
                <div className="flex flex-wrap gap-2">
                  {ABOUT_CONTENT.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#111113]/15 bg-[#111113]/5 px-2.5 py-1 text-xs font-medium text-[#111113]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Structured 4-Pillar Engineering Perspective */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {ABOUT_CONTENT.pillars.map((pillar, idx) => (
              <Reveal key={pillar.label} delayMs={idx * 70}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-[#35353B] bg-[#202024] p-6 transition-colors hover:border-[#790B13]/70">
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs uppercase tracking-widest text-[#FFF0DC]">
                        0{idx + 1}
                      </span>
                      <Layers
                        className="h-4 w-4 text-[#790B13]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-[#F5F2EE]">
                      {pillar.label}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B5B5BD]">
                      {pillar.body}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
