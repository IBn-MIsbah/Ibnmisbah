import Link from "next/link";
import { ChevronRight, ExternalLink, Github, Images } from "lucide-react";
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
      className="py-28 bg-[#0a0a0a] px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-tight">
            System <span className="text-blue-500">Architectures</span>
          </h2>
          <p className="text-neutral-400 text-lg">
            Technical breakdowns and design decisions from shipped projects.
          </p>
        </div>

        {caseStudies.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111] p-10 text-center text-neutral-400">
            No case study write-ups published yet. Add full case study content
            to a project in the admin dashboard to feature it here.
          </div>
        ) : (
          <div className="space-y-10">
            {caseStudies.map((study, index) => {
              const numberLabel = String(index + 1).padStart(2, "0");

              return (
                <article
                  key={study.id}
                  className="group grid grid-cols-1 lg:grid-cols-12 gap-8 bg-white/[0.02] border border-white/10 p-8 md:p-10 rounded-3xl hover:bg-white/[0.04] transition-all duration-300"
                >
                  <div className="lg:col-span-1 text-4xl font-bold text-white/15 group-hover:text-blue-500/30 transition-colors font-mono">
                    {numberLabel}
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {study.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[11px] font-mono uppercase rounded-full border border-blue-500/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                      <Link
                        href={`/work/${study.slug}`}
                        className="hover:text-blue-400 transition-colors"
                      >
                        {study.title}
                      </Link>
                    </h3>

                    <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                      {study.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-5 pt-2">
                      <Link
                        href={`/work/${study.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-400 hover:text-white transition-colors"
                      >
                        Read Case Study
                        <ChevronRight size={14} aria-hidden="true" />
                      </Link>

                      {study.githubUrl && (
                        <a
                          href={study.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                        >
                          <Github size={14} aria-hidden="true" />
                          GitHub
                        </a>
                      )}

                      {study.liveUrl && (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-white transition-colors"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="lg:col-span-4 flex flex-col justify-between gap-4">
                    <Link
                      href={`/work/${study.slug}`}
                      className="block relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-neutral-900"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={study.imageUrl}
                        alt={study.title}
                        className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      {study.screenshots.length > 0 && (
                        <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-mono text-neutral-200 border border-white/10">
                          <Images size={12} aria-hidden="true" />
                          {study.screenshots.length} screenshot
                          {study.screenshots.length === 1 ? "" : "s"}
                        </span>
                      )}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default CaseStudySection;
