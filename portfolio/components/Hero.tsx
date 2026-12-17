import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  Github,
  Linkedin,
  MapPin,
  Send,
  Terminal,
  Twitter,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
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
    { label: "GitHub", href: profile.githubUrl, icon: Github },
    { label: "X (Twitter)", href: profile.xUrl, icon: Twitter },
    { label: "LinkedIn", href: profile.linkedinUrl, icon: Linkedin },
    { label: "Telegram", href: profile.telegramUrl, icon: Send },
  ].filter(
    (item): item is { label: string; href: string; icon: typeof Github } =>
      Boolean(item.href),
  );

  return (
    <section
      ref={innerRef}
      id="home"
      className="relative min-h-screen w-full bg-background text-foreground flex flex-col justify-center px-6 md:px-12 pt-28 pb-16 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 h-96 bg-radial from-primary/15 via-primary/5 to-transparent blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 flex flex-col space-y-6 animate-fade-in">
          <div>
            <Badge
              variant="outline"
              className="border-primary/40 bg-primary/10 text-primary font-mono text-xs tracking-wider uppercase px-3 py-1"
            >
              {profile.tagline}
            </Badge>
          </div>

          <h1 className="text-5xl md:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tighter uppercase">
            {firstPart}
            {lastPart && (
              <>
                <br />
                <span className="text-muted-foreground">{lastPart}</span>
              </>
            )}
          </h1>

          <p className="max-w-xl text-muted-foreground text-lg md:text-xl leading-relaxed">
            {profile.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="#work">
                View Projects
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="#contact">Contact Me</Link>
            </Button>
            {profile.resumeUrl && (
              <Button asChild variant="ghost" size="lg">
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  Resume
                </a>
              </Button>
            )}
          </div>

          {socialLinks.length > 0 && (
            <div className="flex gap-2 pt-1">
              {socialLinks.map((item) => (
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
        </div>

        <div className="lg:col-span-5 hidden lg:block">
          <Card className="border-border/80 bg-card/80 backdrop-blur-sm shadow-xl">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div className="flex items-center gap-2">
                <Terminal className="size-4 text-primary" aria-hidden="true" />
                <CardTitle className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
                  engineer.ts
                </CardTitle>
              </div>
              <Badge variant="secondary" className="font-mono text-[11px]">
                Backend
              </Badge>
            </CardHeader>

            <Separator />

            <CardContent className="pt-5 space-y-5">
              <pre className="rounded-lg bg-background/70 border border-border p-4 font-mono text-xs leading-relaxed text-foreground/90 overflow-x-auto">
                <code>
                  <span className="text-primary">const</span> engineer = {"{\n"}
                  {"  "}role:{" "}
                  <span className="text-chart-2">&quot;Backend-Focused&quot;</span>
                  ,{"\n"}
                  {"  "}stack: [
                  <span className="text-chart-2">&quot;TypeScript&quot;</span>,{" "}
                  <span className="text-chart-2">&quot;Node.js&quot;</span>,{" "}
                  <span className="text-chart-2">&quot;PostgreSQL&quot;</span>],
                  {"\n"}
                  {"  "}focus: [
                  <span className="text-chart-2">&quot;REST APIs&quot;</span>,{" "}
                  <span className="text-chart-2">&quot;Prisma&quot;</span>,{" "}
                  <span className="text-chart-2">&quot;Linux&quot;</span>]{"\n"}
                  {"}"};
                </code>
              </pre>

              {profile.availabilityText && (
                <div className="flex items-start gap-2.5 text-sm text-foreground/90">
                  <span
                    className="mt-1.5 h-2 w-2 rounded-full bg-chart-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{profile.availabilityText}</span>
                </div>
              )}

              {profile.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4 text-primary" aria-hidden="true" />
                  <span>{profile.location}</span>
                </div>
              )}
            </CardContent>

            <CardFooter className="grid grid-cols-2 gap-3 pt-0">
              <div className="rounded-lg bg-muted/60 border border-border p-3.5">
                <p className="text-2xl font-bold">{projectCount}</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
                  Projects
                </p>
              </div>
              <div className="rounded-lg bg-muted/60 border border-border p-3.5">
                <p className="text-2xl font-bold">{experienceCount}</p>
                <p className="text-[11px] font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
                  Roles
                </p>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2 text-muted-foreground"
        aria-hidden="true"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="size-4" />
      </div>
    </section>
  );
};

export default HeroSection;
