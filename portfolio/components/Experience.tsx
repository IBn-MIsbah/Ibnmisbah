import { format } from "date-fns";
import { Building2, Calendar, MapPin } from "lucide-react";
import type { PublicWork } from "@/lib/portfolio-types";

interface ExperienceSectionProps {
  innerRef: (node?: Element | null) => void;
  experiences: PublicWork[];
}

const ExperienceSection = ({
  innerRef,
  experiences,
}: ExperienceSectionProps) => {
  return (
    <section
      ref={innerRef}
      id="experience"
      className="py-10 md:py-14 px-4 md:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="hypercard-card">
          <div className="bg-black text-white px-5 py-2.5 flex items-center justify-between">
            <h2 className="font-mono text-xs font-bold uppercase tracking-widest">
              Work Experience
            </h2>
            <span className="font-mono text-xs tabular-nums">
              {experiences.length} role{experiences.length === 1 ? "" : "s"}
            </span>
          </div>

          {experiences.length === 0 ? (
            <p className="p-8 text-center font-mono text-sm text-neutral-700">
              No work experience entries published yet.
            </p>
          ) : (
            <div className="divide-y-2 divide-black">
              {experiences.map((item) => {
                const startLabel = format(new Date(item.startDate), "MMM yyyy");
                const endLabel = item.endDate
                  ? format(new Date(item.endDate), "MMM yyyy")
                  : "Present";

                return (
                  <article key={item.id} className="p-6 md:p-8 space-y-3">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="p-2 border-2 border-black bg-[#fafaf7] shrink-0">
                          <Building2 className="size-4" aria-hidden="true" />
                        </span>
                        <div>
                          <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight">
                            {item.role}
                          </h3>
                          <p className="font-mono text-xs md:text-sm font-semibold text-neutral-800">
                            {item.orgName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="inline-flex items-center gap-1.5 border border-black px-2.5 py-1 bg-[#fafaf7] tabular-nums">
                          <Calendar className="size-3.5" aria-hidden="true" />
                          {startLabel} — {endLabel}
                        </span>
                        {item.location && (
                          <span className="inline-flex items-center gap-1.5 border border-black px-2.5 py-1 bg-white">
                            <MapPin className="size-3.5" aria-hidden="true" />
                            {item.location}
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-sm md:text-base text-neutral-800 leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
