export default function Loading() {
  return (
    <div className="container-wide flex min-h-[80svh] items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="size-10 animate-spin rounded-full border-2 border-border border-t-primary" />
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Loading
        </p>
      </div>
    </div>
  );
}
