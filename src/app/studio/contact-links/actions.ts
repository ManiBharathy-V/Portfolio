"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { contactLinkSchema } from "@/lib/validation/contact-link";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type ContactLinkFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

export async function createContactLink(
  _prev: ContactLinkFormState,
  formData: FormData
): Promise<ContactLinkFormState> {
  await requireOwner();

  const parsed = contactLinkSchema.safeParse({
    label: formData.get("label"),
    url: formData.get("url"),
    icon: formData.get("icon") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.contactLink.count();
  await prisma.contactLink.create({
    data: {
      label: parsed.data.label,
      url: parsed.data.url,
      icon: parsed.data.icon || null,
      sortOrder: count,
    },
  });

  revalidatePath("/studio/contact-links");
  revalidatePath("/");
  return { success: true };
}

export async function deleteContactLink(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.contactLink.delete({ where: { id } });
  revalidatePath("/studio/contact-links");
  revalidatePath("/");
}

export async function updateContactLink(
  _prev: ContactLinkFormState,
  formData: FormData
): Promise<ContactLinkFormState> {
  await requireOwner();

  const id = formData.get("id") as string;
  const parsed = contactLinkSchema.safeParse({
    label: formData.get("label"),
    url: formData.get("url"),
    icon: formData.get("icon") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.contactLink.update({
    where: { id },
    data: {
      label: parsed.data.label,
      url: parsed.data.url,
      icon: parsed.data.icon || null,
    },
  });

  revalidatePath("/studio/contact-links");
  revalidatePath("/");
  return { success: true };
}