import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowRight } from "lucide-react";
import profilePhoto from "@/assets/Foto Perfil.jpeg";
import { heroDisplay, site } from "@/data/site";
import { Button } from "@/components/ui/button";
import { SectionDivider } from "@/components/layout/SectionDivider";

gsap.registerPlugin(useGSAP);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-copy > *", { y: 28, opacity: 0, duration: 0.7, stagger: 0.09 })
        .from(".hero-visual", { x: 40, opacity: 0, duration: 0.95, ease: "power2.out" }, "-=0.5")
        .from(".hero-scroll-hint", { opacity: 0, duration: 0.4 }, "-=0.2");

      gsap.to(".hero-scroll-hint", {
        y: 5,
        repeat: -1,
        yoyo: true,
        duration: 1.3,
        ease: "sine.inOut",
        delay: 1.6,
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative bg-background"
    >
      <div className="section-dots pointer-events-none absolute inset-0 opacity-25" aria-hidden />

      <div className="relative mx-auto grid min-h-[calc(100svh-5rem)] max-w-7xl items-center gap-12 px-5 py-24 md:min-h-[calc(100svh-6rem)] md:gap-14 md:px-8 md:py-28 lg:grid-cols-[1fr_0.92fr] lg:gap-16">
        {/* Texto */}
        <div className="hero-copy relative z-10 flex flex-col justify-center">
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-50" />
              <span className="relative size-2 rounded-full bg-cyan" />
            </span>
            <span className="text-xs text-muted-foreground">
              Disponível para novos projetos
            </span>
          </div>

          <h1 className="mt-6 font-heading text-[clamp(2.5rem,6vw,4rem)] font-semibold leading-[1.08] tracking-tight text-foreground">
            {site.name}
            <span className="mt-2 block text-[clamp(1.125rem,2.2vw,1.5rem)] font-normal text-cyan">
              {site.role}
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground md:text-lg">
            {heroDisplay.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              variant="accent"
              size="xl"
              onClick={() =>
                document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Iniciar projeto
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="bg-card"
              onClick={() =>
                document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Ver projetos
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <a
            href="#sobre"
            className="hero-scroll-hint mt-12 inline-flex w-fit items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Rolar para sobre"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <ArrowDown className="size-4" />
          </a>
        </div>

        {/* Foto */}
        <div className="hero-visual relative mx-auto w-full max-w-md lg:max-w-none lg:justify-self-end">
          <p
            className="pointer-events-none absolute -top-2 left-1/2 z-0 w-full -translate-x-1/2 select-none text-center font-heading text-[clamp(3rem,11vw,6.5rem)] font-bold uppercase leading-none tracking-tighter text-foreground/[0.06]"
            aria-hidden
          >
            {heroDisplay.nameLine}
          </p>

          <div className="relative z-10 pt-8">
            <div
              className="absolute inset-0 top-8 translate-x-3 translate-y-3 rounded-2xl border-2 border-cyan/35 bg-cyan/5"
              aria-hidden
            />
            <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_50px_-20px_rgba(15,23,42,0.15)]">
              <img
                src={profilePhoto}
                alt={`Foto de ${site.name}`}
                className="aspect-[4/5] w-full object-cover object-top"
                width={520}
                height={650}
                fetchPriority="high"
              />
            </div>

            <div className="absolute -bottom-3 left-4 z-20 rounded-lg border border-border bg-card px-3 py-2 shadow-sm md:left-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan">
                {heroDisplay.roleLeft}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {heroDisplay.roleRight}
              </p>
            </div>
          </div>
        </div>
      </div>

      <SectionDivider from="background" to="muted" variant="step" className="relative z-10" />
    </section>
  );
}
