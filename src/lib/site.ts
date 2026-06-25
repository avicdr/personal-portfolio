/**
 * Single source of truth for site-wide metadata, navigation, and social links.
 * Keep this in sync with the deployed domain for correct SEO / OG output.
 */

export const siteConfig = {
  name: "Om Nigam",
  shortName: "Om Nigam",
  handle: "avicdr",
  role: "Full Stack Developer",
  tagline: "Building AI-integrated platforms, distributed systems, and the web's quiet machinery.",
  description:
    "Om Nigam is a Full Stack Developer crafting AI-integrated SaaS platforms, CRDT-native distributed databases, and blockchain applications with React, Next.js, Node.js, and Rust.",
  url: "https://omnigam.dev",
  locale: "en_US",
  email: "avi.codez.00@gmail.com",
  location: "Bengaluru, Karnataka, India",
  phone: "+91 8948006900",
  ogImage: "/og",
  links: {
    github: "https://github.com/avicdr",
    linkedin: "https://www.linkedin.com/in/webavi/",
    email: "mailto:avi.codez.00@gmail.com",
  },
} as const;

export type NavItem = {
  title: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { title: "Story", href: "/", description: "The opening sequence." },
  { title: "Work", href: "/work", description: "Selected projects, in depth." },
  { title: "About", href: "/about", description: "The person behind the commits." },
  { title: "Blog", href: "/blog", description: "Notes from the build." },
  { title: "Contact", href: "/contact", description: "Start a conversation." },
];

export type SiteConfig = typeof siteConfig;
