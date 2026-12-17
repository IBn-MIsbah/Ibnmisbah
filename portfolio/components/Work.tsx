"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Github,
  Images,
  LayoutGrid,
  Layers,
} from "lucide-react";
import { ProjectThumbnail } from "@/components/ProjectThumbnail";
import type { PublicProject } from "@/lib/portfolio-types";
import { cn } from "@/lib/utils";

interface WorkSectionProps {
  innerRef: (node?: Element | null) => void;
  projects: PublicProject[];
}

const WorkSection = ({ innerRef, projects }: WorkSectionProps) => {
  const [viewMode, setViewMode] = useState<"grid" | "deck">("grid");
  const [deckIndex, setDeckIndex] = useState(0);

  const safeIndex =
    projects.length > 0 ? Math.min(deckIndex, projects.length - 1) : 0;
  const activeProject = projects[safeIndex];

  return (
    <section ref={innerRef} id="work" className="py-10 md:py-14 px-4 md:px-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="hypercard-card">
          <div className="bg-black text-white px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              Selected Work — {projects.length} Card
              {projects.length === 1 ? "" : "s"}
            </h2>

            {projects.length > 0 && (
              <div className="flex items-center gap-1" role="group" aria-label="View mode">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  data-active={viewMode === "grid"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs border border-white transition-colors",
                    viewMode === "grid"
                      ? "bg-white text-black font-bold"
                      : "bg-black text-white hover:bg-white/15",
                  )}
                >
                  <LayoutGrid className="size-3.5" aria-hidden="true" />
                  Grid
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("deck")}
                  data-active={viewMode === "deck"}
                  className={cn(
                    "inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-xs border border-white transition-colors",
                    viewMode === "deck"
                      ? "bg-white text-black font-bold"
                      : "bg-black text-white hover:bg-white/15",
                  )}
                >
                  <Layers className="size-3.5" aria-hidden="true" />
                  Card Deck
                </button>
              </div>
            )}
          </div>

          <div className="p-6 md:p-8">
            {projects.length === 0 ? (
              <p className="font-mono text-sm text-neutral-700 py-8 text-center">
                No published projects yet. Publish projects from /admin to show
                them in this stack.
              </p>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {projects.map((project, idx) => (
                  <article
                    key={project.id}
                    className="border-2 border-black bg-white flex flex-col justify-between"
                  >
                    <div>
                      <div className="px-4 py-2 border-b-2 border-black bg-[#fafaf7] flex items-center justify-between font-mono text-xs">
                        <span className="font-bold tabular-nums">
                          CARD {String(idx + 1).padStart(2, "0")}
                        </span>
                        {project.featured && (
                          <span className="bg-black text-white px-2 py-0.5 text-[10px] uppercase tracking-wider">
                            Featured
                          </span>
                        )}
                      </div>

                      <Link
                        href={`/work/${project.slug}`}
                        className="block relative aspect-video border-b-2 border-black bg-[#efefeb] overflow-hidden group"
                      >
                        <ProjectThumbnail
                          src={project.imageUrl}
                          alt={project.title}
                          className="group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        {project.screenshots.length > 0 && (
                          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-white text-black border border-black px-2 py-0.5 font-mono text-[11px] font-semibold">
                            <Images className="size-3" aria-hidden="true" />+
                            {project.screenshots.length}
                          </span>
                        )}
                      </Link>

                      <div className="p-5 space-y-3">
                        <h3 className="font-display text-2xl font-bold tracking-tight text-black">
                          <Link
                            href={`/work/${project.slug}`}
                            className="hover:underline underline-offset-4"
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p className="text-sm text-neutral-800 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-black px-2 py-0.5 font-mono text-[11px] bg-[#fafaf7]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="px-5 py-3 border-t-2 border-black bg-[#fafaf7] flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hypercard-btn-primary px-3 py-1.5 text-xs"
                      >
                        Open Card
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>

                      <div className="flex items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hypercard-btn px-2.5 py-1.5 text-xs"
                          >
                            <Github className="size-3.5" aria-hidden="true" />
                            Source
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hypercard-btn px-2.5 py-1.5 text-xs"
                          >
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              activeProject && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-2 border-black p-5 bg-[#fafaf7]">
                    <div className="lg:col-span-6 relative aspect-video border-2 border-black bg-white overflow-hidden">
                      <ProjectThumbnail
                        src={activeProject.imageUrl}
                        alt={activeProject.title}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>

                    <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
                      <div className="space-y-3">
                        <div className="font-mono text-xs uppercase tracking-wider text-neutral-700 tabular-nums">
                          Card {safeIndex + 1} of {projects.length}
                        </div>
                        <h3 className="font-display text-3xl font-bold tracking-tight">
                          {activeProject.title}
                        </h3>
                        <p className="text-sm md:text-base text-neutral-800 leading-relaxed">
                          {activeProject.description}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {activeProject.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-black px-2 py-0.5 font-mono text-xs bg-white"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-2">
                        <Link
                          href={`/work/${activeProject.slug}`}
                          className="hypercard-btn-primary px-4 py-2 text-xs"
                        >
                          Open Full Case Study
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                        {activeProject.githubUrl && (
                          <a
                            href={activeProject.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hypercard-btn px-3 py-2 text-xs"
                          >
                            <Github className="size-3.5" aria-hidden="true" />
                            Source
                          </a>
                        )}
                        {activeProject.liveUrl && (
                          <a
                            href={activeProject.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hypercard-btn px-3 py-2 text-xs"
                          >
                            <ExternalLink
                              className="size-3.5"
                              aria-hidden="true"
                            />
                            Live
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setDeckIndex(
                          (safeIndex - 1 + projects.length) % projects.length,
                        )
                      }
                      className="hypercard-btn px-3 py-1.5 text-xs"
                    >
                      <ArrowLeft className="size-3.5" aria-hidden="true" />
                      Prev Card
                    </button>

                    <span className="font-mono text-xs tabular-nums">
                      {safeIndex + 1} / {projects.length}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setDeckIndex((safeIndex + 1) % projects.length)
                      }
                      className="hypercard-btn px-3 py-1.5 text-xs"
                    >
                      Next Card
                      <ArrowRight className="size-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;
