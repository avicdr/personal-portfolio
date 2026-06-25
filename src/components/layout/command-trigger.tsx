"use client";

import { Command as CommandIcon, Search } from "lucide-react";

import { useCommandPalette } from "@/components/providers/command-palette";
import { cn } from "@/lib/utils";

export function CommandTrigger({ className }: { className?: string }) {
  const { toggle } = useCommandPalette();

  return (
    <button
      onClick={toggle}
      aria-label="Open command palette"
      className={cn(
        "group inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-foreground/20 hover:text-foreground",
        className,
      )}
    >
      <Search className="size-4" />
      <span className="hidden sm:inline">Search…</span>
      <kbd className="ml-1 hidden items-center gap-0.5 rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-flex">
        <CommandIcon className="size-2.5" />K
      </kbd>
    </button>
  );
}
