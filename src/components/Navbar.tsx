"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

interface NavItem {
  label: string;
  href: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Projects", href: "/#projects", matchPrefix: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Research", href: "/research", matchPrefix: "/research" },
  { label: "Contact", href: "/contact", matchPrefix: "/contact" },
];

export function Navbar({ resumeHref }: { resumeHref: string | null }) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const mobileOpen = openForPath === pathname;

  const closeMenu = useCallback(() => {
    setOpenForPath(null);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButtonRef.current?.focus();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen, closeMenu]);

  const isActive = (item: NavItem) => {
    if (item.matchPrefix && pathname.startsWith(item.matchPrefix)) {
      return true;
    }
    if (item.label === "Home" && pathname === "/") {
      return true;
    }
    return false;
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#35353B] bg-[#111113]/92 backdrop-blur-md"
          : "border-b border-transparent bg-[#111113]/85 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-md py-1 text-[#F5F2EE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFF0DC]"
          aria-label="Anuj Mandlik — Home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md border border-[#790B13] bg-[#790B13]/15 font-display text-sm font-bold tracking-wider text-[#FFF0DC] transition-colors group-hover:bg-[#790B13]">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="font-display text-sm font-semibold tracking-tight text-[#F5F2EE]">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[11px] tracking-wide text-[#B5B5BD]">
              AI / ML Engineer
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <Link
                key={item.label}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "text-[#FFF0DC]"
                    : "text-[#B5B5BD] hover:bg-[#19191D] hover:text-[#F5F2EE]"
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-1 h-0.5 rounded-full bg-[#790B13]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          {resumeHref ? (
            <a
              href={resumeHref}
              download="Anuj_Mandlik_Resume.pdf"
              className="hidden items-center gap-1.5 rounded-md border border-[#35353B] bg-[#19191D] px-3 py-1.5 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13] hover:bg-[#202024] sm:inline-flex"
            >
              Resume PDF
              <ArrowUpRight className="h-3.5 w-3.5 text-[#B5B5BD]" aria-hidden="true" />
            </a>
          ) : null}

          <Link
            href="/contact"
            className="hidden rounded-md bg-[#790B13] px-3.5 py-2 text-xs font-semibold tracking-wide text-[#FFF0DC] transition-colors hover:bg-[#91121C] lg:inline-flex"
          >
            Get In Touch
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() =>
              setOpenForPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#35353B] bg-[#19191D] text-[#F5F2EE] transition-colors hover:border-[#790B13] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Overlay */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 top-16 z-50 flex flex-col justify-between border-t border-[#35353B] bg-[#111113] px-6 py-6 md:hidden"
        >
          <div className="flex flex-col gap-2">
            <div className="mb-2 flex items-center justify-between border-b border-[#35353B] pb-3">
              <span className="font-mono text-xs uppercase tracking-widest text-[#B5B5BD]">
                Navigation
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => {
                  closeMenu();
                  menuButtonRef.current?.focus();
                }}
                aria-label="Close navigation menu"
                className="rounded-md px-2 py-1 text-xs text-[#B5B5BD] hover:text-[#FFF0DC]"
              >
                ESC to close
              </button>
            </div>
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-lg border px-4 py-3.5 font-display text-base font-medium transition-colors ${
                    active
                      ? "border-[#790B13] bg-[#790B13]/15 text-[#FFF0DC]"
                      : "border-[#35353B]/60 bg-[#19191D] text-[#F5F2EE] hover:border-[#790B13]/60"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#B5B5BD]"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>

          <div className="space-y-3 border-t border-[#35353B] pt-5">
            {resumeHref && (
              <a
                href={resumeHref}
                download="Anuj_Mandlik_Resume.pdf"
                onClick={closeMenu}
                className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#35353B] bg-[#19191D] px-4 py-3 text-sm font-medium text-[#FFF0DC]"
              >
                Download Resume PDF
              </a>
            )}
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              onClick={closeMenu}
              className="flex w-full items-center justify-center rounded-lg bg-[#790B13] px-4 py-3 text-sm font-semibold text-[#FFF0DC]"
            >
              {PERSONAL_INFO.email}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
