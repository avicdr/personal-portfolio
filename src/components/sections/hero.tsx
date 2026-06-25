"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import {
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiRust,
  SiThreedotjs,
  SiMongodb,
  SiSocketdotio,
  SiTypescript,
  SiPython,
} from "react-icons/si";

import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { siteConfig } from "@/lib/site";

/** The stack that recurs across the work — drifts around the hero visual. */
const ORBIT = [
  { label: "React", Icon: SiReact, color: "#61DAFB", top: "5%", left: "6%", delay: 0 },
  { label: "Next.js", Icon: SiNextdotjs, color: "currentColor", top: "-2%", left: "64%", delay: 0.4 },
  { label: "Rust", Icon: SiRust, color: "#DEA584", top: "24%", left: "88%", delay: 0.8 },
  { label: "Node.js", Icon: SiNodedotjs, color: "#5FA04E", top: "52%", left: "-6%", delay: 0.6 },
  { label: "Three.js", Icon: SiThreedotjs, color: "currentColor", top: "86%", left: "8%", delay: 1.0 },
  { label: "Python", Icon: SiPython, color: "#3776AB", top: "92%", left: "60%", delay: 0.2 },
  { label: "WebSockets", Icon: SiSocketdotio, color: "currentColor", top: "70%", left: "90%", delay: 1.2 },
  { label: "MongoDB", Icon: SiMongodb, color: "#47A248", top: "40%", left: "46%", delay: 1.4 },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6", top: "14%", left: "30%", delay: 0.9 },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      {/* Subtle grid + vignette */}
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />

      <div className="container-wide relative z-10 grid items-center gap-12 pb-28 pt-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pb-20 lg:pt-24">
        {/* ---------------------------------- Copy --------------------------------- */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-background/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-green-500" />
            </span>
            Available for software engineering internships
          </motion.div>

          <h1 className="max-w-3xl font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-tight text-balance">
            <RevealLine delay={0.1}>I build the</RevealLine>{" "}
            <RevealLine delay={0.2} className="text-gradient-primary">
              quiet machinery
            </RevealLine>{" "}
            <RevealLine delay={0.3}>behind great software.</RevealLine>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-lg text-muted-foreground sm:text-xl"
          >
            {siteConfig.name} — a Full Stack Developer crafting AI-integrated platforms,
            CRDT-native distributed databases, and blockchain systems in React, Next.js,
            Node.js, and Rust.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Button asChild size="lg">
                <Link href="/work">
                  View selected work
                  <ArrowUpRight className="size-4" />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <Button asChild size="lg" variant="outline">
                <a href={siteConfig.links.github} target="_blank" rel="noreferrer">
                  <Github className="size-4" />
                  GitHub
                </a>
              </Button>
            </Magnetic>
          </motion.div>
        </div>

        {/* -------------------------------- Visual --------------------------------- */}
        <motion.div
          initial={{ opacity: 0, x: 80, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto h-[340px] w-full max-w-md sm:h-[440px] lg:h-[560px] lg:max-w-none"
        >
          {/* Continuous gentle drift wrapper */}
          <motion.div
            animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <HeroCanvas />
          </motion.div>

          {/* Sliding tech icons */}
          {ORBIT.map((chip, i) => (
            <motion.span
              key={chip.label}
              title={chip.label}
              aria-label={chip.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, i % 2 === 0 ? -10 : 10, 0],
                x: [0, i % 3 === 0 ? 8 : -8, 0],
              }}
              transition={{
                opacity: { duration: 0.5, delay: 0.8 + chip.delay },
                scale: { duration: 0.5, delay: 0.8 + chip.delay },
                y: { duration: 5 + i * 0.4, repeat: Infinity, ease: "easeInOut" },
                x: { duration: 6 + i * 0.3, repeat: Infinity, ease: "easeInOut" },
              }}
              style={{ top: chip.top, left: chip.left }}
              className="absolute flex size-11 items-center justify-center rounded-2xl border border-border bg-background/70 text-foreground shadow-sm backdrop-blur transition-transform hover:scale-110 sm:size-12"
            >
              <chip.Icon className="size-5 sm:size-6" style={{ color: chip.color }} />
            </motion.span>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute inset-x-0 bottom-8 z-10 flex justify-center"
      >
        <div className="flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Scroll
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ArrowDown className="size-4" />
          </motion.span>
        </div>
      </motion.div>
    </section>
  );
}

function RevealLine({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className ?? ""}`}
      >
        {children}
      </motion.span>
    </span>
  );
}
