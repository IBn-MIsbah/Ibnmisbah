"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import {
  Code2,
  Eye,
  FileUp,
  Github,
  Link as LinkIcon,
  Loader2,
  Pencil,
  Type,
  Wand2,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Switch } from "@/components/ui/switch";
import { ImageUpload } from "@/components/admin/ImageUpload";
import { ScreenshotGalleryInput } from "@/components/admin/ScreenshotGalleryInput";
import { MarkdownContent } from "@/components/MarkdownContent";

const formSchema = z.object({
  title: z.string().min(2, "Title is required"),
  slug: z
    .string()
    .min(2, "Slug is required")
    .regex(
      /^[a-z0-9-]+$/,
      "Slugs can only contain lowercase letters, numbers, and hyphens",
    ),
  description: z.string().min(10, "Summary must be at least 10 characters"),
  content: z.string(),
  imageUrl: z.url("Must be a valid image URL"),
  screenshots: z.array(z.url("Each screenshot must be a valid URL")),
  githubUrl: z.url("Must be a valid URL").or(z.literal("")),
  liveUrl: z.url("Must be a valid URL").or(z.literal("")),
  techStack: z
    .string()
    .min(1, "Enter at least one technology (comma separated)"),
  sortOrder: z.number().int().min(0),
  featured: z.boolean(),
  published: z.boolean(),
});

type FormValues = z.infer<typeof formSchema>;

export interface ProjectFormInitialData {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string | null;
  imageUrl: string;
  screenshots: string[];
  githubUrl: string | null;
  liveUrl: string | null;
  techStack: string[];
  sortOrder: number;
  featured: boolean;
  published: boolean;
}

interface CaseStudyAddFormProps {
  initialData?: ProjectFormInitialData;
}

const CaseStudyAddForm = ({ initialData }: CaseStudyAddFormProps) => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const mdFileInputRef = useRef<HTMLInputElement>(null);
  const isEditing = Boolean(initialData);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: initialData?.title ?? "",
      slug: initialData?.slug ?? "",
      description: initialData?.description ?? "",
      content: initialData?.content ?? "",
      imageUrl: initialData?.imageUrl ?? "",
      screenshots: initialData?.screenshots ?? [],
      githubUrl: initialData?.githubUrl ?? "",
      liveUrl: initialData?.liveUrl ?? "",
      techStack: initialData?.techStack.join(", ") ?? "",
      sortOrder: initialData?.sortOrder ?? 0,
      featured: initialData?.featured ?? false,
      published: initialData?.published ?? false,
    },
    mode: "onBlur",
  });

  const generateSlug = () => {
    const title = form.getValues("title");
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
    form.setValue("slug", slug, { shouldValidate: true });
  };

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    try {
      const payload = {
        ...values,
        techStack: values.techStack
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        content: values.content || null,
        githubUrl: values.githubUrl || null,
        liveUrl: values.liveUrl || null,
      };

      const url = isEditing
        ? `/api/projects/${initialData!.id}`
        : "/api/projects";
      const method = isEditing ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(error.message || "Failed to save project");
      }

      toast.success(
        isEditing ? "Project updated." : "Project created successfully.",
      );
      router.push("/admin/projects");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error ? error.message : "Failed to save project.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 max-w-4xl p-6 border rounded-xl bg-card"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="title"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Project Title</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Type
                      className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      className="pl-9"
                      placeholder="E-commerce Platform"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="slug"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex justify-between">
                  <span>Slug</span>
                  <button
                    type="button"
                    onClick={generateSlug}
                    className="text-xs text-primary flex items-center hover:underline"
                  >
                    <Wand2 className="h-3 w-3 mr-1" aria-hidden="true" />
                    Auto-generate
                  </button>
                </FormLabel>
                <FormControl>
                  <Input
                    placeholder="ecommerce-platform"
                    spellCheck={false}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="imageUrl"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Thumbnail Image</FormLabel>
              <FormControl>
                <ImageUpload
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="https://... or upload an image"
                />
              </FormControl>
              <FormDescription>
                Upload a file (requires BLOB_READ_WRITE_TOKEN) or paste an image
                URL.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="screenshots"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Screenshots Gallery</FormLabel>
              <FormControl>
                <ScreenshotGalleryInput
                  value={field.value}
                  onChange={field.onChange}
                />
              </FormControl>
              <FormDescription>
                Add multiple screenshots to showcase architecture diagrams or UI
                views.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FormField
            control={form.control}
            name="techStack"
            render={({ field }) => (
              <FormItem className="md:col-span-2">
                <FormLabel>Tech Stack</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Code2
                      className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      className="pl-9"
                      placeholder="Next.js, Tailwind, Prisma, PostgreSQL"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormDescription>
                  Separate technologies with commas.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="sortOrder"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sort Order</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    min={0}
                    value={field.value}
                    onChange={(e) =>
                      field.onChange(
                        Math.max(0, Number.parseInt(e.target.value, 10) || 0),
                      )
                    }
                  />
                </FormControl>
                <FormDescription>Lower numbers appear first.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="githubUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>GitHub Repo (Optional)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <Github
                      className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="url"
                      className="pl-9"
                      placeholder="https://github.com/..."
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="liveUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Live Demo URL (Optional)</FormLabel>
                <FormControl>
                  <div className="relative">
                    <LinkIcon
                      className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="url"
                      className="pl-9"
                      placeholder="https://project.com"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Short Summary</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="A brief overview of the project..."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <FormLabel>Full Case Study Content (Markdown)</FormLabel>
                <div className="flex items-center gap-2">
                  <input
                    ref={mdFileInputRef}
                    type="file"
                    accept=".md,.markdown,text/markdown,text/plain"
                    className="sr-only"
                    aria-hidden="true"
                    tabIndex={-1}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      e.target.value = "";
                      if (!file) return;
                      const text = await file.text();
                      field.onChange(text);
                      toast.success(`Imported ${file.name}`);
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="xs"
                    onClick={() => mdFileInputRef.current?.click()}
                  >
                    <FileUp className="h-3 w-3 mr-1" aria-hidden="true" />
                    Import .md
                  </Button>
                  <Button
                    type="button"
                    variant={isPreviewMode ? "secondary" : "outline"}
                    size="xs"
                    onClick={() => setIsPreviewMode((prev) => !prev)}
                  >
                    {isPreviewMode ? (
                      <>
                        <Pencil className="h-3 w-3 mr-1" aria-hidden="true" />
                        Write
                      </>
                    ) : (
                      <>
                        <Eye className="h-3 w-3 mr-1" aria-hidden="true" />
                        Preview
                      </>
                    )}
                  </Button>
                </div>
              </div>
              <FormControl>
                {isPreviewMode ? (
                  <div className="min-h-50 rounded-md border bg-background p-4">
                    {field.value.trim() ? (
                      <MarkdownContent content={field.value} variant="theme" />
                    ) : (
                      <p className="text-sm text-muted-foreground">
                        Nothing to preview yet.
                      </p>
                    )}
                  </div>
                ) : (
                  <Textarea
                    placeholder="Write Markdown (# Heading, lists, code blocks, tables) or import a .md file..."
                    className="min-h-50 font-mono text-sm"
                    {...field}
                  />
                )}
              </FormControl>
              <FormDescription>
                Supports GitHub-Flavored Markdown (headings, lists, code blocks,
                tables, links, and images).
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="featured"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5 pr-4">
                  <FormLabel className="text-base">Featured</FormLabel>
                  <FormDescription>
                    Highlight in selected work or case studies.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="published"
            render={({ field }) => (
              <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5 pr-4">
                  <FormLabel className="text-base">Publish Project</FormLabel>
                  <FormDescription>
                    Make visible on your public portfolio.
                  </FormDescription>
                </div>
                <FormControl>
                  <Switch
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/projects")}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button type="submit" className="flex-1" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2
                  className="mr-2 h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                {isEditing ? "Updating..." : "Creating..."}
              </>
            ) : isEditing ? (
              "Save Changes"
            ) : (
              "Create Project"
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default CaseStudyAddForm;
