import { Suspense } from "react";
import { io } from "next/cache";
import { prisma } from "@/lib/prisma";
import { SiteNav } from "./site-nav";
import { TerminalHero } from "./terminal-hero";
import { SkillsSection } from "./skills-section";
import { ExperienceSection } from "./experience-section";
import { ProjectsSection } from "./projects-section";
import { EducationSection, CredentialsSection, ContactSection, Footer } from "./education-credentials-contact";

function formatDate(date: Date) {
  return date.toLocaleDateString(undefined, { year: "numeric", month: "short" });
}

async function PageContent() {
  await io();

  const [profile, categories, experience, projects, education, credentials, contactLinks] =
    await Promise.all([
      prisma.profile.findFirst({ where: { published: true } }),
      prisma.skillCategory.findMany({
        where: { published: true },
        orderBy: { sortOrder: "asc" },
        include: { skills: { where: { published: true }, orderBy: { sortOrder: "asc" } } },
      }),
      prisma.experience.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
      prisma.project.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
      prisma.education.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
      prisma.credential.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
      prisma.contactLink.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" } }),
    ]);

  const earliestStart = experience.reduce<Date | null>((earliest, item) => {
    if (!earliest || item.startDate < earliest) return item.startDate;
    return earliest;
  }, null);
  const yearsExperience = earliestStart
    ? Math.max(1, Math.floor((Date.now() - earliestStart.getTime()) / (1000 * 60 * 60 * 24 * 365)))
    : 0;

  const githubLink = contactLinks.find((c) => c.label.toLowerCase().includes("github"))?.url;
  const linkedinLink = contactLinks.find((c) => c.label.toLowerCase().includes("linkedin"))?.url;

  return (
    <>
      <SiteNav resumeUrl={profile?.resumeUrl} />
      <TerminalHero
        profile={profile}
        overview={{
          yearsExperience,
          projectCount: projects.length,
          productionRoles: experience.length,
        }}
        contactUrls={{ github: githubLink, linkedin: linkedinLink }}
      />
      <SkillsSection categories={categories} />
      <ExperienceSection
        items={experience.map((e) => ({
          id: e.id,
          company: e.company,
          role: e.role,
          startDate: formatDate(e.startDate),
          endDate: e.endDate ? formatDate(e.endDate) : null,
          isCurrent: e.isCurrent,
          description: e.description,
        }))}
      />
      <ProjectsSection
        items={projects.map((p) => ({
          id: p.id,
          title: p.title,
          summary: p.summary,
          problem: p.problem,
          architecture: p.architecture,
          implementation: p.implementation,
          tradeoffs: p.tradeoffs,
          result: p.result,
          techTags: typeof p.techTags === "string" ? JSON.parse(p.techTags) : [],
          links: typeof p.links === "string" ? JSON.parse(p.links) : {},
        }))}
      />
      <EducationSection
        items={education.map((e) => ({
          id: e.id,
          institution: e.institution,
          degree: e.degree,
          grade: e.grade,
          startDate: formatDate(e.startDate),
          endDate: e.endDate ? formatDate(e.endDate) : null,
        }))}
      />
      <CredentialsSection items={credentials} />
      <ContactSection items={contactLinks} />
      <Footer />
    </>
  );
}

export default function HomePage() {
  return (
    <main>
      <Suspense fallback={<p className="px-6 py-24 text-muted md:px-12">Loading…</p>}>
        <PageContent />
      </Suspense>
    </main>
  );
}