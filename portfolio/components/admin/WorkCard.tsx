"use client";

import { format } from "date-fns";
import { Building2, Pencil, Trash2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface WorkItem {
  id: string;
  orgName: string;
  role: string;
  startDate: string | Date;
  endDate: string | Date | null;
  description: string;
  location: string | null;
  sortOrder: number;
}

interface WorkCardProps {
  data: WorkItem;
  onEdit?: (item: WorkItem) => void;
  onDelete?: (item: WorkItem) => void;
}

export function WorkCard({ data, onEdit, onDelete }: WorkCardProps) {
  const startLabel = format(new Date(data.startDate), "MMM yyyy");
  const endLabel = data.endDate
    ? format(new Date(data.endDate), "MMM yyyy")
    : "Present";

  return (
    <Card className="p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
      <div className="flex items-start gap-4 min-w-0">
        <div className="h-10 w-10 shrink-0 rounded bg-primary/10 flex items-center justify-center mt-0.5">
          <Building2 className="h-5 w-5 text-primary" aria-hidden="true" />
        </div>
        <div className="min-w-0 space-y-1">
          <h3 className="font-semibold leading-tight">{data.role}</h3>
          <p className="text-sm text-muted-foreground">
            {data.orgName}
            {data.location ? ` • ${data.location}` : ""} • {startLabel} -{" "}
            {endLabel}
          </p>
          <p className="text-sm text-muted-foreground/90 whitespace-pre-line pt-1">
            {data.description}
          </p>
        </div>
      </div>
      <div className="flex gap-1 shrink-0 self-end sm:self-start">
        {onEdit && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onEdit(data)}
            aria-label={`Edit ${data.role} at ${data.orgName}`}
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
        {onDelete && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-destructive"
            onClick={() => onDelete(data)}
            aria-label={`Delete ${data.role} at ${data.orgName}`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>
    </Card>
  );
}
