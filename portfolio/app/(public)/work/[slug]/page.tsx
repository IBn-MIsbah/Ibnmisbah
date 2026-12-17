import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Layers } from "lucide-react";
import prisma from "@/lib/prisma";
import { MarkdownContent } from "@/components/MarkdownContent";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import { HyperCardScreenshotDeck } from "@/components/HyperCardScreenshotDeck";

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
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full bg-white border-b-2 border-black">
        <div className="max-w-4xl mx-auto px-4 md:px-6 h-12 flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 font-mono text-xs md:text-sm min-w-0"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-bold hover:underline underline-offset-4 shrink-0"
            >
              <Layers className="size-4" aria-hidden="true" />
              <span>Portfolio Stack</span>
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href="/#work"
              className="hover:underline underline-offset-4 shrink-0"
            >
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold">{project.title}</span>
          </nav>

          <Link
            href="/#work"
            className="hypercard-btn px-2.5 py-1 text-xs shrink-0"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            Back
          </Link>
        </div>
      </header>

      <main className="flex-1 py-8 md:py-12 px-4 md:px-6">
        <div className="max-w-4xl mx-auto space-y-8">
          <article className="hypercard-card-lg">
            <div className="bg-black text-white px-5 py-2.5 flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-widest">
                Project Card
              </span>
              <span className="font-mono text-xs">/{project.slug}</span>
            </div>

            <div className="p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-black px-2.5 py-0.5 font-mono text-xs bg-[#fafaf7]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
                {project.title}
              </h1>

              <p className="text-base md:text-lg text-neutral-800 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hypercard-btn px-4 py-2 text-xs"
                  >
                    <Github className="size-4" aria-hidden="true" />
                    View Source
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hypercard-btn-primary px-4 py-2 text-xs"
                  >
                    <ExternalLink className="size-4" aria-hidden="true" />
                    Live Demo
                  </a>
                )}
              </div>
            </div>

            <div className="border-t-2 border-black relative aspect-video bg-[#efefeb]">
              <ProjectThumbnail
                src={project.imageUrl}
                alt={project.title}
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
            </div>
          </article>

          {project.content && (
            <section className="hypercard-card">
              <div className="bg-black text-white px-5 py-2.5">
                <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
                  Case Study &amp; Architecture
                </h2>
              </div>
              <div className="p-6 md:p-8">
                <MarkdownContent content={project.content} variant="hypercard" />
              </div>
            </section>
          )}

          <HyperCardScreenshotDeck
            title={project.title}
            screenshots={project.screenshots}
          />
        </div>
      </main>
    </div>
  );
}
