import { ArrowUpRight } from "lucide-react";

import { getGitHubProfile } from "@/lib/github";
import { featuredRepos } from "@/lib/data/repos";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { siteConfig } from "@/lib/site";

export async function GitHubSection() {
  const profile = await getGitHubProfile();

  return (
    <section className="container-wide py-28 md:py-40">
      <SectionHeading
        eyebrow="004 — Open source"
        title="Always shipping in public."
        description={
          profile
            ? `${profile.public_repos} public repositories · ${profile.followers} followers and counting — a few that tell the story below.`
            : "A few repositories where the interesting problem lived below the surface."
        }
        cta={{ label: "Full profile", href: siteConfig.links.github }}
      />

      <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
        {featuredRepos.map((repo) => (
          <a
            key={repo.name}
            href={repo.url}
            target="_blank"
            rel="noreferrer"
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-xl"
          >
            {/* Accent glow that ignites on hover */}
            <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.25),transparent_60%)] opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative flex items-start justify-between gap-4">
              <h3 className="font-mono text-sm font-medium text-foreground">
                {repo.name}
              </h3>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>

            <p className="relative mt-3 text-sm leading-relaxed text-muted-foreground">
              {repo.description}
            </p>

            <div className="relative mt-5 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-2 rounded-full bg-primary" />
                {repo.language}
              </span>
            </div>

            <div className="relative mt-4 flex flex-wrap gap-1.5">
              {repo.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-[10px]">
                  {skill}
                </Badge>
              ))}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
