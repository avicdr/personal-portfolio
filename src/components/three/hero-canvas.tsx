"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";

import { useMounted } from "@/hooks/use-mounted";

// Three.js is heavy and browser-only — load it lazily, never on the server.
const HeroScene = dynamic(
  () => import("@/components/three/hero-scene").then((m) => m.HeroScene),
  { ssr: false },
);

/**
 * Renders the WebGL hero element. Fills its nearest positioned ancestor, so it
 * can live inside the hero's visual column. Falls back to a CSS gradient for
 * users who prefer reduced motion or before hydration completes.
 */
export function HeroCanvas() {
  const mounted = useMounted();
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Ambient gradient fallback / backdrop */}
      <div className="absolute left-1/2 top-1/2 size-[110%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,hsl(var(--primary)/0.22),transparent_62%)] blur-3xl" />
      {mounted && !reduce && <HeroScene />}
    </div>
  );
}
