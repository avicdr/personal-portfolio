import type { Metadata } from "next";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";

import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/contact-form";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Om Nigam about software engineering internships, collaborations, or interesting problems worth solving.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Email", value: siteConfig.email, href: siteConfig.links.email, icon: Mail },
  { label: "GitHub", value: `github.com/${siteConfig.handle}`, href: siteConfig.links.github, icon: Github },
  { label: "LinkedIn", value: "in/webavi", href: siteConfig.links.linkedin, icon: Linkedin },
  { label: "Based in", value: siteConfig.location, href: null, icon: MapPin },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's start a conversation."
        description="Whether it's an internship, a collaboration, or just an interesting problem — my inbox is open."
      />

      <section className="container-wide mt-16 grid gap-16 pb-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-8">
          {channels.map(({ label, value, href, icon: Icon }) => (
            <div key={label} className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-full border border-border text-primary">
                <Icon className="size-5" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {label}
                </p>
                {href ? (
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="text-lg font-medium transition-colors hover:text-primary"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="text-lg font-medium">{value}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-border bg-card p-8 md:p-10">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
