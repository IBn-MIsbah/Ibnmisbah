import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Send,
  Twitter,
} from "lucide-react";
import type { PublicProfile } from "@/lib/portfolio-types";

interface HeroSectionProps {
  innerRef: (node?: Element | null) => void;
  profile: PublicProfile;
  projectCount: number;
  experienceCount: number;
}

const HeroSection = ({
  innerRef,
  profile,
  projectCount,
  experienceCount,
}: HeroSectionProps) => {
  const nameParts = profile.fullName.trim().split(/\s+/);
  const firstPart =
    nameParts.length > 1 ? nameParts.slice(0, -1).join(" ") : profile.fullName;
  const lastPart = nameParts.length > 1 ? nameParts[nameParts.length - 1] : "";

  const socialLinks = [
    {
      label: "GitHub",
      href: profile.githubUrl,
      icon: Github,
    },
    {
      label: "X (Twitter)",
      href: profile.xUrl,
      icon: Twitter,
    },
    {
      label: "LinkedIn",
      href: profile.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: "Telegram",
      href: profile.telegramUrl,
      icon: Send,
    },
  ].filter((item): item is { label: string; href: string; icon: typeof Github } =>
    Boolean(item.href),
  );

  return (
    <section
      ref={innerRef}
      id="home"
      className="relative min-h-screen w-full bg-[#0a0a0a] text-white flex flex-col justify-center px-6 md:px-12 pt-24 pb-16 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col space-y-7 animate-fade-in">
          <div className="flex items-center gap-4">
            <div className="h-px w-12 bg-blue-500" aria-hidden="true" />
            <span className="text-blue-400 font-mono text-sm tracking-widest uppercase">
              {profile.tagline}
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold leading-none tracking-tighter uppercase">
            {firstPart}
            {lastPart && (
              <>
                <br />
                <span
                  className="text-transparent"
                  style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.5)" }}
                >
                  {lastPart}
                </span>
              </>
            )}
          </h1>

          <p className="max-w-xl text-neutral-300 text-lg md:text-xl leading-relaxed">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              href="#work"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              View Work
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-5 py-3 text-sm font-semibold text-white transition-colors"
            >
              Get in Touch
            </Link>
            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-neutral-300 hover:text-white hover:border-white/25 transition-colors"
              >
                <FileText size={16} aria-hidden="true" />
                Resume
              </a>
            )}
          </div>

          {socialLinks.length > 0 && (
            <div className="flex gap-4 text-neutral-400 pt-1">
              {socialLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="hover:text-white transition-colors p-1"
                >
                  <item.icon size={20} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5 hidden lg:flex justify-center items-center">
          <div className="w-full max-w-sm border border-white/10 rounded-2xl p-6 bg-[#111] space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex gap-1.5" aria-hidden="true">
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/20" />
              </div>
              <span className="text-[11px] font-mono text-neutral-400 uppercase tracking-widest">
                Profile
              </span>
            </div>

            {profile.availabilityText && (
              <div className="flex items-start gap-2.5 text-sm text-neutral-300">
                <span
                  className="mt-1.5 h-2 w-2 rounded-full bg-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>{profile.availabilityText}</span>
              </div>
            )}

            {profile.location && (
              <div className="flex items-center gap-2 text-sm text-neutral-400">
                <MapPin size={15} className="text-blue-400" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                <p className="text-2xl font-bold text-white">{projectCount}</p>
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-1">
                  Projects
                </p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/5 p-4">
                <p className="text-2xl font-bold text-white">
                  {experienceCount}
                </p>
                <p className="text-xs font-mono uppercase tracking-wider text-neutral-400 mt-1">
                  Roles
                </p>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 text-xs font-mono text-neutral-400 truncate">
              {profile.email}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-neutral-500"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} />
      </div>
    </section>
  );
};

export default HeroSection;
