"use client";

import { ManPageHeader } from "./man-page-header";
import { Mail, Globe, Link as LinkIcon } from "lucide-react";


type EducationItem = {
  id: string;
  institution: string;
  degree: string;
  grade: string | null;
  startDate: string;
  endDate: string | null;
};
type CredentialItem = { id: string; title: string; type: "CERTIFICATION" | "COURSE"; issuer: string | null; url: string | null };
type ContactLinkItem = { id: string; label: string; url: string; icon: string | null };

export function EducationSection({ items }: { items: EducationItem[] }) {
  if (items.length === 0) return null;
  return (
    <section id="education" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="education" title="Education" />
        <div className="mt-8 space-y-6 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div>
                <p className="text-lg font-medium text-ink">{item.degree}</p>
                <p className="text-muted">{item.institution}</p>
                {item.grade && <p className="text-muted">{item.grade}</p>}
              </div>
              <p className="shrink-0 text-accent-cyan">
                {item.startDate}
                {item.endDate ? ` – ${item.endDate}` : ""}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CredentialsSection({ items }: { items: CredentialItem[] }) {
  if (items.length === 0) return null;
  const certifications = items.filter((i) => i.type === "CERTIFICATION");
  const courses = items.filter((i) => i.type === "COURSE");

  return (
    <section id="credentials" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="credentials" title="Certifications & Courses" />
        <div className="mt-6 grid grid-cols-1 gap-8 text-sm sm:grid-cols-2">
          {certifications.length > 0 && (
            <div>
              <p className="text-accent-cyan">certifications</p>
              <ul className="mt-2 space-y-1 text-muted">
                {certifications.map((c) => (
                  <li key={c.id}>
                    -{" "}
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-accent">
                        {c.title}
                      </a>
                    ) : (
                      <span className="text-ink">{c.title}</span>
                    )}
                    {c.issuer && ` (${c.issuer})`}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {courses.length > 0 && (
            <div>
              <p className="text-accent-cyan">courses</p>
              <ul className="mt-2 space-y-1 text-muted">
                {courses.map((c) => (
                  <li key={c.id}>
                    - <span className="text-ink">{c.title}</span>
                    {c.issuer && ` (${c.issuer})`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function GithubIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.73.5.98 5.24.98 11.52c0 5.02 3.26 9.28 7.78 10.78.57.1.78-.25.78-.55v-2.15c-3.17.69-3.84-1.36-3.84-1.36-.52-1.33-1.27-1.68-1.27-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.02 1.75 2.68 1.25 3.33.96.1-.74.4-1.25.72-1.54-2.53-.29-5.19-1.26-5.19-5.6 0-1.24.44-2.25 1.17-3.04-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.14 1.16a10.9 10.9 0 0 1 5.72 0c2.18-1.47 3.14-1.16 3.14-1.16.62 1.58.23 2.75.11 3.04.73.79 1.17 1.8 1.17 3.04 0 4.35-2.67 5.3-5.21 5.58.41.35.77 1.04.77 2.1v3.11c0 .3.2.65.79.54A11.03 11.03 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.26 2.37 4.26 5.44v6.3zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2.5h3.1l-6.78 7.75L23.2 21.5h-6.26l-4.9-6.41-5.61 6.41H3.3l7.25-8.29L2.8 2.5h6.42l4.43 5.86 5.25-5.86zm-1.09 17.1h1.72L7.3 4.3H5.46l12.35 15.3z" />
    </svg>
  );
}

function iconFor(label: string, icon: string | null) {
  const key = (icon || label).toLowerCase();
  if (key.includes("github")) return <GithubIcon />;
  if (key.includes("linkedin")) return <LinkedinIcon />;
  if (key.includes("mail") || key.includes("email")) return <Mail size={18} />;
  if (key.includes("twitter") || key.includes("x.com")) return <TwitterIcon />;
  if (key.includes("website") || key.includes("site")) return <Globe size={18} />;
  return <LinkIcon size={18} />;
}

export function ContactSection({ items }: { items: ContactLinkItem[] }) {
  if (items.length === 0) return null;
  return (
    <section id="contact" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="contact" title="Contact" />
        <p className="mt-6 text-sm text-muted">The inbox is open — for roles, contract work, or infra questions.</p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm">
           {items.map((item) => {
             const isEmail =
               (item.icon || "").toLowerCase().includes("mail") ||
               item.label.toLowerCase().includes("mail") ||
               item.url.startsWith("mailto:");
             return (
               <li key={item.id}>
                 <a
                   href={isEmail && !item.url.startsWith("mailto:") ? `mailto:${item.url}` : item.url}
                   {...(!isEmail && { target: "_blank", rel: "noopener noreferrer" })}
                   className="glow-link inline-flex items-center gap-2 rounded-md border border-line px-3 py-1.5 text-accent"
                 >
                   {iconFor(item.label, item.icon)}
                   {item.label.toLowerCase()}
                 </a>
               </li>
             );
           })}
         </ul>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line px-6 py-12 text-sm text-muted md:px-20">
      <p className="mx-auto max-w-5xl">
        mani@devops:~$ <span className="text-ink">exit</span>
      </p>
      <p className="mx-auto max-w-5xl">logout</p>
      <p className="mx-auto max-w-5xl">© {new Date().getFullYear()} Mani Bharathy V.</p>
    </footer>
  );
}