import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddCategoryForm, AddSkillForm, CategoryHeading, SkillChip, DeleteButton, MoveButtons } from "./skills-ui";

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
        <section key={category.id} className="mt-6 border-t border-line pt-4">
          <h2>
            <CategoryHeading id={category.id} name={category.name} />
          </h2>
          <div className="actions-row">
            <MoveButtons
              id={category.id}
              actionName="category"
              disableUp={i === 0}
              disableDown={i === categories.length - 1}
            />
            <DeleteButton id={category.id} actionName="category" />
          </div>
          <ul className="mt-2 flex flex-wrap gap-2">
            {category.skills.map((skill, j) => (
              <li key={skill.id}>
                <SkillChip id={skill.id} name={skill.name} categoryId={category.id} />
                <span className="actions-row" style={{ display: "inline-flex" }}>
                  <MoveButtons
                    id={skill.id}
                    actionName="skill"
                    disableUp={j === 0}
                    disableDown={j === category.skills.length - 1}
                  />
                  <DeleteButton id={skill.id} actionName="skill" />
                </span>
              </li>
            ))}
          </ul>
          <AddSkillForm categoryId={category.id} />
        </section>
      ))}
    </main>
  );
}