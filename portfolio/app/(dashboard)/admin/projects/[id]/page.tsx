import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import CaseStudyAddForm from "@/components/Forms/CaseStudyAddForm";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdminOrRedirect();

  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });

  if (!project) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button asChild variant="ghost" size="icon">
          <Link href="/admin/projects" aria-label="Back to projects">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Edit Project</h1>
          <p className="text-sm text-muted-foreground">{project.title}</p>
        </div>
      </div>

      <CaseStudyAddForm initialData={project} />
    </div>
  );
}
