import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AddContactLinkForm, DeleteButton } from "./contact-links-ui";

export const instant = false;

export default async function ContactLinksAdminPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/studio");

  const items = await prisma.contactLink.findMany({ orderBy: { sortOrder: "asc" } });

  return (
    <main>
      <h1>Contact Links</h1>
      <AddContactLinkForm />
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.label}: {item.url}
            <DeleteButton id={item.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}