import { Suspense } from "react";

import { Hero } from "@/components/sections/hero";
import { TechMarquee } from "@/components/sections/tech-marquee";
import { Manifesto } from "@/components/sections/manifesto";
import { Stats } from "@/components/sections/stats";
import { WorkScenes } from "@/components/sections/work-scenes";
import { ExperienceSection } from "@/components/sections/experience-section";
import { GitHubSection } from "@/components/sections/github";
import { CtaSection } from "@/components/sections/cta";
import { JsonLd } from "@/components/seo/json-ld";
import { getAllProjects } from "@/lib/content";
import { personSchema, websiteSchema } from "@/lib/schema";

export default function HomePage() {
  const projects = getAllProjects().map((p) => ({
    slug: p.frontmatter.slug,
    title: p.frontmatter.title,
    tagline: p.frontmatter.tagline,
    summary: p.frontmatter.summary,
    category: p.frontmatter.category,
    year: p.frontmatter.year,
    role: p.frontmatter.role,
    stack: p.frontmatter.stack,
    accent: p.frontmatter.accent,
    cover: p.frontmatter.cover,
    metrics: p.frontmatter.metrics ?? [],
  }));

  return (
    <>
      <JsonLd data={[personSchema(), websiteSchema()]} />
      <Hero />
      <TechMarquee />
      <Manifesto />
      <Stats />
      <WorkScenes items={projects} />
      <ExperienceSection />
      <Suspense fallback={<GitHubFallback />}>
        <GitHubSection />
      </Suspense>
      <CtaSection />
    </>
  );
}

function GitHubFallback() {
  return (
    <section className="container-wide py-24 md:py-32">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-44 animate-pulse rounded-2xl border border-border bg-card"
          />
        ))}
      </div>
    </section>
  );
}
