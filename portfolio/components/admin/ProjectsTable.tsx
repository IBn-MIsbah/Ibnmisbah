"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ExternalLink,
  Github,
  Images,
  Pencil,
  Star,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";

export interface ProjectListItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  imageUrl: string;
  screenshots: string[];
  featured: boolean;
  published: boolean;
}

export function ProjectsTable({ projects }: { projects: ProjectListItem[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "published" | "draft">("all");
  const [deleteTarget, setDeleteTarget] = useState<ProjectListItem | null>(
    null,
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const publishedCount = projects.filter((p) => p.published).length;
  const draftCount = projects.length - publishedCount;
  const visibleProjects = projects.filter((p) => {
    if (filter === "published") return p.published;
    if (filter === "draft") return !p.published;
    return true;
  });

  async function togglePublish(project: ProjectListItem) {
    setTogglingId(project.id);
    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ published: !project.published }),
      });

      if (!response.ok) {
        throw new Error("Failed to update publish state");
      }

      toast.success(
        !project.published ? "Project published" : "Moved to drafts",
      );
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Could not update publish status.");
    } finally {
      setTogglingId(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`/api/projects/${deleteTarget.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Failed to delete project");
      }
      toast.success(`Deleted "${deleteTarget.title}"`);
      setDeleteTarget(null);
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Could not delete project.");
    } finally {
      setIsDeleting(false);
    }
  }

  if (projects.length === 0) {
    return (
      <Card className="p-8 text-center space-y-3">
        <p className="text-sm text-muted-foreground">
          No projects created yet.
        </p>
        <Button asChild size="sm">
          <Link href="/admin/projects/new">Create your first project</Link>
        </Button>
      </Card>
    );
  }

  return (
    <>
      <Tabs
        value={filter}
        onValueChange={(val) =>
          setFilter(val as "all" | "published" | "draft")
        }
        className="mb-4"
      >
        <TabsList>
          <TabsTrigger value="all">All ({projects.length})</TabsTrigger>
          <TabsTrigger value="published">
            Published ({publishedCount})
          </TabsTrigger>
          <TabsTrigger value="draft">Drafts ({draftCount})</TabsTrigger>
        </TabsList>
      </Tabs>

      <div className="space-y-4">
        {visibleProjects.map((project) => (
          <Card
            key={project.id}
            className="p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between"
          >
            <div className="flex items-start gap-4 min-w-0 flex-1">
              <div className="h-16 w-24 shrink-0 overflow-hidden rounded-md border bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-semibold leading-tight truncate">
                    {project.title}
                  </h2>
                  {project.featured && (
                    <Badge variant="outline" className="gap-1">
                      <Star className="h-3 w-3" aria-hidden="true" />
                      Featured
                    </Badge>
                  )}
                  <Badge variant={project.published ? "default" : "secondary"}>
                    {project.published ? "Published" : "Draft"}
                  </Badge>
                </div>

                <p className="text-xs font-mono text-muted-foreground">
                  /{project.slug}
                  {project.screenshots.length > 0 && (
                    <span className="inline-flex items-center gap-1 ml-3">
                      <Images className="h-3 w-3" aria-hidden="true" />
                      {project.screenshots.length} screenshot
                      {project.screenshots.length === 1 ? "" : "s"}
                    </span>
                  )}
                </p>

                <p className="text-sm text-muted-foreground line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-[11px]">
                      {tech}
                    </Badge>
                  ))}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground ml-2"
                    >
                      <Github className="h-3.5 w-3.5" aria-hidden="true" />
                      Repo
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground ml-2"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Live
                    </a>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Published</span>
                <Switch
                  aria-label={`Toggle publish for ${project.title}`}
                  checked={project.published}
                  disabled={togglingId === project.id}
                  onCheckedChange={() => togglePublish(project)}
                />
              </div>

              <Button asChild variant="outline" size="sm">
                <Link href={`/admin/projects/${project.id}`}>
                  <Pencil className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
                  Edit
                </Link>
              </Button>

              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="text-destructive"
                aria-label={`Delete ${project.title}`}
                onClick={() => setDeleteTarget(project)}
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete project?"
        description={
          deleteTarget
            ? `This permanently deletes "${deleteTarget.title}" and any uploaded Vercel Blob images attached to it.`
            : ""
        }
        confirmLabel="Delete project"
        isLoading={isDeleting}
        onConfirm={confirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}
