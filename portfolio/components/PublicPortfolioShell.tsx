"use client";

import { useState } from "react";
import { useInView } from "react-intersection-observer";
import { Github, Linkedin, Send, Twitter } from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/Hero";
import WorkSection from "@/components/Work";
import ExperienceSection from "@/components/Experience";
import ToolsSection from "@/components/Tools";
import CaseStudySection from "@/components/CaseStudy";
import AboutSection from "@/components/About";
import ContactSection from "@/components/Contact";
import type {
  PublicProfile,
  PublicProject,
  PublicWork,
} from "@/lib/portfolio-types";

interface PublicPortfolioShellProps {
  profile: PublicProfile;
  projects: PublicProject[];
  experiences: PublicWork[];
  currentYear: number;
}

export function PublicPortfolioShell({
  profile,
  projects,
  experiences,
  currentYear,
}: PublicPortfolioShellProps) {
  const [activeSection, setActiveSection] = useState("home");

  const createEntry = (id: string) => ({
    threshold: 0,
    rootMargin: "-40% 0px -50% 0px",
    onChange: (inView: boolean) => {
      if (inView) setActiveSection(id);
    },
  });

  const { ref: homeRef } = useInView(createEntry("home"));
  const { ref: workRef } = useInView(createEntry("work"));
  const { ref: caseStudyRef } = useInView(createEntry("case-study"));
  const { ref: experienceRef } = useInView(createEntry("experience"));
  const { ref: aboutRef } = useInView(createEntry("about"));
  const { ref: toolsRef } = useInView(createEntry("about"));
  const { ref: contactRef } = useInView(createEntry("contact"));

  const caseStudies = projects.filter(
    (project) => Boolean(project.content) || project.featured,
  );

  const footerSocials = [
    { label: "GitHub", href: profile.githubUrl, icon: Github },
    { label: "X", href: profile.xUrl, icon: Twitter },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin },
    { label: "Telegram", href: profile.telegramUrl, icon: Send },
  ].filter(
    (item): item is { label: string; href: string; icon: typeof Github } =>
      Boolean(item.href),
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeSection={activeSection} />

      <main className="flex-1 pb-12">
        <HeroSection
          innerRef={homeRef}
          profile={profile}
          projects={projects}
          experienceCount={experiences.length}
          activeSection={activeSection}
        />

        <WorkSection innerRef={workRef} projects={projects} />

        {caseStudies.length > 0 && (
          <CaseStudySection
            innerRef={caseStudyRef}
            caseStudies={caseStudies}
          />
        )}

        <ExperienceSection
          innerRef={experienceRef}
          experiences={experiences}
        />

        <AboutSection innerRef={aboutRef} profile={profile} />

        <ToolsSection innerRef={toolsRef} />

        <ContactSection innerRef={contactRef} profile={profile} />
      </main>

      <footer className="bg-white border-t-2 border-black py-6 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-black">
            &copy; {currentYear} {profile.fullName} — {profile.tagline}
            {profile.location ? ` · ${profile.location}` : ""}
          </p>

          {footerSocials.length > 0 && (
            <div className="flex items-center gap-2">
              {footerSocials.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="hypercard-btn p-1.5"
                >
                  <item.icon className="size-3.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
