import { siteConfig } from "@/lib/site";

const GH_USER = siteConfig.handle;
const GH_API = "https://api.github.com";

export type GitHubRepo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
};

export type GitHubProfile = {
  login: string;
  name: string | null;
  avatar_url: string;
  bio: string | null;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
};

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

/** Revalidate GitHub data hourly so the page stays fast and static-friendly. */
const REVALIDATE = 3600;

export async function getGitHubProfile(): Promise<GitHubProfile | null> {
  try {
    const res = await fetch(`${GH_API}/users/${GH_USER}`, {
      headers,
      next: { revalidate: REVALIDATE },
    });
    if (!res.ok) return null;
    return (await res.json()) as GitHubProfile;
  } catch {
    return null;
  }
}

export async function getTopRepos(limit = 6): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `${GH_API}/users/${GH_USER}/repos?per_page=100&sort=pushed`,
      { headers, next: { revalidate: REVALIDATE } },
    );
    if (!res.ok) return [];
    const repos = (await res.json()) as GitHubRepo[];
    return repos
      .filter((r) => !r.fork && !r.archived)
      .sort(
        (a, b) =>
          b.stargazers_count - a.stargazers_count ||
          new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
      )
      .slice(0, limit);
  } catch {
    return [];
  }
}
