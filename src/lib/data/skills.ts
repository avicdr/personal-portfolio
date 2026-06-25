export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Rust", "Python", "Java", "C"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Redux", "Zustand", "Tailwind CSS", "Responsive Design"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Rust (Axum/Tokio)", "REST APIs", "WebSockets", "OAuth / JWT"],
  },
  {
    label: "Data",
    items: ["MongoDB", "MySQL", "Firebase"],
  },
  {
    label: "Tooling & Deploy",
    items: ["Git", "Docker", "Linux", "Vercel", "Render", "CI/CD Pipelines"],
  },
  {
    label: "Concepts",
    items: ["Distributed Systems", "CRDTs", "Blockchain", "Smart Contracts"],
  },
];

export const certifications: string[] = [
  "Oracle OCI 2025 AI Foundations (Pro & Associate)",
  "Walmart Advanced SWE Simulation",
  "NASA Space Apps Challenge",
];

/** Headline stats for the hero / about marquee. */
export const stats: { value: string; label: string }[] = [
  { value: "5+", label: "Languages in production" },
  { value: "50+", label: "Clients delivered for" },
  { value: "37%", label: "Faster page loads shipped" },
  { value: "9.0", label: "CGPA at Scaler" },
];
