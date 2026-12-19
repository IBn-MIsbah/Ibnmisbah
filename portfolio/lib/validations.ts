import * as z from "zod";

const optionalUrl = z
  .union([z.url("Must be a valid URL"), z.literal(""), z.null()])
  .optional()
  .transform((val) => (val ? val : null));

const optionalText = z
  .union([z.string(), z.null()])
  .optional()
  .transform((val) => {
    const trimmed = val?.trim();
    return trimmed ? trimmed : null;
  });

export const projectPayloadSchema = z.object({
  title: z.string().trim().min(2, "Title is required"),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .regex(
      /^[a-z0-9-]+$/,
      "Slugs can only contain lowercase letters, numbers, and hyphens",
    ),
  description: z.string().trim().min(10, "Summary must be at least 10 characters"),
  content: optionalText,
  imageUrl: z.url("Thumbnail must be a valid URL"),
  screenshots: z.array(z.url("Each screenshot must be a valid URL")).default([]),
  githubUrl: optionalUrl,
  liveUrl: optionalUrl,
  techStack: z
    .array(z.string().trim().min(1))
    .min(1, "Enter at least one technology"),
  featured: z.boolean().default(false),
  sortOrder: z.coerce.number().int().min(0).default(0),
  published: z.boolean().default(false),
});

export const projectUpdateSchema = projectPayloadSchema.partial();

export const workPayloadSchema = z.object({
  orgName: z.string().trim().min(2, "Organization name is required"),
  role: z.string().trim().min(2, "Role title is required"),
  startDate: z
    .string()
    .min(1, "Start date is required")
    .refine((val) => !Number.isNaN(Date.parse(val)), "Invalid start date"),
  endDate: z
    .union([z.string(), z.null()])
    .optional()
    .refine(
      (val) => !val || !Number.isNaN(Date.parse(val)),
      "Invalid end date",
    )
    .transform((val) => (val ? val : null)),
  location: optionalText,
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters"),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export const workUpdateSchema = workPayloadSchema.partial();

export const siteProfileSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  tagline: z.string().trim().min(2, "Tagline is required"),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters"),
  availabilityText: optionalText,
  email: z.email("Enter a valid email address"),
  phonePrimary: optionalText,
  phoneSecondary: optionalText,
  location: optionalText,
  githubUrl: optionalUrl,
  xUrl: optionalUrl,
  linkedinUrl: optionalUrl,
  telegramUrl: optionalUrl,
  resumeUrl: optionalUrl,
  avatarUrl: optionalUrl,
});

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  email: z.email("Enter a valid email address"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
  website: z.string().max(0).optional(), // Honeypot field
});
