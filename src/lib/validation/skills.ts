import { z } from "zod";

export const skillCategorySchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
});

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  categoryId: z.string().min(1, "Category is required"),
});