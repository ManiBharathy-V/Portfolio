"use client";

import { motion } from "framer-motion";
import { ManPageHeader } from "./man-page-header";

type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  description: string;
};

export function ExperienceSection({ items }: { items: ExperienceItem[] }) {
  if (items.length === 0) return null;

  return (
    <section id="experience" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="experience" title="Experience" />
        <div className="mt-8 space-y-14 text-sm">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-ink">
                  {item.role} <span className="text-muted">— {item.company}</span>
                </p>
                <p className="shrink-0 text-accent-cyan">
                  {item.startDate} – {item.isCurrent ? "Present" : item.endDate}
                </p>
              </div>
              <p className="mt-2 w-full whitespace-pre-wrap text-ink">{item.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}