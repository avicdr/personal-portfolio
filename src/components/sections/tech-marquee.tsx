"use client";

const TECH = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Rust",
  "Axum",
  "Tokio",
  "MongoDB",
  "WebSockets",
  "Three.js",
  "Solidity",
  "Python",
  "Tailwind CSS",
  "Docker",
  "CRDTs",
];

/**
 * One seamless, always-moving lane. The list is rendered twice and the track
 * is translated by -50% on an infinite loop, so the second copy slides exactly
 * into the first copy's place — continuous motion with no jump or gap.
 */
function Lane({ reverse, duration = "38s" }: { reverse?: boolean; duration?: string }) {
  return (
    <div
      className="marquee-track flex w-max"
      style={
        {
          animationDirection: reverse ? "reverse" : "normal",
          "--marquee-duration": duration,
        } as React.CSSProperties
      }
    >
      {[...TECH, ...TECH].map((t, i) => (
        <span
          key={`${t}-${i}`}
          className="mx-6 font-display text-2xl font-medium text-muted-foreground/50 transition-colors hover:text-foreground sm:mx-9 sm:text-4xl"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-border py-10">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-background to-transparent" />
      <Lane />
    </section>
  );
}
