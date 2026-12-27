import { headers } from "next/headers";
import { redirect } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/auth";

export const instant = false;

export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    redirect("/studio");
  }

  const sections = [
    { href: "/studio/profile", label: "./profile", desc: "hero, about, availability, resume" },
    { href: "/studio/skills", label: "./skills", desc: "categories and skill chips" },
    { href: "/studio/experience", label: "./experience", desc: "roles, companies, timeline" },
    { href: "/studio/projects", label: "./projects", desc: "case studies, tech tags, links" },
    { href: "/studio/education", label: "./education", desc: "degrees, institutions" },
    { href: "/studio/credentials", label: "./credentials", desc: "certifications & courses" },
    { href: "/studio/contact-links", label: "./contact-links", desc: "github, linkedin, email" },
  ];

  return (
    <main>
      <p className="text-accent">
        mani@devops:~$ <span className="text-ink">whoami</span>
      </p>
      <h1 className="mt-2">{session.user.email}</h1>

      <p className="mt-8 text-accent">
        mani@devops:~$ <span className="text-ink">ls ./studio</span>
      </p>
      <div className="mt-4 divide-y divide-line border-y border-line">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="glow-link flex items-center justify-between px-3 py-3 text-sm"
          >
            <span className="text-accent">{s.label}</span>
            <span className="text-muted">{s.desc}</span>
          </Link>
        ))}
      </div>
    </main>
  );
}