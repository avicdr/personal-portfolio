"use client";

import * as React from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const PARAGRAPH =
  "Most software is judged by its surface. I'm drawn to what's underneath — the replication protocol that never loses a write, the pipeline that turns noise into insight, the contract that makes trust unnecessary. The invisible work that decides whether a product survives contact with the real world.";

export function Manifesto() {
  const target = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target,
    offset: ["start 0.85", "end 0.4"],
  });

  const words = PARAGRAPH.split(" ");

  return (
    <section ref={target} className="container-wide py-32 md:py-48">
      <p className="mb-10 font-mono text-xs uppercase tracking-[0.3em] text-primary">
        001 — The premise
      </p>
      <p className="flex flex-wrap font-display text-3xl font-medium leading-snug tracking-tight sm:text-4xl md:text-5xl">
        {words.map((word, i) => {
          const start = i / words.length;
          const end = start + 1 / words.length;
          return (
            <Word key={i} progress={scrollYProgress} range={[start, end]}>
              {word}
            </Word>
          );
        })}
      </p>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative mr-[0.25em] mt-[0.25em]">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}
