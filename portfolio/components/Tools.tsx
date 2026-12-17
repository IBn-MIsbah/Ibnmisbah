"use client";

import { Box, Code2, Database, Layers, Server } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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
  return (
    <section
      ref={innerRef}
      id="tools"
      className="py-24 md:py-28 bg-background px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="space-y-2">
          <Badge variant="outline" className="font-mono text-xs uppercase">
            Technical Stack
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Technical Arsenal
          </h2>
          <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
            Core languages, frameworks, databases, and tooling used in day-to-day
            development.
          </p>
        </div>

        <Tabs defaultValue="domain" className="space-y-6">
          <TabsList>
            <TabsTrigger value="domain">By Domain</TabsTrigger>
            <TabsTrigger value="proficiency">By Proficiency</TabsTrigger>
          </TabsList>

          <TabsContent value="domain">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((cat) => (
                <Card
                  key={cat.title}
                  className="border-border/80 bg-card hover:border-primary/40 transition-colors"
                >
                  <CardHeader className="space-y-3">
                    <div className="size-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                      <cat.icon className="size-5" aria-hidden="true" />
                    </div>
                    <CardTitle className="text-lg">{cat.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="font-mono text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="proficiency">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {proficiencyTiers.map((group) => (
                <Card
                  key={group.tier}
                  className="border-border/80 bg-card hover:border-primary/40 transition-colors"
                >
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">
                      {group.tier}
                    </CardTitle>
                    <CardDescription>{group.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="font-mono text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default ToolsSection;
