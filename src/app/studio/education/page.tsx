import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddEducationForm, EducationListItem } from "./education-ui";

export const instant = false;

export default async function EducationAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.education.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Education</h1>
      <AddEducationForm />
      <ul className="mt-6 divide-y divide-line">
        {items.map((item, i) => (
          <EducationListItem
            key={item.id}
            item={item}
            disableUp={i === 0}
            disableDown={i === items.length - 1}
          />
        ))}
      </ul>
    </main>
  );
}