import type { ReactNode } from "react";

export function PhotoSlot({
  label,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  label: string;
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`grid-tech flex ${ratio} w-full items-center justify-center rounded-2xl border border-dashed border-border bg-card/40 p-6 text-center ${className}`}
    >
      <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
    </div>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground">
      {children}
    </span>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-xs uppercase tracking-[0.28em] text-primary">{eyebrow}</p>
      <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-3 text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}

export function Flow({ steps }: { steps: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-3">
          <span className="rounded-xl border border-primary/40 bg-primary/10 px-4 py-2 text-sm">
            {s}
          </span>
          {i < steps.length - 1 ? <span className="text-primary">→</span> : null}
        </div>
      ))}
    </div>
  );
}
