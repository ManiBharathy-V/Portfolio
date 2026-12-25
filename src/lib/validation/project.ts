import { z } from "zod";

export const projectSchema = z.object({
  slug: z
    .string()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers, and hyphens only"),
  title: z.string().min(1).max(200),
  summary: z.string().min(1),
  problem: z.string().optional().or(z.literal("")),
  architecture: z.string().optional().or(z.literal("")),
  implementation: z.string().optional().or(z.literal("")),
  tradeoffs: z.string().optional().or(z.literal("")),
  result: z.string().optional().or(z.literal("")),
  techTags: z.string().optional().or(z.literal("")), // comma-separated input, parsed below
  repoUrl: z.string().url().optional().or(z.literal("")),
  demoUrl: z.string().url().optional().or(z.literal("")),
  imageUrl: z.string().url().optional().or(z.literal("")),
  featured: z.boolean(),
  published: z.boolean(),
});