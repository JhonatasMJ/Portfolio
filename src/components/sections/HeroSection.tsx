import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown } from "lucide-react";
import GradientBlinds from "@/components/GradientBlinds";
import { heroLines, site } from "@/data/site";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-label", { y: 20, opacity: 0, duration: 0.8 })
        .from(".hero-pre", { y: 24, opacity: 0, duration: 0.7 }, "-=0.4")
        .from(".hero-title-main", { y: 40, opacity: 0, duration: 0.9 }, "-=0.35")
        .from(".hero-title-sub", { y: 32, opacity: 0, duration: 0.85 }, "-=0.6")
        .from(".hero-desc", { y: 28, opacity: 0, duration: 0.8 }, "-=0.45")
        .from(".hero-cta", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.4")
        .from(".hero-scroll-hint", { y: 12, opacity: 0, duration: 0.6 }, "-=0.3");

      gsap.to(".hero-scroll-hint", {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: "sine.inOut",
        delay: 1.5,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-surface-primary pb-16 pt-28 md:pb-24 md:pt-32"
    >
      <div className="pointer-events-none absolute inset-0">
        <GradientBlinds
          className="h-full w-full opacity-45"
          gradientColors={["#020617", "#0f172a", "#134e4a", "#0c1222"]}
          angle={14}
          noise={0.2}
          blindCount={8}
          spotlightRadius={0.4}
          spotlightOpacity={0.65}
          mouseDampening={0.14}
          mixBlendMode="screen"
        />
        <div className="absolute -left-24 -top-24 h-[520px] w-[520px] rounded-full bg-accent/12 blur-[90px]" />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-background/45 to-background" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-8">
        <p className="hero-label mb-6 font-mono text-xs uppercase tracking-[0.4em] text-accent">
          {site.name} · {site.education}
        </p>

        <div className="max-w-5xl">
          <p className="hero-pre mb-2 text-sm uppercase tracking-[0.25em] text-muted-foreground md:text-base">
            {heroLines.pre}
          </p>
          <h1 className="hero-title-main font-heading text-[clamp(2.75rem,12vw,7.5rem)] font-bold uppercase leading-[0.9] tracking-tighter text-foreground">
            {heroLines.highlight}
          </h1>
          <h1 className="hero-title-sub font-heading text-[clamp(2.75rem,12vw,7.5rem)] font-bold uppercase leading-[0.9] tracking-tighter text-muted-foreground">
            {heroLines.post}
          </h1>
        </div>

        <p className="hero-desc mt-10 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
          Sou <span className="text-foreground">{site.name}</span> — {site.role}.
          Interfaces premium, código performático e experiências que vendem antes do
          primeiro contato.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <InteractiveHoverButton
            className="hero-cta h-12 border-accent/50 bg-accent/20 px-8 text-base"
            onClick={() =>
              document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Iniciar projeto
          </InteractiveHoverButton>
          <InteractiveHoverButton
            className="hero-cta h-12 border-border/80 bg-card/40 px-8 text-base backdrop-blur-sm"
            onClick={() =>
              document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Ver projetos
          </InteractiveHoverButton>
        </div>
      </div>

      <a
        href="#sobre"
        className="hero-scroll-hint relative z-10 mx-auto mt-16 flex flex-col items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
        aria-label="Rolar para sobre"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <ArrowDown className="h-4 w-4" />
      </a>
    </section>
  );
}
