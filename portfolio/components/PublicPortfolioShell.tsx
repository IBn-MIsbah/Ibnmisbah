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
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
  const { ref: toolsRef } = useInView(createEntry("about"));
  const { ref: caseStudyRef } = useInView(createEntry("work"));
  const { ref: aboutRef } = useInView(createEntry("about"));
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
    <div className="bg-background text-foreground min-h-screen font-sans selection:bg-primary selection:text-primary-foreground">
      <Navbar activeSection={activeSection} />

      <main>
        <HeroSection
          innerRef={homeRef}
          profile={profile}
          projectCount={projects.length}
          experienceCount={experiences.length}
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

      <Separator />

      <footer className="py-12 bg-background text-center px-6 space-y-4">
        {footerSocials.length > 0 && (
          <div className="flex justify-center gap-2">
            {footerSocials.map((item) => (
              <Button key={item.label} asChild variant="ghost" size="icon">
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                >
                  <item.icon className="size-5" aria-hidden="true" />
                </a>
              </Button>
            ))}
          </div>
        )}
        <p className="text-muted-foreground text-sm font-mono tracking-tight">
          &copy; {currentYear} {profile.fullName} — {profile.tagline}
          {profile.location ? ` · ${profile.location}` : ""}
        </p>
      </footer>
    </div>
  );
}
