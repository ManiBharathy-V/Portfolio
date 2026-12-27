"use server";

import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { credentialSchema } from "@/lib/validation/credential";

async function requireOwner() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) throw new Error("Unauthorized");
}

export type CredentialFormState = { errors?: Record<string, string[] | undefined>; success?: boolean };

export async function createCredential(
  _prev: CredentialFormState,
  formData: FormData
): Promise<CredentialFormState> {
  await requireOwner();

  const parsed = credentialSchema.safeParse({
    title: formData.get("title"),
    type: formData.get("type"),
    issuer: formData.get("issuer") || "",
    issueDate: formData.get("issueDate") || "",
    url: formData.get("url") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  const count = await prisma.credential.count();
  await prisma.credential.create({
    data: {
      title: parsed.data.title,
      type: parsed.data.type,
      issuer: parsed.data.issuer || null,
      issueDate: parsed.data.issueDate ? new Date(parsed.data.issueDate) : null,
      url: parsed.data.url || null,
      sortOrder: count,
    },
  });

  revalidatePath("/studio/credentials");
  revalidatePath("/");
  return { success: true };
}

export async function deleteCredential(formData: FormData) {
  await requireOwner();
  const id = formData.get("id") as string;
  await prisma.credential.delete({ where: { id } });
  revalidatePath("/studio/credentials");
  revalidatePath("/");
}

export async function updateCredential(
  _prev: CredentialFormState,
  formData: FormData
): Promise<CredentialFormState> {
  await requireOwner();

  const id = formData.get("id") as string;
  const parsed = credentialSchema.safeParse({
    title: formData.get("title"),
    type: formData.get("type"),
    issuer: formData.get("issuer") || "",
    issueDate: formData.get("issueDate") || "",
    url: formData.get("url") || "",
  });
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };

  await prisma.credential.update({
    where: { id },
    data: {
      title: parsed.data.title,
      type: parsed.data.type,
      issuer: parsed.data.issuer || null,
      issueDate: parsed.data.issueDate ? new Date(parsed.data.issueDate) : null,
      url: parsed.data.url || null,
    },
  });

  revalidatePath("/studio/credentials");
  revalidatePath("/");
  return { success: true };
}