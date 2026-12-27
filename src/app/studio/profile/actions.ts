"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { profileSchema } from "@/lib/validation/profile";

export type ProfileFormState = {
  errors?: Record<string, string[] | undefined>;
  success?: boolean;
};

export async function updateProfile(
  
  _prevState: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) {
    throw new Error("Unauthorized");
  }

  const raw = {
    name: formData.get("name"),
    roleHeadline: formData.get("roleHeadline"),
    valueProposition: formData.get("valueProposition"),
    aboutSummary: formData.get("aboutSummary"),
    heroImageUrl: formData.get("heroImageUrl") || "",
    resumeUrl: formData.get("resumeUrl") || "",
    published: formData.get("published") === "on",
    availabilityStatus: formData.get("availabilityStatus") || "",
  };

  const parsed = profileSchema.safeParse(raw);
  if (!parsed.success) {
    return { errors: parsed.error.flatten().fieldErrors };
  }

  const existing = await prisma.profile.findFirst();

  if (existing) {
    await prisma.profile.update({ where: { id: existing.id }, data: parsed.data });
  } else {
    await prisma.profile.create({ data: parsed.data });
  }

  revalidatePath("/");
  revalidatePath("/studio/profile");

  return { success: true };
}