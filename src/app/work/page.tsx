import type { Metadata } from "next";

import { getAllProjects } from "@/lib/content";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectCard } from "@/components/project-card";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Om Nigam — distributed databases, AI developer tools, and blockchain applications, explored in depth.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const projects = getAllProjects();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Work", href: "/work" },
        ])}
      />
      <PageHeader
        eyebrow="Selected work"
        title="Projects worth the deep dive."
        description="Each of these started with a problem that didn't have an off-the-shelf answer. Click in to read how it was solved."
      />

      <section className="container-wide mt-20 grid gap-6 pb-12 md:mt-28 md:gap-8 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.frontmatter.slug}
            project={project.frontmatter}
            index={i}
            className={i === 0 ? "md:col-span-2" : ""}
          />
        ))}
      </section>
    </>
  );
}
