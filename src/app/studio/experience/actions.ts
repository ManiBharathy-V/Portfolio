"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { experienceSchema } from "@/lib/validation/experience";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type ExperienceFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

export async function createExperience(
  _prev: ExperienceFormState,
  formData: FormData
): Promise<ExperienceFormState> {
  await requireOwner();

  const parsed = experienceSchema.safeParse({
    company: formData.get("company"),
    role: formData.get("role"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || "",
    isCurrent: formData.get("isCurrent") === "on",
    description: formData.get("description"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.experience.count();
  await prisma.experience.create({
    data: {
      company: parsed.data.company,
      role: parsed.data.role,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
      isCurrent: parsed.data.isCurrent,
      description: parsed.data.description,
      sortOrder: count,
    },
  });

  revalidatePath("/studio/experience");
  revalidatePath("/");
  return { success: true };
}

export async function deleteExperience(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.experience.delete({ where: { id } });
  revalidatePath("/studio/experience");
  revalidatePath("/");
}

export async function moveExperience(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as "up" | "down";

  const items = await prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });
  const index = items.findIndex((e) => e.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || swapIndex < 0 || swapIndex >= items.length) return;

  const current = items[index];
  const swap = items[swapIndex];

  await prisma.$transaction([
    prisma.experience.update({ where: { id: current.id }, data: { sortOrder: swap.sortOrder } }),
    prisma.experience.update({ where: { id: swap.id }, data: { sortOrder: current.sortOrder } }),
  ]);

  revalidatePath("/studio/experience");
  revalidatePath("/");
}

export async function updateExperience(
  _prev: ExperienceFormState,
  formData: FormData
): Promise<ExperienceFormState> {
  await requireOwner();

  const id = formData.get("id") as string;
  const parsed = experienceSchema.safeParse({
    company: formData.get("company"),
    role: formData.get("role"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || "",
    isCurrent: formData.get("isCurrent") === "on",
    description: formData.get("description"),
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.experience.update({
    where: { id },
    data: {
      company: parsed.data.company,
      role: parsed.data.role,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
      isCurrent: parsed.data.isCurrent,
      description: parsed.data.description,
    },
  });

  revalidatePath("/studio/experience");
  revalidatePath("/");
  return { success: true };
}