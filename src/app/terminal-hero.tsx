"use client";

import { useEffect, useRef, useState } from "react";

type Profile = {
  name: string;
  roleHeadline: string;
  aboutSummary: string;
  resumeUrl: string | null;
  availabilityStatus: string | null;
};

type Overview = {
  yearsExperience: number;
  projectCount: number;
  productionRoles: number;
};

type Line =
  | { type: "input"; text: string }
  | { type: "output"; text: string }
  | { type: "table"; rows: [string, string][] };

const COMMAND_INFO: [string, string][] = [
  ["help", "list available commands"],
  ["about", "show profile summary"],
  ["skills", "jump to skills section"],
  ["experience", "jump to experience section"],
  ["projects", "jump to projects section"],
  ["education", "jump to education section"],
  ["certifications", "jump to certifications section"],
  ["contact", "jump to contact section"],
  ["resume", "open resume in a new tab"],
  ["clear", "clear the terminal"],
];

export function TerminalHero({
  profile,
  overview,
  contactUrls,
}: {
  profile: Profile | null;
  overview: Overview;
  contactUrls: { github?: string; linkedin?: string };
}) {
  const [value, setValue] = useState("");
  const [lines, setLines] = useState<Line[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight });
  }, [lines]);

  function goTo(id: string) {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById(id)?.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }

  function run(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    const next: Line[] = [...lines, { type: "input", text: cmd }];

    switch (cmd) {
      case "help":
        next.push({ type: "table", rows: COMMAND_INFO });
        break;
      case "about":
        next.push({ type: "output", text: profile?.aboutSummary ?? "No profile content yet." });
        break;
      case "skills":
        next.push({ type: "output", text: "Scrolling to ./skills" });
        goTo("skills");
        break;
      case "experience":
        next.push({ type: "output", text: "Scrolling to ./experience" });
        goTo("experience");
        break;
      case "projects":
        next.push({ type: "output", text: "Scrolling to ./projects" });
        goTo("projects");
        break;
      case "education":
        next.push({ type: "output", text: "Scrolling to ./education" });
        goTo("education");
        break;
      case "certifications":
        next.push({ type: "output", text: "Scrolling to ./credentials" });
        goTo("credentials");
        break;
      case "contact":
        next.push({ type: "output", text: "Scrolling to ./contact" });
        goTo("contact");
        break;
      case "resume":
        if (profile?.resumeUrl) {
          window.open(profile.resumeUrl, "_blank", "noopener,noreferrer");
          next.push({ type: "output", text: "Opening resume…" });
        } else {
          next.push({ type: "output", text: "No resume on file." });
        }
        break;
      case "clear":
        setLines([]);
        setValue("");
        return;
      default:
        next.push({ type: "output", text: `command not found: ${cmd}` });
    }
    setLines(next);
    setValue("");
  }

  return (
    <section id="about" className="px-6 py-24 md:px-20 md:py-40">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-lg border border-line bg-surface">
        <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
          <span className="h-3 w-3 rounded-full bg-[#5f5556]" />
          <span className="h-3 w-3 rounded-full bg-[#5c5444]" />
          <span className="h-3 w-3 rounded-full bg-[#425045]" />
          <span className="ml-2 text-xs text-muted">mani@devops: ~</span>
        </div>

        <div ref={scrollRef} className="max-h-[460px] overflow-y-auto px-9 py-9 text-sm leading-relaxed">
          <p className="text-accent">
            mani@devops:~$ <span className="text-ink">whoami</span>
          </p>
          <p className="mt-1 text-2xl font-semibold text-ink md:text-3xl">{profile?.name ?? "—"}</p>
          <p className="text-accent-cyan">{profile?.roleHeadline}</p>
          {profile?.availabilityStatus && <p className="mt-1 text-muted"># {profile.availabilityStatus}</p>}

          {/* 1. years_experience first */}
          <p className="mt-4 text-accent">
            mani@devops:~$ <span className="text-ink">cat total_experience.txt</span>
          </p>
          <pre className="mt-1 whitespace-pre-wrap text-muted">{`years_experience   : ${overview.yearsExperience}+`}</pre>

          {/* 2. About Summary second */}
          <p className="mt-4 text-accent">
            mani@devops:~$ <span className="text-ink">cat about.txt</span>
          </p>
          <p className="mt-1 w-full whitespace-pre-wrap text-muted">{profile?.aboutSummary}</p>

          {/* 3. help prompt third */}
          <p className="mt-4 text-muted">Type &apos;help&apos; to list commands. Try &apos;projects&apos; or &apos;experience&apos;.</p>

          {lines.map((line, i) => {
            if (line.type === "table") {
              return (
                <table key={i} className="mt-2 w-full text-left">
                  <tbody>
                    {line.rows.map(([cmd, desc]) => (
                      <tr key={cmd}>
                        <td className="py-0.5 pr-6 align-top text-ink">{cmd}</td>
                        <td className="py-0.5 align-top text-muted">{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              );
            }
            return (
              <p key={i} className={line.type === "input" ? "mt-3 text-accent" : "mt-1 text-muted"}>
                {line.type === "input" ? (
                  <>
                    mani@devops:~$ <span className="text-ink">{line.text}</span>
                  </>
                ) : (
                  line.text
                )}
              </p>
            );
          })}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(value);
          }}
          className="flex items-center gap-2 border-t border-line px-9 py-5"
        >
          <label htmlFor="terminal-input" className="sr-only">
            Terminal command input
          </label>
          <span className="text-accent">mani@devops:~$</span>
          <input
            id="terminal-input"
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 !border-none !bg-transparent !p-0 text-ink outline-none"
            placeholder="type a command…"
          />
          <span className="cursor-blink text-accent">▍</span>
        </form>
      </div>

      <div className="mx-auto mt-12 flex max-w-5xl flex-wrap gap-6 text-sm">
        {profile?.resumeUrl && (
          <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="glow-link rounded-md border border-line px-4 py-2 text-accent">
        [ view resume ]
      </a>
        )}
        <a href="#contact" className="glow-link rounded-md border border-line px-4 py-2 text-accent">
          [ contact me ]
        </a>
        {contactUrls.github && (
          <a href={contactUrls.github} target="_blank" rel="noopener noreferrer" className="glow-link rounded-md border border-line px-4 py-2 text-muted">
            [ github ]
          </a>
        )}
        {contactUrls.linkedin && (
          <a href={contactUrls.linkedin} target="_blank" rel="noopener noreferrer" className="glow-link rounded-md border border-line px-4 py-2 text-muted">
            [ linkedin ]
          </a>
        )}
      </div>
    </section>
  );
}