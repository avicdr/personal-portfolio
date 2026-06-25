import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";

import { getAllProjects, getProject } from "@/lib/content";
import { Mdx } from "@/components/mdx";
import { ProjectCover } from "@/components/project-cover";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, projectSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.frontmatter.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const { title, summary } = project.frontmatter;
  return {
    title,
    description: summary,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title,
      description: summary,
      url: `${siteConfig.url}/work/${slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const all = getAllProjects();
  const index = all.findIndex((p) => p.frontmatter.slug === slug);
  const next = all[(index + 1) % all.length];
  const { frontmatter, content } = project;
  const accent = frontmatter.accent ?? "hsl(var(--primary))";

  return (
    <article>
      <JsonLd
        data={[
          projectSchema(frontmatter),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Work", href: "/work" },
            { name: frontmatter.title, href: `/work/${slug}` },
          ]),
        ]}
      />

      {/* Hero */}
      <header className="relative overflow-hidden pb-12 pt-36 md:pt-44">
        <div
          className="pointer-events-none absolute left-1/2 top-0 size-[50rem] -translate-x-1/2 -translate-y-1/3 rounded-full opacity-20 blur-3xl"
          style={{ background: accent }}
        />
        <div className="container-wide relative">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
            All work
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Badge>{frontmatter.category}</Badge>
            <span className="font-mono text-xs text-muted-foreground">
              {frontmatter.year} · {frontmatter.role}
            </span>
          </div>

          <h1 className="mt-6 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            {frontmatter.title}
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-muted-foreground">
            {frontmatter.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {frontmatter.repo && (
              <Button asChild variant="outline" size="sm">
                <a href={frontmatter.repo} target="_blank" rel="noreferrer">
                  <Github className="size-4" /> Source
                </a>
              </Button>
            )}
            {frontmatter.demo && (
              <Button asChild size="sm">
                <a href={frontmatter.demo} target="_blank" rel="noreferrer">
                  Live demo <ArrowUpRight className="size-4" />
                </a>
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Cover */}
      {frontmatter.cover && (
        <ProjectCover
          src={frontmatter.cover}
          alt={frontmatter.title}
          accent={accent}
        />
      )}

      {/* Metrics + stack rail */}
      <div className="container-wide grid gap-8 border-y border-border py-10 md:grid-cols-[1fr_auto] md:items-center">
        {frontmatter.metrics && frontmatter.metrics.length > 0 && (
          <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3">
            {frontmatter.metrics.map((m) => (
              <div key={m.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {m.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-semibold">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}
        <div className="flex flex-wrap gap-2 md:justify-end">
          {frontmatter.stack.map((s) => (
            <Badge key={s} variant="muted">
              {s}
            </Badge>
          ))}
        </div>
      </div>

      {/* Body */}
      <div className="container-wide max-w-3xl py-16">
        <Mdx source={content} />
      </div>

      {/* Next project */}
      <div className="container-wide pb-12">
        <Link
          href={`/work/${next.frontmatter.slug}`}
          className="group flex flex-col gap-2 rounded-2xl border border-border bg-card p-8 transition-colors hover:border-foreground/20"
        >
          <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Next project
          </span>
          <span className="flex items-center justify-between font-display text-2xl font-semibold tracking-tight">
            {next.frontmatter.title}
            <ArrowUpRight className="size-6 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </article>
  );
}
