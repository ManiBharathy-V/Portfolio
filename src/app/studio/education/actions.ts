"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { educationSchema } from "@/lib/validation/education";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type EducationFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

export async function createEducation(
  _prev: EducationFormState,
  formData: FormData
): Promise<EducationFormState> {
  await requireOwner();

  const parsed = educationSchema.safeParse({
    institution: formData.get("institution"),
    degree: formData.get("degree"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || "",
    grade: formData.get("grade") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.education.count();
  await prisma.education.create({
    data: {
      institution: parsed.data.institution,
      degree: parsed.data.degree,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
      grade: parsed.data.grade || null,
      sortOrder: count,
    },
  });

  revalidatePath("/studio/education");
  revalidatePath("/");
  return { success: true };
}

export async function deleteEducation(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.education.delete({ where: { id } });
  revalidatePath("/studio/education");
  revalidatePath("/");
}

export async function moveEducation(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as "up" | "down";

  const items = await prisma.education.findMany({ orderBy: { sortOrder: "asc" } });
  const index = items.findIndex((e) => e.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || swapIndex < 0 || swapIndex >= items.length) return;

  const current = items[index];
  const swap = items[swapIndex];

  await prisma.$transaction([
    prisma.education.update({ where: { id: current.id }, data: { sortOrder: swap.sortOrder } }),
    prisma.education.update({ where: { id: swap.id }, data: { sortOrder: current.sortOrder } }),
  ]);

  revalidatePath("/studio/education");
  revalidatePath("/");
}

export async function updateEducation(
  _prev: EducationFormState,
  formData: FormData
): Promise<EducationFormState> {
  await requireOwner();

  const id = formData.get("id") as string;
  const parsed = educationSchema.safeParse({
    institution: formData.get("institution"),
    degree: formData.get("degree"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") || "",
    grade: formData.get("grade") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.education.update({
    where: { id },
    data: {
      institution: parsed.data.institution,
      degree: parsed.data.degree,
      startDate: new Date(parsed.data.startDate),
      endDate: parsed.data.endDate ? new Date(parsed.data.endDate) : null,
      grade: parsed.data.grade || null,
    },
  });

  revalidatePath("/studio/education");
  revalidatePath("/");
  return { success: true };
}