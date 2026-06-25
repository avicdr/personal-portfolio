import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { getAllPosts } from "@/lib/content";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes from the build by Om Nigam — on distributed systems, performance, Rust, and shipping software that survives contact with the real world.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
        ])}
      />
      <PageHeader
        eyebrow="Writing"
        title="Notes from the build."
        description="Essays on the engineering problems I find interesting — and what they taught me."
      />

      <section className="container-wide mt-20 divide-y divide-border border-y border-border pb-12 md:mt-28">
        {posts.length === 0 && (
          <p className="py-16 text-muted-foreground">No posts yet — check back soon.</p>
        )}
        {posts.map((post) => (
          <Link
            key={post.frontmatter.slug}
            href={`/blog/${post.frontmatter.slug}`}
            className="group grid gap-4 py-12 transition-colors md:grid-cols-[160px_1fr] md:gap-12"
          >
            <div className="font-mono text-sm text-muted-foreground">
              {formatDate(post.frontmatter.date)}
            </div>
            <div>
              <h2 className="flex items-start justify-between gap-4 font-display text-2xl font-semibold leading-tight tracking-tight transition-colors group-hover:text-primary sm:text-4xl">
                {post.frontmatter.title}
                <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </h2>
              <p className="mt-3 max-w-2xl text-muted-foreground">
                {post.frontmatter.description}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {post.frontmatter.tags.map((tag) => (
                  <Badge key={tag} variant="muted">
                    {tag}
                  </Badge>
                ))}
                <span className="ml-1 text-xs text-muted-foreground">
                  {post.readingTime}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
