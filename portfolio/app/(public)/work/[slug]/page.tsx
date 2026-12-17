import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import prisma from "@/lib/prisma";
import { MarkdownContent } from "@/components/MarkdownContent";

export const dynamic = "force-dynamic";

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
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 md:px-12 py-16">
      <div className="max-w-4xl mx-auto space-y-10">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to portfolio
        </Link>

        <header className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-xs"
              >
                {tech}
              </span>
            ))}
          </div>

          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg text-neutral-300 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-4 pt-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 px-4 py-2.5 text-sm font-medium transition-colors"
              >
                <Github size={16} aria-hidden="true" />
                View Source
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <ExternalLink size={16} aria-hidden="true" />
                Live Demo
              </a>
            )}
          </div>
        </header>

        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full max-h-[520px] object-cover"
          />
        </div>

        {project.content && (
          <section className="rounded-2xl border border-white/10 bg-[#111] p-7 md:p-10 space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Case Study</h2>
            <MarkdownContent content={project.content} variant="dark" />
          </section>
        )}

        {project.screenshots.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl font-bold tracking-tight">Screenshots</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.screenshots.map((url, index) => (
                <div
                  key={`${url}-${index}`}
                  className="overflow-hidden rounded-xl border border-white/10 bg-[#111]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={`${project.title} screenshot ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
