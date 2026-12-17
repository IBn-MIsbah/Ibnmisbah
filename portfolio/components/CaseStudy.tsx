import Link from "next/link";
import { ChevronRight, ExternalLink, Github, Images } from "lucide-react";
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
      className="py-10 md:py-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="hypercard-card">
          <div className="bg-black text-white px-5 py-2.5 flex items-center justify-between">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              System Architectures &amp; Case Studies
            </h2>
            <span className="font-mono text-xs tabular-nums">
              {caseStudies.length} notes
            </span>
          </div>

          <div className="divide-y-2 divide-black">
            {caseStudies.map((study, index) => (
              <article
                key={study.id}
                className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-black text-white font-mono text-xs font-bold px-2 py-0.5 tabular-nums">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {study.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="border border-black px-2 py-0.5 font-mono text-[11px] bg-[#fafaf7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                    <Link
                      href={`/work/${study.slug}`}
                      className="hover:underline underline-offset-4"
                    >
                      {study.title}
                    </Link>
                  </h3>

                  <p className="text-sm md:text-base text-neutral-800 leading-relaxed">
                    {study.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <Link
                      href={`/work/${study.slug}`}
                      className="hypercard-btn-primary px-3.5 py-2 text-xs"
                    >
                      Read Case Study
                      <ChevronRight className="size-3.5" aria-hidden="true" />
                    </Link>

                    {study.githubUrl && (
                      <a
                        href={study.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hypercard-btn px-3 py-2 text-xs"
                      >
                        <Github className="size-3.5" aria-hidden="true" />
                        GitHub
                      </a>
                    )}

                    {study.liveUrl && (
                      <a
                        href={study.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hypercard-btn px-3 py-2 text-xs"
                      >
                        <ExternalLink className="size-3.5" aria-hidden="true" />
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <Link
                    href={`/work/${study.slug}`}
                    className="block relative aspect-video border-2 border-black bg-[#efefeb] overflow-hidden group"
                  >
                    <ProjectThumbnail
                      src={study.imageUrl}
                      alt={study.title}
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="group-hover:scale-[1.02] transition-transform duration-300"
                    />
                    {study.screenshots.length > 0 && (
                      <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-white text-black border border-black px-2 py-0.5 font-mono text-[11px] font-semibold">
                        <Images className="size-3" aria-hidden="true" />
                        {study.screenshots.length}
                      </span>
                    )}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudySection;
