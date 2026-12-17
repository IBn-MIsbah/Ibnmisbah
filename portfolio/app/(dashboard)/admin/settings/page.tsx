import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { DEFAULT_SITE_PROFILE } from "@/lib/defaults";
import { SiteProfileForm } from "@/components/Forms/SiteProfileForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  await requireAdminOrRedirect();

  const profile = await prisma.siteProfile.findUnique({
    where: { id: "default" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Contact & Profile Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Update your hero bio, availability text, email, phone numbers, social
          links, and resume.
        </p>
      </div>

      <SiteProfileForm initialData={profile ?? DEFAULT_SITE_PROFILE} />
    </div>
  );
}
