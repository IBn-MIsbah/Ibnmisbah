import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import CaseStudyAddForm from "@/components/Forms/CaseStudyAddForm";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  await requireAdminOrRedirect();

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon">
          <Link href="/admin/projects" aria-label="Back to projects">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">New Project</h1>
          <p className="text-sm text-muted-foreground">
            Create a portfolio project or technical case study.
          </p>
        </div>
      </div>

      <CaseStudyAddForm />
    </div>
  );
}
