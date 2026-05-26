import { cn } from "@/lib/utils";

export type DividerVariant = "slant" | "slant-reverse" | "step" | "step-reverse";

type SurfaceTone = "background" | "muted";

type SectionDividerProps = {
  from?: SurfaceTone;
  to?: SurfaceTone;
  variant?: DividerVariant;
  className?: string;
};

const surfaceVar: Record<SurfaceTone, string> = {
  background: "var(--background)",
  muted: "var(--section-muted)",
};

const paths: Record<DividerVariant, string> = {
  /** Diagonal: sobe da esquerda para a direita */
  slant: "M0,128 L0,52 L1440,6 L1440,128 Z",
  "slant-reverse": "M0,128 L0,6 L1440,52 L1440,128 Z",
  /** Degrau geométrico (estilo da referência) */
  step: "M0,128 L0,72 L720,72 L1440,10 L1440,128 Z",
  "step-reverse": "M0,128 L0,10 L720,72 L1440,72 L1440,128 Z",
};

/** Transição geométrica entre seções — shapes sólidos, sem ondas. */
export function SectionDivider({
  from = "background",
  to = "background",
  variant = "slant",
  className,
}: SectionDividerProps) {
  const fromColor = surfaceVar[from];
  const toColor = surfaceVar[to];

  if (from === to) return null;

  return (
    <div
      className={cn("relative h-20 overflow-hidden md:h-28", className)}
      style={{ background: fromColor }}
      aria-hidden
    >
      <svg
        viewBox="0 0 1440 128"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 block h-full w-full"
      >
        <path fill={toColor} d={paths[variant]} />
      </svg>
    </div>
  );
}
