import { z } from "zod";

export const credentialSchema = z.object({
  title: z.string().min(1).max(200),
  type: z.enum(["CERTIFICATION", "COURSE"]),
  issuer: z.string().optional().or(z.literal("")),
  issueDate: z.string().optional().or(z.literal("")),
  url: z.string().url().optional().or(z.literal("")),
});