"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Briefcase, Calendar, Loader2, MapPin, Plus, Save } from "lucide-react";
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
import type { WorkItem } from "@/components/admin/WorkCard";

const formSchema = z.object({
  orgName: z.string().min(2, "Company name is required"),
  role: z.string().min(2, "Job title is required"),
  startDate: z.string().min(1, "Please select a start date"),
  endDate: z.string().optional(),
  location: z.string().optional(),
  description: z.string().min(10, "Please provide a brief description"),
});

type FormValues = z.infer<typeof formSchema>;

function toDateInputValue(value: string | Date | null | undefined) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toISOString().slice(0, 10);
}

interface WorkAddFormProps {
  initialData?: WorkItem | null;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const WorkAddForm = ({ initialData, onSuccess, onCancel }: WorkAddFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const isEditing = Boolean(initialData);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      orgName: initialData?.orgName ?? "",
      role: initialData?.role ?? "",
      startDate: toDateInputValue(initialData?.startDate),
      endDate: toDateInputValue(initialData?.endDate),
      location: initialData?.location ?? "",
      description: initialData?.description ?? "",
    },
  });

  useEffect(() => {
    form.reset({
      orgName: initialData?.orgName ?? "",
      role: initialData?.role ?? "",
      startDate: toDateInputValue(initialData?.startDate),
      endDate: toDateInputValue(initialData?.endDate),
      location: initialData?.location ?? "",
      description: initialData?.description ?? "",
    });
  }, [initialData, form]);

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    try {
      const url = isEditing ? `/api/work/${initialData!.id}` : "/api/work";
      const method = isEditing ? "PATCH" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          endDate: values.endDate || null,
          location: values.location || null,
        }),
      });

      if (!response.ok) {
        const error = (await response.json().catch(() => ({}))) as {
          message?: string;
        };
        throw new Error(error.message || "Failed to save work experience.");
      }

      toast.success(
        isEditing
          ? "Work experience updated."
          : "Work experience added successfully.",
      );
      if (!isEditing) {
        form.reset({
          orgName: "",
          role: "",
          startDate: "",
          endDate: "",
          location: "",
          description: "",
        });
      }
      onSuccess?.();
    } catch (error) {
      console.error(error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to save work experience.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 p-6 border rounded-xl bg-background"
      >
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b">
            <div className="flex items-center gap-2">
              {isEditing ? (
                <Save className="w-5 h-5 text-primary" aria-hidden="true" />
              ) : (
                <Plus className="w-5 h-5 text-primary" aria-hidden="true" />
              )}
              <h2 className="text-lg font-semibold">
                {isEditing ? "Edit Experience" : "Add Experience"}
              </h2>
            </div>
            {onCancel && (
              <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
                Cancel
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="orgName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Organization</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Briefcase
                        className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input
                        placeholder="Acme Corp"
                        className="pl-9"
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
              name="role"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Role</FormLabel>
                  <FormControl>
                    <Input placeholder="Senior Developer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              control={form.control}
              name="startDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Start Date</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Calendar
                        className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                      <Input type="date" className="pl-9" {...field} />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="endDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>End Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} value={field.value || ""} />
                  </FormControl>
                  <FormDescription>Leave empty if current.</FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="location"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Location</FormLabel>
                <FormControl>
                  <div className="relative">
                    <MapPin
                      className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      placeholder="Remote / Addis Ababa"
                      className="pl-9"
                      {...field}
                      value={field.value || ""}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="description"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Describe your impact and technologies used..."
                    className="resize-y min-h-30"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
              Saving...
            </>
          ) : isEditing ? (
            "Update Experience"
          ) : (
            "Save Experience"
          )}
        </Button>
      </form>
    </Form>
  );
};

export default WorkAddForm;
