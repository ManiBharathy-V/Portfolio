import { z } from "zod";

export const experienceSchema = z.object({
  company: z.string().min(1).max(200),
  role: z.string().min(1).max(200),
  startDate: z.string().min(1, "Start date required"),
  endDate: z.string().optional().or(z.literal("")),
  isCurrent: z.boolean(),
  description: z.string().min(1),
});