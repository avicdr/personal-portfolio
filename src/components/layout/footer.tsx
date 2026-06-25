import Link from "next/link";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";

import { mainNav, siteConfig } from "@/lib/site";

const socials = [
  { label: "GitHub", href: siteConfig.links.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.links.linkedin, icon: Linkedin },
  { label: "Email", href: siteConfig.links.email, icon: Mail },
];

export function Footer() {
  const year = "2026";
  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="container-wide py-16">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Let&apos;s build something
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Have a problem worth solving?
            </h2>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-lg font-medium text-foreground"
            >
              Start a conversation
              <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <nav className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Sitemap
              </p>
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.title}
                </Link>
              ))}
            </nav>
            <nav className="flex flex-col gap-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Elsewhere
              </p>
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="size-4" />
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name}. Built with Next.js, Three.js & a lot of coffee.
          </p>
          <p className="font-mono text-xs">{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
