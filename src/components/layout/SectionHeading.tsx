import ScrollReveal from "@/components/ScrollReveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  label: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  label,
  title,
  description,
  className,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <p className="section-heading-label mb-3 font-mono text-xs uppercase tracking-[0.35em] text-accent">
        {label}
      </p>
      <h2 className="section-heading-title font-heading text-4xl font-semibold leading-[1.05] tracking-tight text-foreground md:text-5xl lg:text-6xl">
        <ScrollReveal
          containerClassName="inline"
          textClassName="text-current"
          enableBlur
          baseRotation={2}
          blurStrength={6}
        >
          {title}
        </ScrollReveal>
      </h2>
      {description ? (
        <p className="section-heading-desc mt-5 text-lg text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
