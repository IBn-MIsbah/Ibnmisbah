import { format } from "date-fns";
import { Building2, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
      className="py-24 md:py-28 bg-background px-6 md:px-12 border-t border-border"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="space-y-2">
          <Badge variant="outline" className="font-mono text-xs uppercase">
            Experience
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            Work History
          </h2>
          <p className="text-muted-foreground text-base md:text-lg">
            Engineering roles, backend responsibilities, and team delivery.
          </p>
        </div>

        {experiences.length === 0 ? (
          <Card className="p-10 text-center">
            <p className="text-muted-foreground">
              No work experience entries published yet.
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {experiences.map((item) => {
              const startLabel = format(new Date(item.startDate), "MMM yyyy");
              const endLabel = item.endDate
                ? format(new Date(item.endDate), "MMM yyyy")
                : "Present";

              return (
                <Card
                  key={item.id}
                  className="border-border/80 bg-card hover:border-primary/40 transition-colors"
                >
                  <CardHeader className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 rounded-lg bg-primary/10 text-primary border border-primary/20 shrink-0 mt-0.5">
                        <Building2 className="size-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1">
                        <CardTitle className="text-xl">{item.role}</CardTitle>
                        <CardDescription className="text-primary font-medium">
                          {item.orgName}
                        </CardDescription>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground shrink-0">
                      <Badge variant="secondary" className="gap-1.5 font-mono">
                        <Calendar className="size-3" aria-hidden="true" />
                        {startLabel} - {endLabel}
                      </Badge>
                      {item.location && (
                        <Badge variant="outline" className="gap-1.5 font-mono">
                          <MapPin className="size-3" aria-hidden="true" />
                          {item.location}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExperienceSection;
