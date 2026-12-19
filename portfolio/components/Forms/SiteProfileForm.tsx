"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Loader2, Save } from "lucide-react";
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
import { ImageUpload } from "@/components/admin/ImageUpload";

const formSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  tagline: z.string().min(2, "Tagline is required"),
  bio: z.string().min(10, "Bio must be at least 10 characters"),
  availabilityText: z.string(),
  email: z.email("Enter a valid email address"),
  phonePrimary: z.string(),
  phoneSecondary: z.string(),
  location: z.string(),
  githubUrl: z.url("Must be a valid URL").or(z.literal("")),
  xUrl: z.url("Must be a valid URL").or(z.literal("")),
  linkedinUrl: z.url("Must be a valid URL").or(z.literal("")),
  telegramUrl: z.url("Must be a valid URL").or(z.literal("")),
  resumeUrl: z.url("Must be a valid URL").or(z.literal("")),
  avatarUrl: z.url("Must be a valid URL").or(z.literal("")),
});

type FormValues = z.infer<typeof formSchema>;

export interface SiteProfileData {
  fullName: string;
  tagline: string;
  bio: string;
  availabilityText: string | null;
  email: string;
  phonePrimary: string | null;
  phoneSecondary: string | null;
  location: string | null;
  githubUrl: string | null;
  xUrl: string | null;
  linkedinUrl: string | null;
  telegramUrl: string | null;
  resumeUrl: string | null;
  avatarUrl: string | null;
}

export function SiteProfileForm({
  initialData,
}: {
  initialData: SiteProfileData;
}) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: initialData.fullName,
      tagline: initialData.tagline,
      bio: initialData.bio,
      availabilityText: initialData.availabilityText ?? "",
      email: initialData.email,
      phonePrimary: initialData.phonePrimary ?? "",
      phoneSecondary: initialData.phoneSecondary ?? "",
      location: initialData.location ?? "",
      githubUrl: initialData.githubUrl ?? "",
      xUrl: initialData.xUrl ?? "",
      linkedinUrl: initialData.linkedinUrl ?? "",
      telegramUrl: initialData.telegramUrl ?? "",
      resumeUrl: initialData.resumeUrl ?? "",
      avatarUrl: initialData.avatarUrl ?? "",
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSaving(true);
    try {
      const response = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(error.message || "Failed to save contact & profile info");
      }

      toast.success("Profile & contact info saved");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save profile settings.",
      );
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8 max-w-4xl p-6 border rounded-xl bg-card"
      >
        <div className="space-y-4">
          <h2 className="text-lg font-semibold border-b pb-2">
            Identity & Hero Copy
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="fullName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Full Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="tagline"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Hero Eyebrow / Tagline</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="bio"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Bio</FormLabel>
                <FormControl>
                  <Textarea rows={3} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="avatarUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Profile Picture (Optional)</FormLabel>
                <FormControl>
                  <ImageUpload
                    value={field.value}
                    onChange={field.onChange}
                    placeholder="https://... or upload a portrait"
                  />
                </FormControl>
                <FormDescription>
                  Displayed on your public welcome card only when uploaded or
                  set. Clear it to hide the portrait.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="availabilityText"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Availability Status</FormLabel>
                <FormControl>
                  <Input
                    placeholder="Currently open to backend-focused roles..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold border-b pb-2">
            Contact Details
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Public Email</FormLabel>
                  <FormControl>
                    <Input type="email" spellCheck={false} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="Addis Ababa, Ethiopia" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phonePrimary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Primary Phone (Optional)</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phoneSecondary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Secondary Phone (Optional)</FormLabel>
                  <FormControl>
                    <Input type="tel" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-semibold border-b pb-2">
            Social Links & Resume
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="githubUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>GitHub URL</FormLabel>
                  <FormControl>
                    <Input type="url" placeholder="https://github.com/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="xUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>X (Twitter) URL</FormLabel>
                  <FormControl>
                    <Input type="url" placeholder="https://x.com/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="linkedinUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>LinkedIn URL</FormLabel>
                  <FormControl>
                    <Input
                      type="url"
                      placeholder="https://linkedin.com/in/..."
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="telegramUrl"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Telegram URL</FormLabel>
                  <FormControl>
                    <Input type="url" placeholder="https://t.me/..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="resumeUrl"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Resume / CV URL (Optional)</FormLabel>
                <FormControl>
                  <ImageUpload
                    value={field.value}
                    onChange={field.onChange}
                    accept="application/pdf"
                    isDocument
                    placeholder="https://... or upload PDF"
                  />
                </FormControl>
                <FormDescription>
                  Upload a PDF via Vercel Blob or paste an external resume link.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" disabled={isSaving} className="w-full sm:w-auto">
          {isSaving ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" aria-hidden="true" />
              Save Settings
            </>
          )}
        </Button>
      </form>
    </Form>
  );
}
