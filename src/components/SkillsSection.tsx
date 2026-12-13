import { SKILL_CATEGORIES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-[#35353B] bg-[#111113] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            indexLabel="04 / Technical Skills"
            title="Tools, languages, and frameworks across the stack."
            description="Technologies drawn directly from documented coursework, internships, and projects—organized by practical context rather than arbitrary percentages."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <Reveal key={category.id} delayMs={idx * 55}>
              <section
                aria-labelledby={`skill-cat-${category.id}`}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#35353B] bg-[#19191D] p-6 transition-colors hover:border-[#790B13]/60"
              >
                <div>
                  <div className="border-b border-[#35353B]/80 pb-4">
                    <h3
                      id={`skill-cat-${category.id}`}
                      className="font-display text-lg font-bold text-[#F5F2EE]"
                    >
                      {category.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#B5B5BD]">
                      {category.subtitle}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex flex-col gap-1 rounded-lg border border-[#35353B]/60 bg-[#111113]/70 px-3 py-2 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                      >
                        <span className="text-sm font-medium text-[#FFF0DC]">
                          {item.name}
                        </span>
                        {item.context && (
                          <span className="font-mono text-[10px] text-[#B5B5BD] sm:text-right">
                            {item.context}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
