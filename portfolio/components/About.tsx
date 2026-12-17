import { Compass, Database, FileText, MapPin, Terminal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { PublicProfile } from "@/lib/portfolio-types";

interface AboutSectionProps {
  innerRef: (node?: Element | null) => void;
  profile: PublicProfile;
}

const focusAreas = [
  {
    title: "API & Business Logic",
    description:
      "Designing REST APIs, authentication flows, role-based access control, and validation layers with TypeScript, Node.js, and Python.",
    icon: Terminal,
  },
  {
    title: "Database Design",
    description:
      "Structuring relational schemas, foreign-key constraints, and Prisma / SQLAlchemy data models for operational workflows.",
    icon: Database,
  },
  {
    title: "Linux & Infrastructure",
    description:
      "Containerized development with Docker, Linux server environments, and practical deployment pipelines.",
    icon: Compass,
  },
];

const AboutSection = ({ innerRef, profile }: AboutSectionProps) => {
  return (
    <section
      ref={innerRef}
      id="about"
      className="py-24 md:py-28 bg-muted/20 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <Badge variant="outline" className="font-mono text-xs uppercase">
              Background
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              About Me
            </h2>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {profile.location && (
                <Badge variant="secondary" className="gap-1.5 font-mono">
                  <MapPin className="size-3.5 text-primary" aria-hidden="true" />
                  {profile.location}
                </Badge>
              )}
              {profile.resumeUrl && (
                <Button asChild variant="outline" size="sm">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText className="size-3.5" aria-hidden="true" />
                    Download CV
                  </a>
                </Button>
              )}
            </div>
          </div>

          <Card className="lg:col-span-7 border-border/80 bg-card">
            <CardContent className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p className="text-foreground">
                I am a software engineer focused on backend development and
                building practical software solutions. My work involves
                designing APIs, structuring databases, implementing business
                logic, and developing applications that address real operational
                problems.
              </p>
              <p>
                I am particularly interested in backend architecture, database
                engineering, Linux, and infrastructure.
              </p>
              {profile.availabilityText && (
                <p className="text-sm font-mono text-primary pt-1">
                  {profile.availabilityText}
                </p>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {focusAreas.map((area) => (
            <Card
              key={area.title}
              className="border-border/80 bg-card hover:border-primary/40 transition-colors"
            >
              <CardHeader className="space-y-3">
                <div className="size-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <area.icon className="size-5" aria-hidden="true" />
                </div>
                <CardTitle className="text-lg">{area.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {area.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
