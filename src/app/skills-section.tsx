"use client";

import { motion } from "framer-motion";
import { ManPageHeader } from "./man-page-header";

type Category = {
  id: string;
  name: string;
  skills: { id: string; name: string }[];
};

export function SkillsSection({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <section id="skills" className="border-t border-line px-6 py-24 md:px-20">
      <div className="mx-auto max-w-5xl">
        <ManPageHeader name="skills" title="Skills" />
        <table className="mt-8 w-full border-collapse text-sm">
          <tbody>
            {categories.map((category, i) => (
              <motion.tr
                key={category.id}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="border-t border-line align-top"
              >
                <td className="w-48 py-4 pr-6 text-accent-cyan">{category.name}</td>
                <td className="py-4">
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.id}
                        className="rounded-md border border-line px-2.5 py-1 text-muted"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}