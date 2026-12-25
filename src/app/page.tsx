import { Suspense } from "react";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";

function HeroDiagram() {
  return (
    <svg viewBox="0 0 280 220" className="h-auto w-full max-w-xs" aria-hidden="true">
      <g stroke="#2B6CB0" strokeWidth="1.5" fill="none" opacity="0.9">
        <line x1="60" y1="40" x2="140" y2="100" />
        <line x1="220" y1="40" x2="140" y2="100" />
        <line x1="140" y1="100" x2="60" y2="170" />
        <line x1="140" y1="100" x2="220" y2="170" />
        <line x1="60" y1="170" x2="220" y2="170" />
      </g>
      <g>
        <circle cx="140" cy="100" r="10" fill="#1B2430" />
        <circle cx="60" cy="40" r="7" fill="#F7F7F5" stroke="#1B2430" strokeWidth="1.5" />
        <circle cx="220" cy="40" r="7" fill="#F7F7F5" stroke="#1B2430" strokeWidth="1.5" />
        <circle cx="60" cy="170" r="7" fill="#C98A2B" />
        <circle cx="220" cy="170" r="7" fill="#F7F7F5" stroke="#1B2430" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

async function ProfileContent() {
  await io();
  const profile = await prisma.profile.findFirst({ where: { published: true } });

  if (!profile) {
    return (
      <section className="px-6 py-24 md:px-12">
        <p className="text-slate">Site content coming soon.</p>
      </section>
    );
  }

  return (
    <section className="grid grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:px-12 md:py-28">
      <div className="max-w-xl">
        <h1 className="font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-3 text-lg text-signal-blue">{profile.roleHeadline}</p>
        <p className="mt-6 max-w-[62ch] text-slate">{profile.valueProposition}</p>
        <p className="mt-4 max-w-[62ch] text-slate">{profile.aboutSummary}</p>
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block border border-ink px-5 py-2.5 font-medium text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Download Resume
          </a>
        )}
      </div>
      <div className="flex justify-center md:justify-end">
        <HeroDiagram />
      </div>
    </section>
  );
}

async function SkillsContent() {
  await io();
  const categories = await prisma.skillCategory.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
    include: { skills: { where: { published: true }, orderBy: { sortOrder: "asc" } } },
  });

  if (categories.length === 0) return null;

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Skills</h2>
      <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => (
          <div key={category.id}>
            <h3 className="text-sm font-medium text-slate">{category.name}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.id}
                  className="border border-line px-2.5 py-1 text-sm text-ink"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

async function ExperienceContent() {
  await io();
  const items = await prisma.experience.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  if (items.length === 0) return null;

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Experience</h2>
      <div className="mt-8 space-y-10">
        {items.map((item) => (
          <article key={item.id} className="grid grid-cols-1 gap-2 md:grid-cols-[160px_1fr]">
            <p className="font-mono text-sm text-slate">
              {item.startDate.toLocaleDateString(undefined, { year: "numeric", month: "short" })}
              {" – "}
              {item.isCurrent
                ? "Present"
                : item.endDate?.toLocaleDateString(undefined, { year: "numeric", month: "short" })}
            </p>
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                {item.role} <span className="font-sans font-normal text-slate">— {item.company}</span>
              </h3>
              <p className="mt-2 max-w-[65ch] text-slate">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

async function ProjectsContent() {
  await io();
  const items = await prisma.project.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  if (items.length === 0) return null;

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Projects</h2>
      <div className="mt-8 space-y-12">
        {items.map((item) => {
          const techTags: string[] =
            typeof item.techTags === "string" ? JSON.parse(item.techTags) : [];
          const links: Record<string, string> =
            typeof item.links === "string" ? JSON.parse(item.links) : {};
          return (
            <article key={item.id} className="max-w-3xl">
  <h3 className="font-display text-xl font-semibold text-ink">{item.title}</h3>
  <p className="mt-2 text-slate">{item.summary}</p>

  {item.problem && (
    <div className="mt-5">
      <h4 className="text-sm font-medium text-slate">Problem</h4>
      <p className="mt-1 text-ink">{item.problem}</p>
    </div>
  )}
  {item.architecture && (
    <div className="mt-5">
      <h4 className="text-sm font-medium text-slate">Architecture</h4>
      <p className="mt-1 text-ink">{item.architecture}</p>
    </div>
  )}
  {item.implementation && (
    <div className="mt-5">
      <h4 className="text-sm font-medium text-slate">Implementation</h4>
      <p className="mt-1 text-ink">{item.implementation}</p>
    </div>
  )}
  {item.tradeoffs && (
    <div className="mt-5">
      <h4 className="text-sm font-medium text-slate">Trade-offs</h4>
      <p className="mt-1 text-ink">{item.tradeoffs}</p>
    </div>
  )}
  {item.result && (
    <div className="mt-5">
      <h4 className="text-sm font-medium text-slate">Result</h4>
      <p className="mt-1 text-ink">{item.result}</p>
    </div>
  )}

  {techTags.length > 0 && (
    <ul className="mt-5 flex flex-wrap gap-2">
      {techTags.map((tag) => (
        <li key={tag} className="border border-line px-2.5 py-1 text-sm text-ink">
          {tag}
        </li>
      ))}
    </ul>
  )}
  <div className="mt-4 flex gap-5">
    {links.repo && (
      <a href={links.repo} target="_blank" rel="noopener noreferrer" className="text-signal-blue underline underline-offset-4">
        Repository
      </a>
    )}
    {links.demo && (
      <a href={links.demo} target="_blank" rel="noopener noreferrer" className="text-signal-blue underline underline-offset-4">
        Live Demo
      </a>
    )}
  </div>
</article>
          );
        })}
      </div>
    </section>
  );
}

async function EducationContent() {
  await io();
  const items = await prisma.education.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  if (items.length === 0) return null;

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Education</h2>
      <div className="mt-8 space-y-6">
        {items.map((item) => (
          <article key={item.id}>
            <h3 className="text-lg font-medium text-ink">{item.degree}</h3>
            <p className="text-slate">{item.institution}</p>
            {item.grade && <p className="font-mono text-sm text-slate">{item.grade}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

async function CredentialsContent() {
  await io();
  const items = await prisma.credential.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  if (items.length === 0) return null;

  const certifications = items.filter((i) => i.type === "CERTIFICATION");
  const courses = items.filter((i) => i.type === "COURSE");

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Learning &amp; Credentials</h2>
      <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2">
        {certifications.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-slate">Certifications</h3>
            <ul className="mt-3 space-y-2">
              {certifications.map((c) => (
                <li key={c.id} className="text-ink">
                  {c.url ? (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      {c.title}
                    </a>
                  ) : (
                    c.title
                  )}
                  {c.issuer && <span className="text-slate"> — {c.issuer}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
        {courses.length > 0 && (
          <div>
            <h3 className="text-sm font-medium text-slate">Courses</h3>
            <ul className="mt-3 space-y-2">
              {courses.map((c) => (
                <li key={c.id} className="text-ink">
                  {c.title}
                  {c.issuer && <span className="text-slate"> — {c.issuer}</span>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

async function ContactContent() {
  await io();
  const items = await prisma.contactLink.findMany({
    where: { published: true },
    orderBy: { sortOrder: "asc" },
  });

  if (items.length === 0) return null;

  return (
    <section className="border-t border-line px-6 py-16 md:px-12">
      <h2 className="font-display text-2xl font-semibold text-ink">Contact</h2>
      <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline decoration-line underline-offset-4 hover:decoration-signal-blue"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p className="px-6 py-24 text-slate md:px-12">Loading…</p>}>
        <ProfileContent />
      </Suspense>
      <Suspense fallback={null}>
        <SkillsContent />
      </Suspense>
      <Suspense fallback={null}>
        <ExperienceContent />
      </Suspense>
      <Suspense fallback={null}>
        <ProjectsContent />
      </Suspense>
      <Suspense fallback={null}>
        <EducationContent />
      </Suspense>
      <Suspense fallback={null}>
        <CredentialsContent />
      </Suspense>
      <Suspense fallback={null}>
        <ContactContent />
      </Suspense>
    </main>
  );
}