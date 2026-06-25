import type { MDXComponents } from "mdx/types";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { slugify } from "@/lib/utils";

function heading(level: 2 | 3 | 4) {
  const Tag = `h${level}` as const;
  const sizes = {
    2: "mt-14 scroll-mt-24 font-display text-2xl font-semibold tracking-tight sm:text-3xl",
    3: "mt-10 scroll-mt-24 font-display text-xl font-semibold tracking-tight",
    4: "mt-8 scroll-mt-24 font-display text-lg font-semibold",
  } as const;
  const Component = ({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
    const id =
      typeof children === "string" ? slugify(children) : undefined;
    return (
      <Tag id={id} className={sizes[level]} {...props}>
        {children}
      </Tag>
    );
  };
  Component.displayName = `MDXHeading${level}`;
  return Component;
}

export const mdxComponents: MDXComponents = {
  h2: heading(2),
  h3: heading(3),
  h4: heading(4),
  p: ({ className, ...props }) => (
    <p className={cn("mt-5 leading-7 text-muted-foreground", className)} {...props} />
  ),
  a: ({ href = "", className, ...props }) => {
    const external = href.startsWith("http");
    const classes = cn(
      "font-medium text-foreground underline decoration-primary/40 underline-offset-4 transition-colors hover:decoration-primary",
      className,
    );
    if (external) {
      return <a href={href} target="_blank" rel="noreferrer" className={classes} {...props} />;
    }
    return <Link href={href} className={classes} {...props} />;
  },
  ul: ({ className, ...props }) => (
    <ul className={cn("mt-5 space-y-2 pl-1 [&>li]:relative [&>li]:pl-6", className)} {...props} />
  ),
  ol: ({ className, ...props }) => (
    <ol className={cn("mt-5 list-decimal space-y-2 pl-6 text-muted-foreground", className)} {...props} />
  ),
  li: ({ className, children, ...props }) => (
    <li
      className={cn(
        "leading-7 text-muted-foreground before:absolute before:left-0 before:top-3 before:size-1.5 before:rounded-full before:bg-primary",
        className,
      )}
      {...props}
    >
      {children}
    </li>
  ),
  blockquote: ({ className, ...props }) => (
    <blockquote
      className={cn(
        "mt-6 border-l-2 border-primary pl-6 font-display text-lg italic text-foreground/90",
        className,
      )}
      {...props}
    />
  ),
  code: ({ className, ...props }) => (
    <code
      className={cn(
        "rounded-md bg-muted px-1.5 py-0.5 font-mono text-[0.85em] text-foreground",
        className,
      )}
      {...props}
    />
  ),
  pre: ({ className, ...props }) => (
    <pre
      className={cn(
        "mt-6 overflow-x-auto rounded-xl border border-border bg-muted/50 p-4 font-mono text-sm",
        className,
      )}
      {...props}
    />
  ),
  hr: ({ className, ...props }) => (
    <hr className={cn("my-12 border-border", className)} {...props} />
  ),
  strong: ({ className, ...props }) => (
    <strong className={cn("font-semibold text-foreground", className)} {...props} />
  ),
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxComponents, ...components };
}
