import { TextReveal } from "@/components/motion/text-reveal";
import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <header className={cn("container-wide pt-36 md:pt-44", className)}>
      {eyebrow && (
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-primary">
          {eyebrow}
        </p>
      )}
      <h1 className="max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-6xl md:text-7xl">
        <TextReveal text={title} as="span" />
      </h1>
      {description && (
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{description}</p>
      )}
    </header>
  );
}
