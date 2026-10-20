import type { ReactNode } from "react";
import { AlertCircle, Loader2, WifiOff, Info } from "lucide-react";
import { cn } from "@/lib/utils";

export function Panel({ title, children, className, action }: { title?: string; children: ReactNode; className?: string; action?: ReactNode }) {
  return (
    <section className={cn("rounded-2xl border border-border bg-card p-4 sm:p-5", className)}>
      {(title || action) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          {title && <h2 className="text-xs font-semibold uppercase tracking-wider text-primary">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function TeluguMeaning({ title, text }: { title: string; text: string }) {
  return (
    <Panel title={title} className="border-accent bg-accent/30">
      <p className="text-lg leading-relaxed text-accent-foreground">{text}</p>
    </Panel>
  );
}

export function Loading({ label = "Loading…" }: { label?: string }) {
  return (
    <div role="status" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5 text-muted-foreground">
      <Loader2 className="size-5 animate-spin text-primary" aria-hidden /> {label}
    </div>
  );
}

export function Notice({ kind = "info", children }: { kind?: "info" | "error" | "offline" | "warning"; children: ReactNode }) {
  const Icon = kind === "error" ? AlertCircle : kind === "offline" ? WifiOff : Info;
  const tone = {
    info: "border-primary/40 bg-primary/10 text-foreground",
    error: "border-destructive/50 bg-destructive/10 text-foreground",
    offline: "border-warning/50 bg-warning/10 text-foreground",
    warning: "border-warning/50 bg-warning/10 text-foreground",
  }[kind];
  return (
    <div role={kind === "error" ? "alert" : "status"} className={cn("flex gap-3 rounded-xl border p-3 text-sm", tone)}>
      <Icon className={cn("mt-0.5 size-4 shrink-0", kind === "error" ? "text-destructive" : kind === "info" ? "text-primary" : "text-warning")} aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-2xl border border-dashed border-border p-8 text-center">
      <p className="font-display font-semibold">{title}</p>
      {children && <div className="mt-2 text-sm text-muted-foreground">{children}</div>}
    </div>
  );
}

export function PageTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">{title}</h1>
      {subtitle && <p className="mt-1 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
