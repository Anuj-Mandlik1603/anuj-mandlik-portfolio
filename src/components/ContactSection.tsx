import { ExternalLink, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { ContactForm } from "@/components/ContactForm";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";

interface ContactSectionProps {
  providerConfigured: boolean;
  isDedicatedPage?: boolean;
}

export function ContactSection({
  providerConfigured,
  isDedicatedPage = false,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="bg-[#111113] py-16 sm:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="space-y-6 lg:col-span-5">
            {isDedicatedPage ? (
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-6 rounded-full bg-[#790B13]"
                  />
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#FFF0DC]">
                    Contact
                  </span>
                </div>
                <h1 className="font-display text-3xl font-bold tracking-tight text-[#F5F2EE] sm:text-4xl">
                  Have an interesting problem to solve?
                </h1>
                <p className="text-base leading-relaxed text-[#B5B5BD] sm:text-lg">
                  I’m interested in meaningful engineering challenges, AI-driven projects, and opportunities to build useful technology.
                </p>
              </div>
            ) : (
              <SectionHeading
                indexLabel="06 / Contact"
                title="Have an interesting problem to solve?"
                description="I’m interested in meaningful engineering challenges, AI-driven projects, and opportunities to build useful technology."
              />
            )}

            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex items-center justify-between rounded-xl border border-[#35353B] bg-[#19191D] p-4 transition-colors hover:border-[#790B13]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#790B13]/20 text-[#FFF0DC]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                      Email
                    </p>
                    <p className="break-all text-sm font-semibold text-[#F5F2EE]">
                      {PERSONAL_INFO.email}
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#35353B] bg-[#19191D] p-4 transition-colors hover:border-[#790B13]"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#790B13]/20 text-[#FFF0DC]">
                    <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-[#F5F2EE]">
                      Anuj Mandlik
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#35353B] bg-[#19191D] p-4 transition-colors hover:border-[#790B13]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#790B13]/20 text-[#FFF0DC]">
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                      GitHub
                    </p>
                    <p className="break-all text-sm font-semibold text-[#F5F2EE]">
                      github.com/Anuj-Mandlik1603
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
              </a>

              <div className="flex items-center gap-3 rounded-xl border border-[#35353B]/70 bg-[#19191D]/60 px-4 py-3 text-xs text-[#B5B5BD]">
                <MapPin className="h-4 w-4 shrink-0 text-[#790B13]" aria-hidden="true" />
                <span>{PERSONAL_INFO.location}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="lg:col-span-7">
            <ContactForm providerConfigured={providerConfigured} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
