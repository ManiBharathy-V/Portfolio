import { z } from "zod";

export const contactLinkSchema = z.object({
  label: z.string().min(1).max(100),
  url: z.string().min(1).max(500),
  icon: z.string().optional().or(z.literal("")),
});