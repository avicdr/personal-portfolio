import { getFeaturedProjects } from "@/lib/content";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/sections/section-heading";

export function FeaturedWork() {
  const projects = getFeaturedProjects();

  return (
    <section className="container-wide py-24 md:py-32">
      <SectionHeading
        eyebrow="002 — Selected work"
        title="Things I've built that I'd build again."
        description="A few projects where the interesting problem lived below the surface."
        cta={{ label: "All projects", href: "/work" }}
      />

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.frontmatter.slug}
            project={project.frontmatter}
            index={i}
            className={i === 0 ? "md:col-span-2" : ""}
          />
        ))}
      </div>
    </section>
  );
}
