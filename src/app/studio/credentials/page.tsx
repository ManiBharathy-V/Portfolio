import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddCredentialForm, DeleteButton } from "./credentials-ui";

export const instant = false;

export default async function CredentialsAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.credential.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Certifications & Courses</h1>
      <AddCredentialForm />
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.title}</strong> ({item.type === "CERTIFICATION" ? "Certification" : "Course"})
            {item.issuer && <span> — {item.issuer}</span>}
            <DeleteButton id={item.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}