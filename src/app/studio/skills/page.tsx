import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddCategoryForm, AddSkillForm, DeleteButton, MoveButtons } from "./skills-ui";

export const instant = false;

export default async function SkillsAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const categories = await prisma.skillCategory.findMany({
    orderBy: { sortOrder: "asc" },
    include: { skills: { orderBy: { sortOrder: "asc" } } },
  });

  return (
    <main>
      <h1>Skills</h1>
      <AddCategoryForm />
      {categories.map((category, i) => (
        <section key={category.id}>
          <h2>
            {category.name}
            <MoveButtons
              id={category.id}
              actionName="category"
              disableUp={i === 0}
              disableDown={i === categories.length - 1}
            />
            <DeleteButton id={category.id} actionName="category" />
          </h2>
          <ul>
            {category.skills.map((skill, j) => (
              <li key={skill.id}>
                {skill.name}
                <MoveButtons
                  id={skill.id}
                  actionName="skill"
                  disableUp={j === 0}
                  disableDown={j === category.skills.length - 1}
                />
                <DeleteButton id={skill.id} actionName="skill" />
              </li>
            ))}
          </ul>
          <AddSkillForm categoryId={category.id} />
        </section>
      ))}
    </main>
  );
}