import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { SkillsGrid } from "@/components/sections/skills-grid";
import { Timeline } from "@/components/timeline";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, personSchema } from "@/lib/schema";
import { certifications } from "@/lib/data/skills";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Om Nigam is a Full Stack Developer and CS student at Scaler, building AI-integrated platforms and distributed systems with React, Next.js, Node.js, and Rust.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          personSchema(),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="About"
        title="A developer who reads the source."
        description="I'm Om Nigam — a Full Stack Developer and Computer Science student at Scaler School of Technology, based in Bengaluru."
      />

      {/* Bio */}
      <section className="container-wide mt-20 grid gap-12 md:mt-28 md:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I started by shipping client work — seven businesses, end to end, from
              wireframe to deployment. That taught me the unglamorous half of software:
              the part where it has to actually run, for real people, after you&apos;ve
              moved on.
            </p>
            <p>
              Since then I&apos;ve built production features for an AI insurtech platform,
              cut page load times by 37% on a MERN stack, and — for the love of the
              problem — written a CRDT-native distributed database from scratch in Rust.
            </p>
            <p>
              I&apos;m most interested in the infrastructure layer: distributed systems,
              developer tooling, and the backends that quietly hold everything up. Right
              now I&apos;m looking for a remote engineering internship where I can ship
              real product alongside people who care about the craft.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4 rounded-2xl border border-border bg-card p-8">
            <Detail label="Location" value={siteConfig.location} />
            <Detail label="Role" value={siteConfig.role} />
            <Detail label="Education" value="B.Sc. CS · Scaler (CGPA 9.0)" />
            <Detail label="Focus" value="Distributed systems · Dev tooling" />
            <Detail label="Status" value="Open to internships" />
            <div className="pt-4">
              <Button asChild variant="outline" className="w-full">
                <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer">
                  Connect on LinkedIn <ArrowUpRight className="size-4" />
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Skills */}
      <section className="container-wide mt-32 md:mt-44">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          The toolkit
        </p>
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
          What I reach for.
        </h2>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          Not a checklist — the tools I actually build with, by where they live in the stack.
        </p>
        <div className="mt-14">
          <SkillsGrid />
        </div>
      </section>

      {/* Timeline */}
      <section className="container-wide mt-32 md:mt-44">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          The path so far
        </p>
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
          A short history of shipping.
        </h2>
        <Timeline />
      </section>

      {/* Certifications */}
      <section className="container-wide mt-32 md:mt-44">
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          Recognition
        </p>
        <h2 className="max-w-3xl font-display text-3xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl md:text-6xl">
          Certifications.
        </h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert} delay={i * 0.05}>
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-6">
                <Award className="mt-0.5 size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">{cert}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-wide mt-32 pb-12 text-center md:mt-48">
        <Link
          href="/contact"
          className="group inline-flex flex-wrap items-center justify-center gap-3 font-display text-3xl font-semibold tracking-tight sm:text-5xl md:text-6xl"
        >
          Let&apos;s build something together
          <ArrowUpRight className="size-8 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-12" />
        </Link>
      </section>
    </>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 last:border-0 last:pb-0">
      <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
        {label}
      </span>
      <span className="text-right text-sm font-medium">{value}</span>
    </div>
  );
}
