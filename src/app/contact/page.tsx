import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ContactSection } from "@/components/ContactSection";
import { isContactProviderConfigured } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Anuj Mandlik regarding AI/ML engineering roles, software development, and research collaboration.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  const providerConfigured = isContactProviderConfigured();

  return (
    <div className="bg-[#111113] pt-8 sm:pt-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border border-[#35353B] bg-[#19191D] px-3.5 py-1.5 text-xs font-medium text-[#FFF0DC] transition-colors hover:border-[#790B13]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>

      <ContactSection providerConfigured={providerConfigured} isDedicatedPage />
    </div>
  );
}
