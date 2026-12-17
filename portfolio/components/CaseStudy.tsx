import Link from "next/link";
import { ChevronRight, ExternalLink, Github, Images } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import type { PublicProject } from "@/lib/portfolio-types";

interface CaseStudySectionProps {
  innerRef: (node?: Element | null) => void;
  caseStudies: PublicProject[];
}

const CaseStudySection = ({
  innerRef,
  caseStudies,
}: CaseStudySectionProps) => {
  return (
    <section
      ref={innerRef}
      id="case-study"
      className="py-24 md:py-28 bg-muted/20 px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="max-w-2xl space-y-2">
          <Badge variant="outline" className="font-mono text-xs uppercase">
            Engineering Depth
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            System <span className="text-primary">Architectures</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Technical breakdowns, schema decisions, and implementation details.
          </p>
        </div>

        <div className="space-y-6">
          {caseStudies.map((study, index) => {
            const numberLabel = String(index + 1).padStart(2, "0");

            return (
              <Card
                key={study.id}
                className="group overflow-hidden border-border/80 bg-card hover:border-primary/40 transition-colors"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7">
                    <CardHeader className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-primary">
                          {numberLabel}
                        </span>
                        {study.techStack.slice(0, 4).map((tech) => (
                          <Badge
                            key={tech}
                            variant="secondary"
                            className="font-mono text-[11px]"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>

                      <CardTitle className="text-2xl md:text-3xl tracking-tight">
                        <Link
                          href={`/work/${study.slug}`}
                          className="hover:text-primary transition-colors"
                        >
                          {study.title}
                        </Link>
                      </CardTitle>

                      <CardDescription className="text-sm md:text-base leading-relaxed">
                        {study.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="flex flex-wrap items-center gap-3 pt-2">
                      <Button asChild size="sm">
                        <Link href={`/work/${study.slug}`}>
                          Read Case Study
                          <ChevronRight className="size-4" aria-hidden="true" />
                        </Link>
                      </Button>

                      {study.githubUrl && (
                        <Button asChild variant="outline" size="sm">
                          <a
                            href={study.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github className="size-4" aria-hidden="true" />
                            GitHub
                          </a>
                        </Button>
                      )}

                      {study.liveUrl && (
                        <Button asChild variant="ghost" size="sm">
                          <a
                            href={study.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink
                              className="size-4"
                              aria-hidden="true"
                            />
                            Live Demo
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </div>

                  <div className="lg:col-span-5 p-6 pt-0 lg:pt-6">
                    <Link
                      href={`/work/${study.slug}`}
                      className="block relative aspect-video overflow-hidden rounded-xl border border-border bg-muted"
                    >
                      <ProjectThumbnail
                        src={study.imageUrl}
                        alt={study.title}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      {study.screenshots.length > 0 && (
                        <Badge
                          variant="secondary"
                          className="absolute bottom-2.5 right-2.5 gap-1 bg-background/85 backdrop-blur-sm border border-border"
                        >
                          <Images className="size-3" aria-hidden="true" />
                          {study.screenshots.length}
                        </Badge>
                      )}
                    </Link>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
