"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#35353B] bg-[#111113]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded border border-[#790B13] bg-[#790B13]/15 font-display text-xs font-bold tracking-wider text-[#FFF0DC]">
                {PERSONAL_INFO.initials}
              </span>
              <span className="font-display text-lg font-semibold text-[#F5F2EE]">
                {PERSONAL_INFO.name}
              </span>
            </div>
            <p className="text-sm text-[#B5B5BD]">{PERSONAL_INFO.title}</p>
            <p className="text-xs text-[#B5B5BD]/80">
              {PERSONAL_INFO.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anuj Mandlik on GitHub"
              className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-2 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Anuj Mandlik on LinkedIn"
              className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-2 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
            >
              <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label={`Email ${PERSONAL_INFO.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-2 text-xs font-medium text-[#F5F2EE] transition-colors hover:border-[#790B13] hover:text-[#FFF0DC]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-md border border-[#790B13]/60 bg-[#790B13]/15 px-3.5 py-2 text-xs font-medium text-[#FFF0DC] transition-colors hover:bg-[#790B13]"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Top
            </button>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-[#35353B]/70 pt-6 text-xs text-[#B5B5BD] sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PERSONAL_INFO.name}. Built with Next.js, TypeScript,
            and Tailwind CSS.
          </p>
          <div className="flex flex-wrap gap-5">
            <Link href="/#projects" className="hover:text-[#FFF0DC]">
              Case Studies
            </Link>
            <Link href="/research" className="hover:text-[#FFF0DC]">
              Research
            </Link>
            <Link href="/contact" className="hover:text-[#FFF0DC]">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
