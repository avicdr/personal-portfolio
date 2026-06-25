import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { getAllPosts, getPost } from "@/lib/content";
import { Mdx } from "@/components/mdx";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.frontmatter.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const { title, description, date } = post.frontmatter;
  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime: date,
      url: `${siteConfig.url}/blog/${slug}`,
    },
  };
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { frontmatter, content, readingTime } = post;

  return (
    <article>
      <JsonLd
        data={[
          articleSchema(frontmatter),
          breadcrumbSchema([
            { name: "Home", href: "/" },
            { name: "Blog", href: "/blog" },
            { name: frontmatter.title, href: `/blog/${slug}` },
          ]),
        ]}
      />

      <header className="container-wide max-w-3xl pt-36 md:pt-44">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          All writing
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs text-muted-foreground">
          <time dateTime={frontmatter.date}>{formatDate(frontmatter.date)}</time>
          <span aria-hidden>·</span>
          <span>{readingTime}</span>
        </div>

        <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl">
          {frontmatter.title}
        </h1>
        <p className="mt-5 text-xl text-muted-foreground">{frontmatter.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {frontmatter.tags.map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
        </div>
      </header>

      <div className="container-wide mt-12 max-w-3xl border-t border-border pt-4">
        <Mdx source={content} />
      </div>

      <div className="container-wide max-w-3xl pt-16">
        <Link
          href="/blog"
          className="text-sm font-medium text-primary underline-offset-4 hover:underline"
        >
          ← Back to all writing
        </Link>
      </div>
    </article>
  );
}
