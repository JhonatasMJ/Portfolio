import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Fundo: branco (primary) ou faixa cinza-clara (muted). */
export type SectionSurface = "primary" | "secondary" | "muted";

type SectionProps = {
  id?: string;
  /** @deprecated use `surface` */
  variant?: "default" | "muted" | "accent";
  surface?: SectionSurface;
  reveal?: boolean;
  className?: string;
  children: ReactNode;
};

const legacyToSurface: Record<
  NonNullable<SectionProps["variant"]>,
  SectionSurface
> = {
  default: "primary",
  muted: "secondary",
  accent: "secondary",
};

const surfaceClass: Record<SectionSurface, string> = {
  primary: "bg-surface-primary section-surface-primary",
  secondary: "bg-surface-secondary section-surface-secondary",
  muted: "section-surface-muted",
};

export function Section({
  id,
  variant = "default",
  surface: surfaceProp,
  reveal = true,
  className,
  children,
}: SectionProps) {
  const surface = surfaceProp ?? legacyToSurface[variant];

  return (
    <section
      id={id}
      data-reveal={reveal ? "1" : undefined}
      className={cn(
        "relative py-24 md:py-32",
        surface === "muted" && "section-dots",
        surfaceClass[surface],
        className,
      )}
    >
      <div className="relative z-1 mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid grid-cols-12 gap-x-4 gap-y-8 md:gap-x-6">
          {children}
        </div>
      </div>
    </section>
  );
}

export function SectionFull({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("col-span-12", className)}>{children}</div>;
}
