import Link from "next/link";
import { ArrowRight, BookOpen, Download, Mail, MapPin } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";
import { HeroIllustration } from "@/components/HeroIllustration";

interface HeroSectionProps {
  resumeHref: string | null;
}

export function HeroSection({ resumeHref }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#35353B] bg-[#111113] bg-architect-grid scroll-mt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-crimson-radial"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Introduction, Headline, Description, CTAs */}
          <div className="space-y-7 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#790B13]/60 bg-[#790B13]/15 px-3.5 py-1 font-mono text-xs font-medium tracking-wide text-[#FFF0DC]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FFF0DC]" />
                {PERSONAL_INFO.title}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#35353B] bg-[#19191D] px-3 py-1 text-xs text-[#B5B5BD]">
                <MapPin className="h-3.5 w-3.5 text-[#FFF0DC]" aria-hidden="true" />
                {PERSONAL_INFO.location}
              </span>
            </div>

            <div className="space-y-5">
              <h1 className="font-display text-3xl font-bold leading-[1.1] tracking-tight text-[#F5F2EE] sm:text-5xl lg:text-[3.35rem]">
                {PERSONAL_INFO.heroHeadline}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-[#B5B5BD] sm:text-lg">
                {PERSONAL_INFO.heroIntro}
              </p>
            </div>

            {/* Calls to Action */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#790B13] px-5 py-3 text-sm font-semibold text-[#FFF0DC] shadow-lg shadow-[#790B13]/25 transition-all hover:-translate-y-0.5 hover:bg-[#91121c]"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/research"
                className="inline-flex items-center gap-2 rounded-lg border border-[#35353B] bg-[#19191D] px-5 py-3 text-sm font-semibold text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
              >
                <BookOpen className="h-4 w-4 text-[#FFF0DC]" aria-hidden="true" />
                View Research
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#35353B] bg-transparent px-5 py-3 text-sm font-semibold text-[#F5F2EE] transition-colors hover:border-[#FFF0DC]/50 hover:bg-[#19191D]"
              >
                <Mail className="h-4 w-4 text-[#B5B5BD]" aria-hidden="true" />
                Get In Touch
              </Link>

              {resumeHref && (
                <a
                  href={resumeHref}
                  download="Anuj_Mandlik_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#FFF0DC]/30 bg-[#FFF0DC]/10 px-4 py-3 text-sm font-medium text-[#FFF0DC] transition-colors hover:bg-[#FFF0DC]/20"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              )}
            </div>

            {/* Verified Academic & Focus Strip */}
            <dl className="grid grid-cols-1 gap-4 border-t border-[#35353B]/80 pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                  Degree Program
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F2EE]">
                  B.Tech AI & Data Science
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                  University
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F2EE]">
                  {PERSONAL_INFO.institution} (’28)
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#B5B5BD]">
                  Core Focus
                </dt>
                <dd className="mt-1 text-sm font-medium text-[#F5F2EE]">
                  ML, LLM Eval & Analytics
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Original Interactive Systems Illustration */}
          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
      </div>
    </section>
  );
}
