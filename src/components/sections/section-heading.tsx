import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { TextReveal } from "@/components/motion/text-reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  cta,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 md:flex-row md:items-end md:justify-between", className)}>
      <div className="max-w-2xl">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {eyebrow}
        </p>
        <h2 className="font-display text-4xl font-semibold leading-[1.04] tracking-tight text-balance sm:text-5xl md:text-6xl">
          <TextReveal text={title} as="span" />
        </h2>
        {description && (
          <p className="mt-6 max-w-xl text-lg text-muted-foreground sm:text-xl">{description}</p>
        )}
      </div>
      {cta && (
        <Link
          href={cta.href}
          className="group inline-flex shrink-0 items-center gap-2 text-sm font-medium text-foreground"
        >
          {cta.label}
          <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
