"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { skillCategorySchema, skillSchema } from "@/lib/validation/skills";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type CategoryFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };
export type SkillFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

export async function createCategory(
  _prev: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  await requireOwner();

  const parsed = skillCategorySchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.skillCategory.count();
  await prisma.skillCategory.create({ data: { name: parsed.data.name, sortOrder: count } });

  revalidatePath("/studio/skills");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCategory(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.skillCategory.delete({ where: { id } });
  revalidatePath("/studio/skills");
  revalidatePath("/");
}

export async function moveCategory(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as "up" | "down";

  const categories = await prisma.skillCategory.findMany({ orderBy: { sortOrder: "asc" } });
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return;

  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= categories.length) return;

  const current = categories[index];
  const swap = categories[swapIndex];

  await prisma.$transaction([
    prisma.skillCategory.update({ where: { id: current.id }, data: { sortOrder: swap.sortOrder } }),
    prisma.skillCategory.update({ where: { id: swap.id }, data: { sortOrder: current.sortOrder } }),
  ]);

  revalidatePath("/studio/skills");
  revalidatePath("/");
}

export async function createSkill(
  _prev: SkillFormState,
  formData: FormData
): Promise<SkillFormState> {
  await requireOwner();

  const parsed = skillSchema.safeParse({
    name: formData.get("name"),
    categoryId: formData.get("categoryId"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.skill.count({ where: { categoryId: parsed.data.categoryId } });
  await prisma.skill.create({
    data: { name: parsed.data.name, categoryId: parsed.data.categoryId, sortOrder: count },
  });

  revalidatePath("/studio/skills");
  revalidatePath("/");
  return { success: true };
}

export async function deleteSkill(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.skill.delete({ where: { id } });
  revalidatePath("/studio/skills");
  revalidatePath("/");
}

export async function moveSkill(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as "up" | "down";

  const skill = await prisma.skill.findUnique({ where: { id } });
  if (!skill) return;

  const siblings = await prisma.skill.findMany({
    where: { categoryId: skill.categoryId },
    orderBy: { sortOrder: "asc" },
  });
  const index = siblings.findIndex((s) => s.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (swapIndex < 0 || swapIndex >= siblings.length) return;

  const current = siblings[index];
  const swap = siblings[swapIndex];

  await prisma.$transaction([
    prisma.skill.update({ where: { id: current.id }, data: { sortOrder: swap.sortOrder } }),
    prisma.skill.update({ where: { id: swap.id }, data: { sortOrder: current.sortOrder } }),
  ]);

  revalidatePath("/studio/skills");
  revalidatePath("/");
}

export async function updateCategory(
  _prev: CategoryFormState,
  formData: FormData
): Promise<CategoryFormState> {
  await requireOwner();
  const id = formData.get("id") as string;

  const parsed = skillCategorySchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.skillCategory.update({ where: { id }, data: { name: parsed.data.name } });

  revalidatePath("/studio/skills");
  revalidatePath("/");
  return { success: true };
}

export async function updateSkill(
  _prev: SkillFormState,
  formData: FormData
): Promise<SkillFormState> {
  await requireOwner();
  const id = formData.get("id") as string;

  const parsed = skillSchema.safeParse({
    name: formData.get("name"),
    categoryId: formData.get("categoryId"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.skill.update({ where: { id }, data: { name: parsed.data.name } });

  revalidatePath("/studio/skills");
  revalidatePath("/");
  return { success: true };
}