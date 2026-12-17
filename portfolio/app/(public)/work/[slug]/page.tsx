import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import prisma from "@/lib/prisma";
import { MarkdownContent } from "@/components/MarkdownContent";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselDots,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Separator } from "@/components/ui/separator";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await prisma.project.findFirst({
    where: { slug, published: true },
    select: { title: true, description: true, imageUrl: true },
  });

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: project.imageUrl ? [{ url: project.imageUrl }] : undefined,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = await prisma.project.findFirst({
    where: { slug, published: true },
  });

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background text-foreground px-6 md:px-12 py-14">
      <div className="max-w-4xl mx-auto space-y-10">
        <Button asChild variant="ghost" size="sm" className="-ml-2">
          <Link href="/#work">
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to portfolio
          </Link>
        </Button>

        <header className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <Badge key={tech} variant="secondary" className="font-mono text-xs">
                {tech}
              </Badge>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-muted-foreground leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            {project.githubUrl && (
              <Button asChild variant="outline">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="size-4" aria-hidden="true" />
                  View Source
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button asChild>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </header>

        <Card className="overflow-hidden p-0 border-border">
          <div className="relative aspect-video bg-muted">
            <ProjectThumbnail
              src={project.imageUrl}
              alt={project.title}
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
        </Card>

        {project.content && (
          <Card className="border-border bg-card">
            <CardHeader>
              <CardTitle className="text-xl">Case Study</CardTitle>
            </CardHeader>
            <Separator />
            <CardContent className="pt-6">
              <MarkdownContent content={project.content} variant="theme" />
            </CardContent>
          </Card>
        )}

        {project.screenshots.length > 0 && (
          <section className="space-y-4">
            <Carousel
              opts={{ align: "start", loop: project.screenshots.length > 1 }}
              aria-label="Project screenshots"
              className="space-y-4"
            >
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-xl font-bold tracking-tight">
                  Screenshots ({project.screenshots.length})
                </h2>
                <div className="flex items-center gap-2">
                  <CarouselPrevious />
                  <CarouselNext />
                </div>
              </div>

              <CarouselContent>
                {project.screenshots.map((url, index) => (
                  <CarouselItem
                    key={`${url}-${index}`}
                    aria-label={`${index + 1} of ${project.screenshots.length}`}
                  >
                    <Card className="overflow-hidden p-0 border-border">
                      <div className="relative aspect-video bg-muted">
                        <ProjectThumbnail
                          src={url}
                          alt={`${project.title} screenshot ${index + 1}`}
                          sizes="(max-width: 896px) 100vw, 896px"
                        />
                      </div>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselDots />
            </Carousel>
          </section>
        )}
      </div>
    </main>
  );
}
