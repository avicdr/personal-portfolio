import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";

const CONTENT_DIR = path.join(process.cwd(), "src", "content");

export type ProjectFrontmatter = {
  title: string;
  slug: string;
  tagline: string;
  summary: string;
  year: string;
  role: string;
  category: string;
  stack: string[];
  featured?: boolean;
  accent?: string;
  cover?: string;
  repo?: string;
  demo?: string;
  metrics?: { label: string; value: string }[];
  order?: number;
};

export type PostFrontmatter = {
  title: string;
  slug: string;
  description: string;
  date: string;
  tags: string[];
  draft?: boolean;
};

export type Doc<T> = {
  frontmatter: T;
  content: string;
  readingTime: string;
};

function readCollection(dir: string): { slug: string; raw: string }[] {
  const full = path.join(CONTENT_DIR, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => ({
      slug: file.replace(/\.mdx$/, ""),
      raw: fs.readFileSync(path.join(full, file), "utf-8"),
    }));
}

/* ---------------------------------- Projects --------------------------------- */

export function getAllProjects(): Doc<ProjectFrontmatter>[] {
  return readCollection("projects")
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      return {
        frontmatter: { ...(data as ProjectFrontmatter), slug },
        content,
        readingTime: readingTime(content).text,
      };
    })
    .sort((a, b) => (a.frontmatter.order ?? 99) - (b.frontmatter.order ?? 99));
}

export function getProject(slug: string): Doc<ProjectFrontmatter> | null {
  return getAllProjects().find((p) => p.frontmatter.slug === slug) ?? null;
}

export function getFeaturedProjects(): Doc<ProjectFrontmatter>[] {
  return getAllProjects().filter((p) => p.frontmatter.featured);
}

/* ----------------------------------- Blog ------------------------------------ */

export function getAllPosts(): Doc<PostFrontmatter>[] {
  return readCollection("blog")
    .map(({ slug, raw }) => {
      const { data, content } = matter(raw);
      return {
        frontmatter: { ...(data as PostFrontmatter), slug },
        content,
        readingTime: readingTime(content).text,
      };
    })
    .filter((p) => process.env.NODE_ENV === "development" || !p.frontmatter.draft)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
    );
}

export function getPost(slug: string): Doc<PostFrontmatter> | null {
  return getAllPosts().find((p) => p.frontmatter.slug === slug) ?? null;
}
