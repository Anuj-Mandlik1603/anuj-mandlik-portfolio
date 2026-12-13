import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationResearchSection } from "@/components/EducationResearchSection";
import { ContactSection } from "@/components/ContactSection";
import { getResumeAvailability } from "@/lib/resume";
import { isContactProviderConfigured } from "@/lib/site";

export default function HomePage() {
  const resume = getResumeAvailability();
  const contactConfigured = isContactProviderConfigured();

  return (
    <>
      <HeroSection resumeHref={resume.href} />
      <AboutSection />
      <FeaturedProjects />
      <ExperienceTimeline />
      <SkillsSection />
      <EducationResearchSection />
      <ContactSection providerConfigured={contactConfigured} />
    </>
  );
}
