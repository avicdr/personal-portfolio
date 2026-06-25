"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  ArrowRight,
  FileText,
  Github,
  Home,
  Linkedin,
  Mail,
  Moon,
  Sun,
  User,
  Briefcase,
  Copy,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";

import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { mainNav, siteConfig } from "@/lib/site";

type CommandPaletteContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
};

const CommandPaletteContext =
  React.createContext<CommandPaletteContextValue | null>(null);

export function useCommandPalette() {
  const ctx = React.useContext(CommandPaletteContext);
  if (!ctx) {
    throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  }
  return ctx;
}

const navIcons: Record<string, LucideIcon> = {
  "/": Home,
  "/work": Briefcase,
  "/about": User,
  "/blog": FileText,
  "/contact": Mail,
};

export function CommandPaletteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();

  const toggle = React.useCallback(() => setOpen((o) => !o), []);

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle]);

  const run = React.useCallback((action: () => void) => {
    setOpen(false);
    // Defer so the dialog close animation doesn't race the navigation.
    requestAnimationFrame(action);
  }, []);

  return (
    <CommandPaletteContext.Provider value={{ open, setOpen, toggle }}>
      {children}
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a command or search…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Navigate">
            {mainNav.map((item) => {
              const Icon = navIcons[item.href] ?? ArrowRight;
              return (
                <CommandItem
                  key={item.href}
                  value={`go ${item.title} ${item.description ?? ""}`}
                  onSelect={() => run(() => router.push(item.href))}
                >
                  <Icon />
                  <span>{item.title}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {item.description}
                  </span>
                </CommandItem>
              );
            })}
          </CommandGroup>

          <CommandGroup heading="Theme">
            <CommandItem
              value="toggle theme dark light"
              onSelect={() =>
                run(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"))
              }
            >
              {resolvedTheme === "dark" ? <Sun /> : <Moon />}
              <span>Switch to {resolvedTheme === "dark" ? "light" : "dark"} mode</span>
            </CommandItem>
          </CommandGroup>

          <CommandGroup heading="Connect">
            <CommandItem
              value="github code"
              onSelect={() => run(() => window.open(siteConfig.links.github, "_blank"))}
            >
              <Github />
              <span>GitHub</span>
            </CommandItem>
            <CommandItem
              value="linkedin"
              onSelect={() => run(() => window.open(siteConfig.links.linkedin, "_blank"))}
            >
              <Linkedin />
              <span>LinkedIn</span>
            </CommandItem>
            <CommandItem
              value="copy email contact"
              onSelect={() =>
                run(() => {
                  navigator.clipboard.writeText(siteConfig.email);
                  toast.success("Email copied to clipboard");
                })
              }
            >
              <Copy />
              <span>Copy email address</span>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </CommandPaletteContext.Provider>
  );
}
