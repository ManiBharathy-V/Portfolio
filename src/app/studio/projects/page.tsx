import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddProjectForm, DeleteButton, MoveButtons } from "./projects-ui";

export const instant = false;

export default async function ProjectsAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Projects</h1>
      <AddProjectForm />
      <ul>
        {items.map((item, i) => (
          <li key={item.id}>
            <strong>{item.title}</strong> (/{item.slug}) — {item.published ? "Published" : "Draft"}
            <p>{item.summary}</p>
            <MoveButtons id={item.id} disableUp={i === 0} disableDown={i === items.length - 1} />
            <DeleteButton id={item.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}