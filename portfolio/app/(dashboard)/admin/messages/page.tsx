import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { MessagesManager } from "@/components/admin/MessagesManager";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  await requireAdminOrRedirect();

  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Messages</h1>
        <p className="text-sm text-muted-foreground">
          Inquiries sent through your public portfolio contact form.
        </p>
      </div>

      <MessagesManager messages={messages} />
    </div>
  );
}
