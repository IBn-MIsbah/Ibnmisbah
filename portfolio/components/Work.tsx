"use client";

import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Images } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import type { PublicProject } from "@/lib/portfolio-types";

interface WorkSectionProps {
  innerRef: (node?: Element | null) => void;
  projects: PublicProject[];
}

const WorkSection = ({ innerRef, projects }: WorkSectionProps) => {
  return (
    <section
      ref={innerRef}
      id="work"
      className="py-24 md:py-28 bg-background px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <Badge variant="outline" className="font-mono text-xs uppercase">
              Selected Work
            </Badge>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
              Built Systems &amp; Applications
            </h2>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl">
              Production and engineering projects focused on backend workflows,
              database modeling, and full-stack delivery.
            </p>
          </div>
        </div>

        {projects.length === 0 ? (
          <Card className="p-10 text-center">
            <p className="text-muted-foreground">
              No published projects yet. Publish projects from the admin
              dashboard to display them here.
            </p>
          </Card>
        ) : (
          <Carousel
            opts={{ align: "start", loop: projects.length > 2 }}
            aria-label="Selected projects"
            className="space-y-6"
          >
            <div className="flex items-center justify-between gap-4">
              <p className="text-xs font-mono text-muted-foreground">
                Showing {projects.length} project
                {projects.length === 1 ? "" : "s"} — swipe or use arrows
              </p>
              <div className="flex items-center gap-2">
                <CarouselPrevious />
                <CarouselNext />
              </div>
            </div>

            <CarouselContent>
              {projects.map((project, index) => (
                <CarouselItem
                  key={project.id}
                  aria-label={`${index + 1} of ${projects.length}`}
                  className="md:basis-1/2"
                >
                  <Card className="group h-full overflow-hidden border-border/80 bg-card hover:border-primary/50 transition-colors pt-0">
                    <Link
                      href={`/work/${project.slug}`}
                      className="block relative aspect-video bg-muted overflow-hidden border-b border-border"
                    >
                      <ProjectThumbnail
                        src={project.imageUrl}
                        alt={project.title}
                        className="group-hover:scale-[1.02] transition-transform duration-500"
                      />
                      {project.screenshots.length > 0 && (
                        <Badge
                          variant="secondary"
                          className="absolute bottom-3 right-3 gap-1 bg-background/85 backdrop-blur-sm border border-border"
                        >
                          <Images className="size-3" aria-hidden="true" />+
                          {project.screenshots.length}
                        </Badge>
                      )}
                    </Link>

                    <CardHeader className="space-y-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="font-mono text-[11px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                      <CardTitle className="text-2xl tracking-tight">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {project.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex-1" />

                    <Separator />

                    <CardFooter className="pt-4 flex flex-wrap items-center justify-between gap-3">
                      <Button asChild variant="link" className="px-0 h-auto">
                        <Link href={`/work/${project.slug}`}>
                          View Case Study
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                      </Button>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <Button asChild variant="ghost" size="sm">
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <Github className="size-4" aria-hidden="true" />
                              Source
                            </a>
                          </Button>
                        )}
                        {project.liveUrl && (
                          <Button asChild variant="outline" size="sm">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink
                                className="size-4"
                                aria-hidden="true"
                              />
                              Live
                            </a>
                          </Button>
                        )}
                      </div>
                    </CardFooter>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselDots className="pt-2" />
          </Carousel>
        )}
      </div>
    </section>
  );
};

export default WorkSection;
