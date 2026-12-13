import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { PERSONAL_INFO } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import { getResumeAvailability } from "@/lib/resume";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Anuj Mandlik | AI/ML Engineer & Software Developer",
    template: "%s | Anuj Mandlik",
  },
  description:
    "Explore Anuj Mandlik’s AI/ML projects, software engineering work, research publication, and professional experience.",
  keywords: [
    "Anuj Mandlik",
    "AI/ML Engineer",
    "Software Developer",
    "Machine Learning",
    "LLM Post-Training",
    "AutoInsight AI",
    "FailureGuardAI",
    "AutoML",
    "Sanjivani University",
  ],
  authors: [{ name: PERSONAL_INFO.name, url: PERSONAL_INFO.githubUrl }],
  creator: PERSONAL_INFO.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: `${PERSONAL_INFO.name} Portfolio`,
    title: "Anuj Mandlik | AI/ML Engineer & Software Developer",
    description:
      "Explore Anuj Mandlik’s AI/ML projects, software engineering work, research publication, and professional experience.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anuj Mandlik | AI/ML Engineer & Software Developer",
    description:
      "Explore Anuj Mandlik’s AI/ML projects, software engineering work, research publication, and professional experience.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const resume = getResumeAvailability();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PERSONAL_INFO.name,
    jobTitle: PERSONAL_INFO.title,
    url: siteUrl,
    email: `mailto:${PERSONAL_INFO.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kopargaon",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: PERSONAL_INFO.institution,
    },
    sameAs: [PERSONAL_INFO.githubUrl, PERSONAL_INFO.linkedinUrl],
  };

  return (
    <html lang="en">
      <body className="min-h-screen bg-[#111113] text-[#F5F2EE] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-md focus:bg-[#790B13] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFF0DC]"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <div className="flex min-h-screen flex-col">
          <Navbar resumeHref={resume.href} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
