import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddCredentialForm, CredentialListItem } from "./credentials-ui";

export const instant = false;

export default async function CredentialsAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.credential.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Certifications & Courses</h1>
      <AddCredentialForm />
      <ul className="mt-6 divide-y divide-line">
        {items.map((item) => (
          <CredentialListItem key={item.id} item={item} />
        ))}
      </ul>
    </main>
  );
}