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
      className="py-28 bg-[#0a0a0a] px-6 md:px-12 border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Experience
          </h2>
          <p className="text-neutral-400 text-lg">
            Roles and engineering work across teams.
          </p>
        </div>

        {experiences.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111] p-10 text-center text-neutral-400">
            No work experience entries published yet.
          </div>
        ) : (
          <div className="space-y-6">
            {experiences.map((item) => {
              const startLabel = format(new Date(item.startDate), "MMM yyyy");
              const endLabel = item.endDate
                ? format(new Date(item.endDate), "MMM yyyy")
                : "Present";

              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-[#111] p-7 md:p-8 flex flex-col md:flex-row md:items-start justify-between gap-6"
                >
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <Building2 size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-xl font-bold text-white">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-blue-400">
                          {item.orgName}
                        </p>
                      </div>
                    </div>

                    <p className="text-neutral-300 text-sm md:text-base leading-relaxed whitespace-pre-line pt-1">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-row md:flex-col items-start md:items-end gap-3 md:gap-2 text-xs font-mono text-neutral-400 shrink-0">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={13} aria-hidden="true" />
                      {startLabel} - {endLabel}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} aria-hidden="true" />
                        {item.location}
                      </span>
                    )}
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

export default ExperienceSection;
