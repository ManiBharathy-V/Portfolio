import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddProjectForm, ProjectListItem } from "./projects-ui";

export const instant = false;

export default async function ProjectsAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.project.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Projects</h1>
      <AddProjectForm />
      <ul className="mt-6 divide-y divide-line">
        {items.map((item, i) => (
          <ProjectListItem key={item.id} item={item} disableUp={i === 0} disableDown={i === items.length - 1} />
        ))}
      </ul>
    </main>
  );
}