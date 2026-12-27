import { z } from "zod";

export const profileSchema = z.object({
  name: z.string().min(1, "Name is required").max(200),
  roleHeadline: z.string().min(1, "Role headline is required").max(200),
  valueProposition: z.string().min(1, "Value proposition is required"),
  aboutSummary: z.string().min(1, "About summary is required"),
  heroImageUrl: z.string().url().optional().or(z.literal("")),
  resumeUrl: z.string().url().optional().or(z.literal("")),
  availabilityStatus: z.string().max(100).optional().or(z.literal("")),
  published: z.boolean(),
});

export type ProfileInput = z.infer<typeof profileSchema>;