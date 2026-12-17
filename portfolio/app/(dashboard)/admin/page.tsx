import Link from "next/link";
import { format } from "date-fns";
import {
  Briefcase,
  Folder,
  Globe,
  Mail,
  Plus,
  Settings,
} from "lucide-react";
import prisma from "@/lib/prisma";
import { requireAdminOrRedirect } from "@/app/lib/auth";
import { StatCard } from "@/components/admin/StatCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  await requireAdminOrRedirect();

  const [
    totalProjects,
    publishedProjects,
    workCount,
    unreadMessages,
    recentProjects,
    recentMessages,
  ] = await Promise.all([
    prisma.project.count(),
    prisma.project.count({ where: { published: true } }),
    prisma.work.count(),
    prisma.contactMessage.count({ where: { read: false } }),
    prisma.project.findMany({
      orderBy: { updatedAt: "desc" },
      take: 4,
    }),
    prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
    }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
          <p className="text-sm text-muted-foreground">
            Manage projects, work experience, profile links, and visitor
            messages.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild size="sm">
            <Link href="/admin/projects/new">
              <Plus className="w-4 h-4 mr-1.5" aria-hidden="true" />
              New project
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/experience">
              <Briefcase className="w-4 h-4 mr-1.5" aria-hidden="true" />
              Add experience
            </Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <Link href="/admin/settings">
              <Settings className="w-4 h-4 mr-1.5" aria-hidden="true" />
              Contact info
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Projects"
          value={totalProjects}
          icon={Folder}
          description={`${publishedProjects} published`}
        />
        <StatCard
          title="Published"
          value={publishedProjects}
          icon={Globe}
          description="Visible on portfolio"
        />
        <StatCard
          title="Work Experience"
          value={workCount}
          icon={Briefcase}
          description="Roles recorded"
        />
        <StatCard
          title="Unread Messages"
          value={unreadMessages}
          icon={Mail}
          description="From contact form"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent projects</CardTitle>
              <CardDescription>
                Latest case studies and builds
              </CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/projects">View all</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentProjects.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No projects yet. Create your first project to show it on the
                portfolio.
              </p>
            ) : (
              recentProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/admin/projects/${project.id}`}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3 hover:bg-accent/50 transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {project.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      /{project.slug}
                    </p>
                  </div>
                  <Badge variant={project.published ? "default" : "secondary"}>
                    {project.published ? "Published" : "Draft"}
                  </Badge>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-base">Recent messages</CardTitle>
              <CardDescription>
                Submissions from the contact section
              </CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/admin/messages">Inbox</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentMessages.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No messages received yet.
              </p>
            ) : (
              recentMessages.map((msg) => (
                <Link
                  key={msg.id}
                  href="/admin/messages"
                  className="block rounded-lg border p-3 hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-medium truncate">
                      {msg.name}
                    </span>
                    <span className="text-xs text-muted-foreground shrink-0">
                      {format(msg.createdAt, "MMM d")}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate mt-0.5">
                    {msg.message}
                  </p>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
