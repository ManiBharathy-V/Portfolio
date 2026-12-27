"use client";

const links = [
  { href: "#about", label: "./about" },
  { href: "#skills", label: "./skills" },
  { href: "#experience", label: "./experience" },
  { href: "#projects", label: "./projects" },
  { href: "#contact", label: "./contact" },
];

export function SiteNav({ resumeUrl }: { resumeUrl?: string | null }) {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-sm md:px-20">
        <span className="text-accent">
          mani@devops<span className="text-muted">:~$</span>
        </span>
        <nav className="flex flex-wrap gap-4 text-muted">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        {resumeUrl && (
          <a href={resumeUrl} target="_blank" rel="noopener noreferrer" className="glow-link text-accent">
            cat resume.pdf
          </a>
        )}
      </div>
    </header>
  );
}