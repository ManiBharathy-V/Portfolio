import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddEducationForm, DeleteButton, MoveButtons } from "./education-ui";

export const instant = false;

export default async function EducationAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.education.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Education</h1>
      <AddEducationForm />
      <ul>
        {items.map((item, i) => (
          <li key={item.id}>
            <strong>{item.degree}</strong> — {item.institution}
            {item.grade && <span> ({item.grade})</span>}
            <MoveButtons id={item.id} disableUp={i === 0} disableDown={i === items.length - 1} />
            <DeleteButton id={item.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}