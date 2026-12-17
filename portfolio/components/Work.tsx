import Link from "next/link";
import { ArrowUpRight, ExternalLink, Github, Images } from "lucide-react";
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
      className="py-28 bg-[#0a0a0a] px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold text-white">
              Selected Work
            </h2>
            <p className="text-neutral-400 text-lg mt-4">
              Shipped systems, APIs, and fullstack builds.
            </p>
          </div>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111] p-10 text-center text-neutral-400">
            No published projects yet. Publish projects from the admin
            dashboard to display them here.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col justify-between bg-[#111] border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300"
              >
                <div>
                  <Link
                    href={`/work/${project.slug}`}
                    className="block relative aspect-video bg-neutral-900 overflow-hidden border-b border-white/5"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="h-full w-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    {project.screenshots.length > 0 && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-mono text-neutral-200 border border-white/10">
                        <Images size={12} aria-hidden="true" />
                        +{project.screenshots.length}
                      </span>
                    )}
                  </Link>

                  <div className="p-7 pb-4 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-mono text-[11px]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl font-bold text-white">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:text-blue-400 transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-neutral-400 leading-relaxed text-sm">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-7 pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-white/5 mt-2">
                  <Link
                    href={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-white transition-colors"
                  >
                    Details
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>

                  <div className="flex items-center gap-4 text-neutral-400">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono hover:text-white transition-colors"
                      >
                        <Github size={15} aria-hidden="true" />
                        Source
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono hover:text-white transition-colors"
                      >
                        <ExternalLink size={15} aria-hidden="true" />
                        Live
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default WorkSection;
