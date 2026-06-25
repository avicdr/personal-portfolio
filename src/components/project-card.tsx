"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import type { ProjectFrontmatter } from "@/lib/content";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  index,
  className,
}: {
  project: ProjectFrontmatter;
  index: number;
  className?: string;
}) {
  const accent = project.accent ?? "hsl(var(--primary))";
  const wide = className?.includes("col-span-2");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className={cn("group relative", className)}
    >
      <Link
        href={`/work/${project.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card transition-all duration-500 hover:border-foreground/20 hover:shadow-2xl"
      >
        {/* Cover */}
        <div
          className={cn(
            "relative overflow-hidden",
            wide ? "aspect-[16/9]" : "aspect-[16/10]",
          )}
        >
          {project.cover && (
            <Image
              src={project.cover}
              alt={project.title}
              fill
              sizes={wide ? "100vw" : "(max-width: 768px) 100vw, 50vw"}
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
            />
          )}
          <div
            className="absolute inset-0 mix-blend-multiply"
            style={{
              backgroundImage: `radial-gradient(110% 90% at 85% 10%, ${accent}4d, transparent 55%)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/20" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-between p-6">
            <Badge variant="outline" className="border-white/20 bg-black/30 text-white/85 backdrop-blur">
              {project.category}
            </Badge>
            <span className="font-mono text-xs text-white/70">{project.year}</span>
          </div>

          <span className="absolute bottom-5 right-6 flex size-11 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition-all duration-300 group-hover:bg-white group-hover:text-black">
            <ArrowUpRight className="size-5 transition-transform group-hover:rotate-45" />
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-8">
          <h3 className={cn("font-display font-semibold tracking-tight", wide ? "text-3xl sm:text-4xl" : "text-2xl sm:text-3xl")}>
            {project.title}
          </h3>
          <p className="mt-3 max-w-xl text-muted-foreground">{project.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.slice(0, wide ? 7 : 5).map((tech) => (
              <Badge key={tech} variant="muted">
                {tech}
              </Badge>
            ))}
          </div>

          <div className="mt-auto flex items-center gap-6 border-t border-border pt-6 font-mono text-xs text-muted-foreground">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <span>{project.role}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
