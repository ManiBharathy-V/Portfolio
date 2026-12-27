"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { projectSchema } from "@/lib/validation/project";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type ProjectFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

function buildData(formData: FormData) {
  return {
    slug: formData.get("slug"),
    title: formData.get("title"),
    summary: formData.get("summary"),
    problem: formData.get("problem") || "",
    architecture: formData.get("architecture") || "",
    implementation: formData.get("implementation") || "",
    tradeoffs: formData.get("tradeoffs") || "",
    result: formData.get("result") || "",
    techTags: formData.get("techTags") || "",
    repoUrl: formData.get("repoUrl") || "",
    demoUrl: formData.get("demoUrl") || "",
    imageUrl: formData.get("imageUrl") || "",
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

function toPrismaFields(parsed: ReturnType<typeof projectSchema.parse>) {
  const techTags = parsed.techTags
    ? parsed.techTags.split(",").map((t) => t.trim()).filter(Boolean)
    : [];
  const links: Record<string, string> = {};
  if (parsed.repoUrl) links.repo = parsed.repoUrl;
  if (parsed.demoUrl) links.demo = parsed.demoUrl;

  return {
    slug: parsed.slug,
    title: parsed.title,
    summary: parsed.summary,
    problem: parsed.problem || null,
    architecture: parsed.architecture || null,
    implementation: parsed.implementation || null,
    tradeoffs: parsed.tradeoffs || null,
    result: parsed.result || null,
    techTags: JSON.stringify(techTags),
    links: JSON.stringify(links),
    imageUrl: parsed.imageUrl || null,
    featured: parsed.featured,
    published: parsed.published,
  };
}

export async function createProject(
  _prev: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  await requireOwner();

  const parsed = projectSchema.safeParse(buildData(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const existingSlug = await prisma.project.findUnique({ where: { slug: parsed.data.slug } });
  if (existingSlug) {
    return { errors: { slug: ["This slug is already in use"] } };
  }

  const count = await prisma.project.count();
  await prisma.project.create({
    data: { ...toPrismaFields(parsed.data), sortOrder: count },
  });

  revalidatePath("/studio/projects");
  revalidatePath("/");
  return { success: true };
}

export async function deleteProject(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.project.delete({ where: { id } });
  revalidatePath("/studio/projects");
  revalidatePath("/");
}

export async function moveProject(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  const direction = formData.get("direction") as "up" | "down";

  const items = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });
  const index = items.findIndex((p) => p.id === id);
  const swapIndex = direction === "up" ? index - 1 : index + 1;
  if (index === -1 || swapIndex < 0 || swapIndex >= items.length) return;

  const current = items[index];
  const swap = items[swapIndex];

  await prisma.$transaction([
    prisma.project.update({ where: { id: current.id }, data: { sortOrder: swap.sortOrder } }),
    prisma.project.update({ where: { id: swap.id }, data: { sortOrder: current.sortOrder } }),
  ]);

  revalidatePath("/studio/projects");
  revalidatePath("/");
}

export async function updateProject(
  _prev: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  await requireOwner();
  const id = formData.get("id") as string;

  const parsed = projectSchema.safeParse(buildData(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const existingSlug = await prisma.project.findFirst({
    where: { slug: parsed.data.slug, NOT: { id } },
  });
  if (existingSlug) {
    return { errors: { slug: ["This slug is already in use"] } };
  }

  await prisma.project.update({
    where: { id },
    data: toPrismaFields(parsed.data),
  });

  revalidatePath("/studio/projects");
  revalidatePath("/");
  return { success: true };
}