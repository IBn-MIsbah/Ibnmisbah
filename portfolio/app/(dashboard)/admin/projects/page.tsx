import Link from "next/link";
import { Plus } from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { Button } from "@/components/ui/button";
import { ProjectsTable } from "@/components/admin/ProjectsTable";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  await requireAdminOrRedirect();

  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Projects & Case Studies
          </h1>
          <p className="text-sm text-muted-foreground">
            Add projects with links, tech stacks, thumbnails, and screenshots.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/projects/new">
            <Plus className="w-4 h-4 mr-1.5" aria-hidden="true" />
            New project
          </Link>
        </Button>
      </div>

      <ProjectsTable projects={projects} />
    </div>
  );
}
