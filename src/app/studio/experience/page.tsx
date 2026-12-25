import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddExperienceForm, DeleteButton, MoveButtons } from "./experience-ui";

export const instant = false;

export default async function ExperienceAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.experience.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Experience</h1>
      <AddExperienceForm />
      <ul>
        {items.map((item, i) => (
          <li key={item.id}>
            <strong>{item.role}</strong> at {item.company} ({item.startDate.toDateString()} –{" "}
            {item.isCurrent ? "Present" : item.endDate?.toDateString()})
            <p>{item.description}</p>
            <MoveButtons id={item.id} disableUp={i === 0} disableDown={i === items.length - 1} />
            <DeleteButton id={item.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}