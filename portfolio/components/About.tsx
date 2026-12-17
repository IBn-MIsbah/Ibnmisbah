import { Compass, Database, FileText, MapPin, Terminal } from "lucide-react";
import type { PublicProfile } from "@/lib/portfolio-types";

interface AboutSectionProps {
  innerRef: (node?: Element | null) => void;
  profile: PublicProfile;
}

const focusAreas = [
  {
    title: "API & Business Logic",
    description:
      "REST APIs, authentication flows, role-based access control, and validation layers in TypeScript, Node.js, and Python.",
    icon: Terminal,
  },
  {
    title: "Database Design",
    description:
      "Relational schemas, foreign-key constraints, and Prisma / SQLAlchemy data models for operational workflows.",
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
      className="py-10 md:py-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="hypercard-card">
          <div className="bg-black text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              About &amp; Engineering Focus
            </h2>
            <div className="flex items-center gap-4 font-mono text-xs">
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
              )}
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80"
                >
                  <FileText className="size-3.5" aria-hidden="true" />
                  CV
                </a>
              )}
            </div>
          </div>

          <div className="p-6 md:p-8 space-y-6 border-b-2 border-black">
            <p className="text-base md:text-lg text-black leading-relaxed max-w-3xl">
              I am a software engineer focused on backend development and
              building practical software solutions. My work involves designing
              APIs, structuring databases, implementing business logic, and
              developing applications that address real operational problems.
            </p>
            <p className="text-sm md:text-base text-neutral-800 leading-relaxed max-w-3xl">
              I am particularly interested in backend architecture, database
              engineering, Linux, and infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
            {focusAreas.map((area) => (
              <div key={area.title} className="p-6 space-y-2.5 bg-[#fafaf7]">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                  <area.icon className="size-4" aria-hidden="true" />
                  <span>{area.title}</span>
                </div>
                <p className="text-sm text-neutral-800 leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
