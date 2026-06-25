"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export type WorkItem = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  category: string;
  year: string;
  role: string;
  stack: string[];
  accent?: string;
  cover?: string;
  metrics?: { label: string; value: string }[];
};

export function WorkScenes({ items }: { items: WorkItem[] }) {
  const projects = items.slice(0, 4);

  return (
    <section className="py-28 md:py-40">
      <div className="container-wide">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          002 — Selected work
        </p>
        <h2 className="max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl md:text-7xl">
          Four problems worth solving twice.
        </h2>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">
          Each one began as a hard question below the surface. Here&apos;s how they shipped.
        </p>
      </div>

      <div className="mt-24 space-y-32 md:mt-36 md:space-y-48">
        {projects.map((project, i) => (
          <Scene key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function Scene({ project, index }: { project: WorkItem; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);

  const accent = project.accent ?? "hsl(var(--primary))";
  const reversed = index % 2 === 1;
  const metric = project.metrics?.[0];

  return (
    <div
      ref={ref}
      className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-20"
    >
      {/* ------------------------------- Narrative ------------------------------ */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={reversed ? "lg:order-2 lg:pl-6" : "lg:pr-6"}
      >
        <div className="flex items-center gap-4 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
          <span className="text-primary">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-border" />
          <span>{project.category}</span>
          <span>·</span>
          <span>{project.year}</span>
        </div>

        <h3 className="mt-6 font-display text-3xl font-semibold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
          {project.title}
        </h3>

        <p className="mt-5 max-w-md text-lg text-foreground/80">{project.tagline}</p>
        <p className="mt-4 max-w-md text-muted-foreground">{project.summary}</p>

        <p className="mt-8 max-w-md font-mono text-xs leading-relaxed text-muted-foreground">
          {project.stack.join("  ·  ")}
        </p>

        <Link
          href={`/work/${project.slug}`}
          className="group mt-10 inline-flex items-center gap-2 text-sm font-medium text-foreground"
        >
          Explore the case study
          <span className="flex size-8 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:bg-foreground group-hover:text-background">
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </span>
        </Link>
      </motion.div>

      {/* -------------------------------- Visual -------------------------------- */}
      <motion.div
        style={{ y }}
        className={reversed ? "lg:order-1" : ""}
      >
        <Link
          href={`/work/${project.slug}`}
          className="group relative block aspect-[4/5] overflow-hidden rounded-[2rem] border border-border bg-card sm:aspect-[5/4] lg:aspect-[4/5]"
        >
          {/* Cover image with smooth scale */}
          {project.cover && (
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          )}

          {/* Accent wash + legibility gradient */}
          <div
            className="absolute inset-0 mix-blend-multiply"
            style={{
              backgroundImage: `radial-gradient(120% 90% at 80% 10%, ${accent}55, transparent 55%)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />

          {/* Giant index watermark */}
          <span className="pointer-events-none absolute -bottom-8 -left-2 font-display text-[11rem] font-bold leading-none text-white/[0.07] sm:text-[15rem]">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Role + arrow, product-launch style */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-8">
            <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-white/85 backdrop-blur">
              {project.role}
            </span>
            <ArrowUpRight className="size-6 text-white/70 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </div>

          {metric && (
            <div className="absolute inset-x-0 bottom-0 p-8">
              <div
                className="font-display text-5xl font-semibold tracking-tight drop-shadow sm:text-6xl"
                style={{ color: accent }}
              >
                {metric.value}
              </div>
              <div className="mt-2 text-sm uppercase tracking-wide text-white/70">
                {metric.label}
              </div>
            </div>
          )}
        </Link>
      </motion.div>
    </div>
  );
}
