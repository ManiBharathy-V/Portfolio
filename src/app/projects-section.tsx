"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ManPageHeader } from "./man-page-header";

type ProjectItem = {
  id: string;
  title: string;
  summary: string;
  problem: string | null;
  architecture: string | null;
  implementation: string | null;
  tradeoffs: string | null;
  result: string | null;
  techTags: string[];
  links: Record<string, string>;
};

function PatternBackground({ seed }: { seed: number }) {
  const offset = (seed % 4) * 14;
  return (
    <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <rect width="320" height="180" fill="#0b0e14" />
      <g stroke="#232833" strokeWidth="1">
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 40} y1="0" x2={i * 40} y2="180" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 40} x2="320" y2={i * 40} />
        ))}
      </g>
      <g stroke="#3b82f6" strokeWidth="1.5" fill="none" opacity="0.8">
        <rect x={40 + offset} y="40" width="70" height="40" rx="3" />
        <rect x={200 - offset} y="100" width="70" height="40" rx="3" />
        <line x1={75 + offset} y1="80" x2={235 - offset} y2="100" />
      </g>
      <circle cx={75 + offset} cy="60" r="3" fill="#22d3ee" />
      <circle cx={235 - offset} cy="120" r="3" fill="#22d3ee" />
    </svg>
  );
}

function ProjectModal({ item, onClose }: { item: ProjectItem; onClose: () => void }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg/80 px-4 py-10 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: reduceMotion ? 0 : 16, scale: reduceMotion ? 1 : 0.98 }}
        transition={{ duration: reduceMotion ? 0 : 0.2 }}
        role="dialog"
        aria-modal="true"
        aria-label={item.title}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-line bg-surface p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <p className="text-lg text-ink">{item.title}</p>
          <button onClick={onClose} className="btn-edit" aria-label="Close">
            ✕
          </button>
        </div>
        <p className="mt-2 whitespace-pre-wrap text-muted">{item.summary}</p>

        <div className="mt-5 space-y-3 text-sm">
          {item.problem && (
            <p className="whitespace-pre-wrap text-ink">
              <span className="text-accent-cyan"># problem</span> — {item.problem}
            </p>
          )}
          {item.architecture && (
            <p className="whitespace-pre-wrap text-ink">
              <span className="text-accent-cyan"># architecture</span> — {item.architecture}
            </p>
          )}
          {item.implementation && (
            <p className="whitespace-pre-wrap text-ink">
              <span className="text-accent-cyan"># implementation</span> — {item.implementation}
            </p>
          )}
          {item.tradeoffs && (
            <p className="whitespace-pre-wrap text-ink">
              <span className="text-accent-cyan"># tradeoffs</span> — {item.tradeoffs}
            </p>
          )}
          {item.result && (
            <p className="whitespace-pre-wrap text-ink">
              <span className="text-accent-cyan"># result</span> — {item.result}
            </p>
          )}
        </div>

        {item.techTags.length > 0 && (
          <p className="mt-4 flex flex-wrap gap-2 text-xs text-muted">
            {item.techTags.map((tag) => (
              <span key={tag} className="rounded border border-line px-2 py-0.5">
                {tag}
              </span>
            ))}
          </p>
        )}

        <p className="mt-4 space-x-4">
          {item.links.repo && (
            <a href={item.links.repo} target="_blank" rel="noopener noreferrer" className="glow-link rounded border border-line px-2 py-1 text-accent">
              [source]
            </a>
          )}
          {item.links.demo && (
            <a href={item.links.demo} target="_blank" rel="noopener noreferrer" className="glow-link rounded border border-line px-2 py-1 text-accent">
              [demo]
            </a>
          )}
        </p>
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ item }: { item: ProjectItem }) {
  const [open, setOpen] = useState(false);
  const slug = item.title.toLowerCase().replace(/\s+/g, "-");

  return (
    <>
      <div className="group relative overflow-hidden rounded-lg border border-line bg-surface transition-[box-shadow,border-color] duration-300 hover:border-accent-cyan hover:shadow-[0_0_24px_rgba(34,211,238,0.25)]">
        <div className="relative aspect-video overflow-hidden border-b border-line">
          <PatternBackground seed={slug.length} />
          <p className="absolute left-4 top-3 text-sm text-ink">{slug}</p>
          <div className="absolute inset-0 flex items-end bg-gradient-to-t from-bg/95 via-bg/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="w-full px-4 pb-3 text-xs text-accent-cyan">click to view case study →</p>
          </div>
        </div>

        <div className="p-5">
          <p className="text-ink">{item.title}</p>
          <p className="mt-1 whitespace-pre-wrap text-sm text-muted">{item.summary}</p>

          {item.techTags.length > 0 && (
            <p className="mt-3 flex flex-wrap gap-2 text-xs text-muted">
              {item.techTags.map((tag) => (
                <span key={tag} className="rounded border border-line px-2 py-0.5">
                  {tag}
                </span>
              ))}
            </p>
          )}

          <button type="button" onClick={() => setOpen(true)} className="mt-4 text-sm text-accent hover:underline">
            + view details
          </button>
        </div>
      </div>

      <AnimatePresence>{open && <ProjectModal item={item} onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}

export function ProjectsSection({ items }: { items: ProjectItem[] }) {
  if (items.length === 0) return null;

  return (
    <section id="projects" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="projects" title="Projects" />
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {items.map((item) => (
            <ProjectCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}