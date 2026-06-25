"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

/** Full-width parallax cover for the project detail hero. */
export function ProjectCover({
  src,
  alt,
  accent,
}: {
  src: string;
  alt: string;
  accent: string;
}) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "12%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.18]);

  return (
    <div className="container-wide mt-12">
      <div
        ref={ref}
        className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-border sm:aspect-[16/8]"
      >
        <motion.div style={{ y, scale }} className="absolute inset-[-10%]">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div
          className="absolute inset-0 mix-blend-multiply"
          style={{
            backgroundImage: `radial-gradient(120% 80% at 80% 0%, ${accent}40, transparent 55%)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      </div>
    </div>
  );
}
