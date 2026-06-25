"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, GraduationCap, Code2 } from "lucide-react";

import { experience, type Experience } from "@/lib/data/experience";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";

const typeIcon = {
  "full-time": Briefcase,
  contract: Code2,
  education: GraduationCap,
} as const;

function range(e: Experience) {
  const start = formatDate(`${e.start}-01`, { month: "short", year: "numeric" });
  const end =
    new Date(`${e.end}-01`) > new Date()
      ? "Present"
      : formatDate(`${e.end}-01`, { month: "short", year: "numeric" });
  return `${start} — ${end}`;
}

export function Timeline() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.5", "end 0.6"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative mt-16">
      {/* Track */}
      <div className="absolute left-[19px] top-2 h-full w-px bg-border md:left-1/2 md:-translate-x-1/2" />
      {/* Animated fill */}
      <motion.div
        style={{ height: lineHeight }}
        className="absolute left-[19px] top-2 w-px origin-top bg-gradient-to-b from-primary via-fuchsia-500 to-cyan-400 md:left-1/2 md:-translate-x-1/2"
      />

      <ol className="space-y-12">
        {experience.map((entry, i) => {
          const Icon = typeIcon[entry.type];
          const sideLeft = i % 2 === 0;
          return (
            <li key={entry.id} className="relative">
              <div
                className={`flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-12 ${
                  sideLeft ? "" : "md:[direction:rtl]"
                }`}
              >
                {/* Node */}
                <span className="absolute left-0 top-1.5 z-10 grid size-10 place-items-center rounded-full border border-border bg-background text-primary md:left-1/2 md:-translate-x-1/2">
                  <Icon className="size-4" />
                </span>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`ml-16 [direction:ltr] md:ml-0 ${
                    sideLeft ? "md:text-right" : ""
                  }`}
                >
                  <div className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20">
                    <p className="font-mono text-xs uppercase tracking-wider text-primary">
                      {range(entry)}
                    </p>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                      {entry.role}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {entry.company}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground/80">
                      {entry.location}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                      {entry.summary}
                    </p>
                    <div
                      className={`mt-4 flex flex-wrap gap-2 ${
                        sideLeft ? "md:justify-end" : ""
                      }`}
                    >
                      {entry.stack.map((s) => (
                        <Badge key={s} variant="muted">
                          {s}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Spacer for the opposite column */}
                <div className="hidden md:block" />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
