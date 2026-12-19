"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  FileText,
  Folder,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Twitter,
  User,
} from "lucide-react";
import { STACK_NAV_ITEMS } from "@/components/Navbar";
import { ProfileAvatar } from "@/components/ProfileAvatar";
import type { PublicProfile, PublicProject } from "@/lib/portfolio-types";
import { cn } from "@/lib/utils";

interface HeroSectionProps {
  innerRef: (node?: Element | null) => void;
  profile: PublicProfile;
  projects: PublicProject[];
  experienceCount: number;
  activeSection: string;
}

const sectionIcons: Record<string, typeof Home> = {
  home: Home,
  work: Folder,
  "case-study": Layers,
  experience: Briefcase,
  about: User,
  contact: Mail,
};

const HeroSection = ({
  innerRef,
  profile,
  projects,
  experienceCount,
  activeSection,
}: HeroSectionProps) => {
  const activeIndex = Math.max(
    1,
    STACK_NAV_ITEMS.find((item) => item.to === activeSection)?.index ?? 1,
  );
  const prevItem =
    STACK_NAV_ITEMS[
      (activeIndex - 2 + STACK_NAV_ITEMS.length) % STACK_NAV_ITEMS.length
    ];
  const nextItem = STACK_NAV_ITEMS[activeIndex % STACK_NAV_ITEMS.length];

  const socialLinks = [
    { label: "GitHub", href: profile.githubUrl, icon: Github },
    { label: "X", href: profile.xUrl, icon: Twitter },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin },
    { label: "Telegram", href: profile.telegramUrl, icon: Send },
  ].filter(
    (item): item is { label: string; href: string; icon: typeof Github } =>
      Boolean(item.href),
  );

  const recentProjects = projects.slice(0, 3);

  return (
    <section
      ref={innerRef}
      id="home"
      className="pt-8 pb-10 md:pt-12 md:pb-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Stack Contents Rail */}
        <aside
          aria-label="Stack contents"
          className="lg:col-span-3 hidden lg:flex flex-col justify-between hypercard-card"
        >
          <div>
            <div className="px-4 py-2.5 border-b-2 border-black flex items-center justify-between bg-[#fafaf7]">
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                Stack Contents
              </span>
              <span className="font-mono text-xs tabular-nums">
                {STACK_NAV_ITEMS.length} cards
              </span>
            </div>

            <ul className="p-2 space-y-1">
              {STACK_NAV_ITEMS.map((item) => {
                const Icon = sectionIcons[item.to] ?? Layers;
                const isActive = activeSection === item.to;

                return (
                  <li key={item.to}>
                    <Link
                      href={`#${item.to}`}
                      className={cn(
                        "flex items-center justify-between px-3 py-2 font-mono text-xs border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black",
                        isActive
                          ? "bg-black text-white border-black font-bold"
                          : "bg-white text-black border-transparent hover:border-black",
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      <span className="tabular-nums">{item.index}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t-2 border-black px-3 py-2.5 flex items-center justify-between bg-[#fafaf7]">
            <Link
              href={`#${prevItem.to}`}
              aria-label={`Previous card: ${prevItem.label}`}
              className="p-1.5 border border-black bg-white hover:bg-black hover:text-white transition-colors"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
            </Link>
            <span className="font-mono text-xs tabular-nums">
              {activeIndex} of {STACK_NAV_ITEMS.length}
            </span>
            <Link
              href={`#${nextItem.to}`}
              aria-label={`Next card: ${nextItem.label}`}
              className="p-1.5 border border-black bg-white hover:bg-black hover:text-white transition-colors"
            >
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </aside>

        {/* Primary Welcome Card */}
        <div className="lg:col-span-9 hypercard-card-lg flex flex-col justify-between">
          <div>
            <div className="bg-black text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                Welcome — Card 01
              </span>
              <span className="font-mono text-xs">
                {profile.tagline}
              </span>
            </div>

            <div className="p-6 md:p-10 flex flex-col md:flex-row md:items-start justify-between gap-8">
              <div className="space-y-6 flex-1 min-w-0">
                <div className="space-y-4">
                  <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.02] text-black">
                    {profile.fullName}
                  </h1>
                  <p className="text-base md:text-lg text-neutral-800 leading-relaxed max-w-2xl">
                    {profile.bio}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="#work"
                    className="hypercard-btn-primary px-5 py-2.5 text-sm"
                  >
                    Open Projects
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="#contact"
                    className="hypercard-btn px-5 py-2.5 text-sm"
                  >
                    Leave a Note
                  </Link>
                  {profile.resumeUrl && (
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hypercard-btn px-4 py-2.5 text-sm"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      Resume
                    </a>
                  )}
                </div>
              </div>

              {profile.avatarUrl && (
                <ProfileAvatar
                  src={profile.avatarUrl}
                  alt={profile.fullName}
                />
              )}
            </div>
          </div>

          {/* Lower Ruled Ledger */}
          <div className="border-t-2 border-black grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-7 p-6 border-b-2 md:border-b-0 md:border-r-2 border-black space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
                  Recent Systems
                </h2>
                <Link
                  href="#work"
                  className="font-mono text-xs underline underline-offset-4 hover:bg-black hover:text-white px-1"
                >
                  view all ({projects.length})
                </Link>
              </div>

              {recentProjects.length === 0 ? (
                <p className="font-mono text-xs text-neutral-700 py-2">
                  No published projects yet.
                </p>
              ) : (
                <ul className="divide-y divide-black/20 border-t border-b border-black/20">
                  {recentProjects.map((project) => (
                    <li key={project.id}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="flex items-center justify-between gap-3 py-2.5 px-2 -mx-2 hover:bg-black hover:text-white transition-colors group"
                      >
                        <span className="font-mono text-xs md:text-sm font-semibold truncate">
                          {project.title}
                        </span>
                        <span className="font-mono text-[11px] shrink-0 opacity-80 group-hover:opacity-100">
                          {project.techStack.slice(0, 2).join(" · ")} →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="md:col-span-5 p-6 hypercard-stipple-light flex flex-col justify-between gap-4">
              <div className="space-y-2.5">
                <h2 className="font-mono text-xs font-bold uppercase tracking-wider">
                  Status &amp; Links
                </h2>
                {profile.availabilityText && (
                  <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
                    {profile.availabilityText}
                  </p>
                )}
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-neutral-800 pt-1">
                  {profile.location && (
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="size-3.5" aria-hidden="true" />
                      {profile.location}
                    </span>
                  )}
                  <span className="tabular-nums">
                    {projects.length} project{projects.length === 1 ? "" : "s"} ·{" "}
                    {experienceCount} role{experienceCount === 1 ? "" : "s"}
                  </span>
                </div>
              </div>

              {socialLinks.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {socialLinks.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="hypercard-btn px-2.5 py-1.5 text-xs"
                    >
                      <item.icon className="size-3.5" aria-hidden="true" />
                      <span>{item.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
