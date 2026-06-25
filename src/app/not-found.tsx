import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-wide flex min-h-[80svh] flex-col items-center justify-center text-center">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-primary">
        404 — Lost in the void
      </p>
      <h1 className="mt-6 font-display text-6xl font-semibold tracking-tight sm:text-8xl">
        Nothing here.
      </h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This page either moved, never existed, or got garbage-collected. Let&apos;s get you
        back to solid ground.
      </p>
      <div className="mt-10 flex gap-4">
        <Button asChild>
          <Link href="/">Back home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/work">See the work</Link>
        </Button>
      </div>
    </div>
  );
}
