export type Experience = {
  id: string;
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  type: "full-time" | "contract" | "education";
  summary: string;
  highlights: string[];
  stack: string[];
};

/** Career timeline, newest first. Drives the animated scroll timeline. */
export const experience: Experience[] = [
  {
    id: "unified-mentor",
    role: "MERN Stack Developer",
    company: "Unified Mentor Private Limited",
    location: "Bengaluru, India · Remote",
    start: "2025-08",
    end: "2025-11",
    type: "full-time",
    summary:
      "Shipped full-stack web applications end to end, with a focus on performance and reviewed production code.",
    highlights: [
      "Built and deployed full-stack web applications using React.js, Node.js, Express.js, and MongoDB.",
      "Engineered responsive, component-based interfaces that improved page load time by 37%.",
      "Collaborated with cross-functional teams to deliver documented, code-reviewed production code.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB"],
  },
  {
    id: "aetherlabs",
    role: "Full Stack Developer",
    company: "AetherLabs",
    location: "Bengaluru, India",
    start: "2025-08",
    end: "2025-09",
    type: "full-time",
    summary:
      "Delivered production features for AetherLabs Flow, an AI-focused insurtech platform surfacing real-time insights.",
    highlights: [
      "Developed 5 production features across frontend and backend for an AI insurtech platform.",
      "Integrated external API schemas and automated AI pipelines to surface real-time insights.",
    ],
    stack: ["React", "Node.js", "MongoDB", "AI Pipelines"],
  },
  {
    id: "digi21",
    role: "Full Stack Developer · Freelance",
    company: "DIGI21 Services",
    location: "Dehradun, India",
    start: "2023-03",
    end: "2024-11",
    type: "contract",
    summary:
      "Delivered end-to-end custom web applications for 7 clients, owning the full lifecycle from wireframes to deployment.",
    highlights: [
      "Delivered custom web apps for 7 clients, from UI/UX wireframing through deployment.",
      "Built React frontends with Node/Express backends and MongoDB/MySQL databases.",
      "Managed Git/GitHub workflows and client communication independently.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "MySQL"],
  },
  {
    id: "scaler",
    role: "B.Sc. Computer Science",
    company: "Scaler School of Technology",
    location: "Bengaluru, India · CGPA 9.0 / 10",
    start: "2025-08",
    end: "2029-08",
    type: "education",
    summary:
      "Competitive programming, distributed systems, and open-source contribution alongside a rigorous CS curriculum.",
    highlights: [
      "Member, NlogN Competitive Programming Club — data structures, algorithms, complexity optimization.",
      "Active in open-source contributions, hackathons, and the Innovation Lab.",
    ],
    stack: ["Algorithms", "Data Structures", "Systems"],
  },
];
