import prisma from "@/lib/prisma";
import { DEFAULT_SITE_PROFILE } from "@/lib/defaults";
import { PublicPortfolioShell } from "@/components/PublicPortfolioShell";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const [profileRecord, projects, workRows] = await Promise.all([
    prisma.siteProfile.findUnique({ where: { id: "default" } }),
    prisma.project.findMany({
      where: { published: true },
      orderBy: [{ featured: "desc" }, { sortOrder: "asc" }, { createdAt: "desc" }],
    }),
    prisma.work.findMany({
      orderBy: [{ sortOrder: "asc" }, { startDate: "desc" }],
    }),
  ]);

  const profile = profileRecord ?? DEFAULT_SITE_PROFILE;

  const experiences = workRows.map((row) => ({
    id: row.id,
    orgName: row.orgName,
    role: row.role,
    startDate: row.startDate.toISOString(),
    endDate: row.endDate ? row.endDate.toISOString() : null,
    description: row.description,
    location: row.location,
  }));

  return (
    <PublicPortfolioShell
      profile={profile}
      projects={projects}
      experiences={experiences}
      currentYear={new Date().getFullYear()}
    />
  );
}
