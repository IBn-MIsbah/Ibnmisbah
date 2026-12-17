"use client";

import { useState } from "react";
import { Box, Code2, Database, Layers, Server } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Languages & Runtimes",
    skills: ["TypeScript", "JavaScript", "Python", "Node.js"],
    icon: Code2,
  },
  {
    title: "Backend Frameworks & APIs",
    skills: ["Express", "Fastify", "FastAPI", "REST APIs"],
    icon: Server,
  },
  {
    title: "Frontend",
    skills: ["React", "Next.js"],
    icon: Layers,
  },
  {
    title: "Databases & ORMs",
    skills: ["PostgreSQL", "MongoDB", "Prisma", "SQLAlchemy", "Mongoose"],
    icon: Database,
  },
  {
    title: "Infrastructure & Tooling",
    skills: ["Docker", "Linux", "Git", "GitHub"],
    icon: Box,
  },
];

const proficiencyTiers = [
  {
    tier: "Primary Tools",
    description: "Used regularly across production and full-stack projects.",
    skills: ["TypeScript", "Node.js", "Next.js", "PostgreSQL", "Prisma", "Git"],
  },
  {
    tier: "Working Knowledge",
    description: "Applied in practical API, database, and backend builds.",
    skills: [
      "Python",
      "FastAPI",
      "Express",
      "Fastify",
      "MongoDB",
      "SQLAlchemy",
      "Docker",
    ],
  },
  {
    tier: "Currently Exploring",
    description: "Actively deepening knowledge and operational practice.",
    skills: ["Linux Administration", "Redis Caching", "CI/CD Pipelines"],
  },
];

const ToolsSection = ({
  innerRef,
}: {
  innerRef: (node?: Element | null) => void;
}) => {
  const [tab, setTab] = useState<"domain" | "proficiency">("domain");

  return (
    <section
      ref={innerRef}
      id="tools"
      className="py-10 md:py-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="hypercard-card">
          <div className="bg-black text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              Technical Arsenal
            </h2>

            <div className="flex items-center gap-1" role="tablist" aria-label="Technical stack view">
              <button
                type="button"
                role="tab"
                aria-selected={tab === "domain"}
                onClick={() => setTab("domain")}
                className={cn(
                  "px-2.5 py-1 font-mono text-xs border border-white transition-colors",
                  tab === "domain"
                    ? "bg-white text-black font-bold"
                    : "bg-black text-white hover:bg-white/15",
                )}
              >
                By Domain
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === "proficiency"}
                onClick={() => setTab("proficiency")}
                className={cn(
                  "px-2.5 py-1 font-mono text-xs border border-white transition-colors",
                  tab === "proficiency"
                    ? "bg-white text-black font-bold"
                    : "bg-black text-white hover:bg-white/15",
                )}
              >
                By Proficiency
              </button>
            </div>
          </div>

          {tab === "domain" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-[2px] bg-black">
              {categories.map((cat, idx) => (
                <div
                  key={cat.title}
                  className={cn(
                    "bg-white p-6 space-y-4",
                    idx < 3 ? "lg:col-span-2" : "lg:col-span-3",
                  )}
                >
                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider">
                    <cat.icon className="size-4" aria-hidden="true" />
                    <h3>{cat.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-black px-2 py-0.5 font-mono text-xs bg-[#fafaf7]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y-2 md:divide-y-0 md:divide-x-2 divide-black">
              {proficiencyTiers.map((group) => (
                <div key={group.tier} className="p-6 space-y-4 bg-white">
                  <div className="space-y-1">
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider">
                      {group.tier}
                    </h3>
                    <p className="text-xs text-neutral-700 leading-relaxed">
                      {group.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-black px-2 py-0.5 font-mono text-xs bg-[#fafaf7]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ToolsSection;
