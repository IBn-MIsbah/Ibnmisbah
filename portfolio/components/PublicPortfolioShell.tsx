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
  const { ref: experienceRef } = useInView(createEntry("experience"));
  const { ref: toolsRef } = useInView(createEntry("tools"));
  const { ref: caseStudyRef } = useInView(createEntry("case-study"));
  const { ref: contactRef } = useInView(createEntry("contact"));

  const caseStudies = projects.filter(
    (project) => Boolean(project.content) || project.featured,
  );

  const footerSocials = [
    { label: "GitHub", href: profile.githubUrl, icon: Github },
    { label: "X (Twitter)", href: profile.xUrl, icon: Twitter },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin },
    { label: "Telegram", href: profile.telegramUrl, icon: Send },
  ].filter(
    (item): item is { label: string; href: string; icon: typeof Github } =>
      Boolean(item.href),
  );

  return (
    <div className="bg-[#0a0a0a] min-h-screen font-sans selection:bg-blue-500 selection:text-white">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection
          innerRef={homeRef}
          profile={profile}
          projectCount={projects.length}
          experienceCount={experiences.length}
        />

        <WorkSection innerRef={workRef} projects={projects} />

        <ExperienceSection
          innerRef={experienceRef}
          experiences={experiences}
        />

        <ToolsSection innerRef={toolsRef} />

        <CaseStudySection
          innerRef={caseStudyRef}
          caseStudies={caseStudies}
        />

        <ContactSection innerRef={contactRef} profile={profile} />
      </main>

      <footer className="py-16 border-t border-white/5 bg-[#0a0a0a] text-center px-6">
        {footerSocials.length > 0 && (
          <div className="flex justify-center gap-4 mb-6">
            {footerSocials.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className="text-neutral-400 hover:text-white transition-colors p-1"
              >
                <item.icon size={20} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
        <p className="text-neutral-400 text-sm font-mono tracking-tight">
          &copy; {currentYear} {profile.fullName.toUpperCase()}
        </p>
      </footer>
    </div>
  );
}
