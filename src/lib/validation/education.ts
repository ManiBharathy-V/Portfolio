import { z } from "zod";

export const educationSchema = z.object({
  institution: z.string().min(1).max(200),
  degree: z.string().min(1).max(200),
  startDate: z.string().min(1),
  endDate: z.string().optional().or(z.literal("")),
  grade: z.string().optional().or(z.literal("")),
});