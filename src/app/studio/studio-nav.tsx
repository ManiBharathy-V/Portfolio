"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signOut } from "@/lib/auth-client";

const sections = [
  { href: "/studio/profile", label: "./profile" },
  { href: "/studio/skills", label: "./skills" },
  { href: "/studio/experience", label: "./experience" },
  { href: "/studio/projects", label: "./projects" },
  { href: "/studio/education", label: "./education" },
  { href: "/studio/credentials", label: "./credentials" },
  { href: "/studio/contact-links", label: "./contact" },
];

export function StudioNav({ email }: { email: string }) {
  const router = useRouter();

  async function handleSignOut() {
    await signOut();
    router.push("/studio");
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12">
        <nav className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <Link href="/studio/dashboard" className="text-accent">
            mani@devops:~$ studio
          </Link>
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="glow-link text-muted">
              {s.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm text-muted">
          <span>{email}</span>
          <button
            onClick={handleSignOut}
            className="glow-link rounded-md border border-line px-3 py-1 text-accent"
          >
            sign out
          </button>
        </div>
      </div>
    </header>
  );
}