import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/motion/text-reveal";

export function CtaSection() {
  return (
    <section className="container-wide py-28 md:py-40">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-8 py-20 text-center md:px-16 md:py-28">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" />
        <div className="pointer-events-none absolute left-1/2 top-0 size-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.25),transparent_60%)] blur-2xl" />

        <div className="relative">
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
            005 — Let&apos;s talk
          </p>
          <h2 className="mx-auto max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl md:text-6xl">
            <TextReveal text="The next thing you build could be the best thing yet." />
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            I&apos;m looking for a remote software engineering internship where I can ship
            real product. If that sounds like your team, let&apos;s connect.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/contact">
                Get in touch
                <ArrowUpRight className="size-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">More about me</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
