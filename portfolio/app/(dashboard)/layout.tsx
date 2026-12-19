import type { Metadata } from "next";
import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { Toaster } from "@/components/ui/sonner";
import "../globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portfolio Admin | Ibn_Misbah",
  description: "Admin dashboard for managing projects, work history, and contact info",
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminOrRedirect();

  const unreadCount = await prisma.contactMessage
    .count({ where: { read: false } })
    .catch(() => 0);

  return (
    <html lang="en" data-scroll-behavior="smooth" className="dark">
      <body className="bg-background text-foreground antialiased">
        <div className="flex min-h-screen flex-col md:flex-row bg-background">
          <AdminSidebar
            userName={session.user.name}
            userEmail={session.user.email}
            unreadCount={unreadCount}
          />

          <main className="flex-1 p-4 sm:p-6 md:p-8 bg-muted/20">
            <div className="max-w-5xl mx-auto">{children}</div>
          </main>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
