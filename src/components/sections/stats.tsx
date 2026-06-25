"use client";

import * as React from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";

import { stats } from "@/lib/data/skills";

export function Stats() {
  return (
    <section className="container-wide py-12">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="flex flex-col gap-2 bg-card p-8"
          >
            <span className="font-display text-4xl font-semibold tracking-tight text-gradient-primary sm:text-5xl">
              <CountUp value={stat.value} delay={i * 0.08} />
            </span>
            <span className="text-sm text-muted-foreground">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/** Splits "50+" / "37%" / "9.0" into a count target plus prefix/suffix/decimals. */
function parseValue(value: string) {
  const match = value.match(/^([^\d-]*)(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", target: 0, suffix: value, decimals: 0 };
  const [, prefix, num, suffix] = match;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  return { prefix, target: parseFloat(num), suffix, decimals };
}

function CountUp({ value, delay = 0 }: { value: string; delay?: number }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const { prefix, target, suffix, decimals } = React.useMemo(
    () => parseValue(value),
    [value],
  );

  const count = useMotionValue(0);
  const text = useTransform(
    count,
    (latest) => `${prefix}${latest.toFixed(decimals)}${suffix}`,
  );

  React.useEffect(() => {
    if (!inView) return;
    // Always counts up — intentionally exempt from reduced-motion, like the marquee.
    const controls = animate(count, target, {
      duration: 1.6,
      delay,
      ease: [0.22, 1, 0.36, 1],
    });
    return () => controls.stop();
  }, [inView, target, delay, count]);

  return <motion.span ref={ref}>{text}</motion.span>;
}
