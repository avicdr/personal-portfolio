/**
 * Curated, hand-written highlights for the open-source section.
 *
 * These render regardless of the GitHub API (rate limits, downtime, private
 * mirrors), so the story always lands. Star/fork counts are intentionally
 * omitted — the description and the skills are what tell the story.
 */

export type FeaturedRepo = {
  name: string;
  /** Short, generated one-liner in the site's voice. */
  description: string;
  /** Primary implementation language, shown as the colored dot label. */
  language: string;
  /** The stack that mattered most on this build. */
  skills: string[];
  url: string;
};

const GH = "https://github.com/avicdr";

export const featuredRepos: FeaturedRepo[] = [
  {
    name: "grex-wallpapers-app",
    description:
      "A blazing-fast wallpaper discovery app — curated collections, instant search, live 3D previews, and one-tap downloads tuned for every screen.",
    language: "TypeScript",
    skills: ["React", "Next.js", "Node.js", "MongoDB", "Three.js"],
    url: `${GH}/grex-wallpapers-app`,
  },
  {
    name: "autonomous-debugger",
    description:
      "An offline-first debugging agent that traces failures, forms hypotheses, and proposes fixes on your machine — no cloud, no leaked source.",
    language: "Rust",
    skills: ["Rust", "Axum", "Tokio", "WebSockets"],
    url: `${GH}/autonomous-debugger`,
  },
  {
    name: "open-innovation-contribution-escrow",
    description:
      "Trustless escrow for open-source bounties — funds lock on-chain and release automatically the moment a contribution is reviewed and merged.",
    language: "TypeScript",
    skills: ["Next.js", "Node.js", "React", "WebSockets", "MongoDB"],
    url: `${GH}/open-innovation-contribution-escrow`,
  },
  {
    name: "crypto-legacy-vault",
    description:
      "A cryptographic vault for secure storage and automated inheritance of digital assets — answering what happens to your keys when you can't hold them.",
    language: "Rust",
    skills: ["Rust", "Node.js", "Next.js", "MongoDB"],
    url: `${GH}/crypto-legacy-vault`,
  },
];
