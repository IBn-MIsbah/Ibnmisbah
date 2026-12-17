import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { ExperienceManager } from "@/components/admin/ExperienceManager";

export const dynamic = "force-dynamic";

export default async function AdminExperiencePage() {
  await requireAdminOrRedirect();

  const entries = await prisma.work.findMany({
    orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Work Experience</h1>
        <p className="text-sm text-muted-foreground">
          Add, edit, or remove roles displayed on your portfolio.
        </p>
      </div>

      <ExperienceManager entries={entries} />
    </div>
  );
}
