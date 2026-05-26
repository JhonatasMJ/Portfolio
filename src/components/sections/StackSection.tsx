import LogoLoop from "@/components/LogoLoop";
import { stackLogos } from "@/data/site";

export function StackSection() {
  const logos = stackLogos.map((name) => ({
    node: (
      <span className="font-mono text-sm uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-accent">
        {name}
      </span>
    ),
    title: name,
  }));

  return (
    <section className="relative z-1 bg-section-muted py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-8 text-center font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground">
          Stack & ferramentas
        </p>
        <LogoLoop
          logos={logos}
          speed={80}
          direction="left"
          logoHeight={28}
          gap={48}
          pauseOnHover
          fadeOut={false}
          ariaLabel="Tecnologias utilizadas"
        />
      </div>
    </section>
  );
}
