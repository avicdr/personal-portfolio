"use client";

import { motion } from "framer-motion";

import { skills } from "@/lib/data/skills";

/**
 * Skills as an editorial index, not badges — each domain is a line in the
 * story, with the tools rendered as large display type.
 */
export function SkillsGrid() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {skills.map((group, i) => (
        <motion.div
          key={group.label}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="grid gap-4 py-8 md:grid-cols-[200px_1fr] md:gap-12 md:py-10"
        >
          <div className="flex items-baseline gap-3">
            <span className="font-mono text-xs text-primary">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {group.label}
            </span>
          </div>

          <p className="font-display text-2xl font-medium leading-snug tracking-tight text-foreground/90 sm:text-3xl">
            {group.items.map((item, j) => (
              <span key={item}>
                <span className="transition-colors hover:text-primary">{item}</span>
                {j < group.items.length - 1 && (
                  <span className="px-2 text-muted-foreground/30">/</span>
                )}
              </span>
            ))}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
