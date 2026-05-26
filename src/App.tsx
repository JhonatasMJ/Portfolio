import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { SectionDivider } from "@/components/layout/SectionDivider";
import { PageDecor } from "@/components/layout/PageDecor";
import { StackSection } from "@/components/sections/StackSection";
import { site } from "@/data/site";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const introOverlayRef = useRef<HTMLDivElement>(null);
  const introContentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let lenis: Lenis | null = null;
    let lenisRaf: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
      });

      lenis.on("scroll", ScrollTrigger.update);

      lenisRaf = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisRaf);
      gsap.ticker.lagSmoothing(0);
    }

    const t = setTimeout(() => ScrollTrigger.refresh(), 150);

    if (prefersReduced) {
      gsap.globalTimeline.timeScale(0.001);
      ScrollTrigger.getAll().forEach((st) => st.disable());
    }

    // Intro: só overlay — não esconde navbar/hero por baixo.
    let revertIntro: (() => void) | undefined;
    if (!prefersReduced) {
      const ctx = gsap.context(() => {
        const overlay = introOverlayRef.current;
        const overlayContent = introContentRef.current;

        if (overlay) {
          gsap.set(overlay, { display: "block", autoAlpha: 1, yPercent: 0 });
        }
        if (overlayContent) {
          gsap.set(overlayContent.children, { y: 24, opacity: 0 });
        }

        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (overlayContent) {
          tl.to(overlayContent.children, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.2,
          });
        }
        tl.to({}, { duration: 1.8 });
        if (overlay) {
          tl.to(overlay, {
            yPercent: -100,
            duration: 1.4,
            ease: "power4.inOut",
          }).set(overlay, { display: "none" });
        }
      });
      revertIntro = () => ctx.revert();
    }

    const onSkip = () => {
      gsap.set(introOverlayRef.current, { autoAlpha: 0, display: "none" });
    };
    window.addEventListener("pointerdown", onSkip, { once: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("pointerdown", onSkip);
      if (lenisRaf) gsap.ticker.remove(lenisRaf);
      lenis?.destroy();
      revertIntro?.();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased">
      <PageDecor />
      <div
        ref={introOverlayRef}
        className="pointer-events-none fixed inset-0 z-130 hidden bg-background"
        aria-hidden
      >
        <div className="absolute inset-0 grid place-items-center px-6">
          <div ref={introContentRef} className="max-w-3xl text-center text-foreground">
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
              Abrindo portfólio
            </p>
            <p className="mt-4 font-heading text-5xl font-bold uppercase tracking-tight md:text-7xl">
              {site.name}
            </p>
            <p className="mt-3 text-sm text-muted-foreground md:text-base">
              {site.role}
            </p>
          </div>
        </div>
      </div>

      <ScrollProgress />
      <CustomCursor />
      <Header />
      <main className="relative z-1">
        <HeroSection />
        <StackSection />
        <SectionDivider from="muted" to="background" variant="slant" />
        <AboutSection />
        <SectionDivider from="background" to="muted" variant="slant" />
        <ProjectsSection />
        <SectionDivider from="muted" to="background" variant="step-reverse" />
        <ServicesSection />
        <SectionDivider from="background" to="muted" variant="slant-reverse" />
        <FaqSection />
        <SectionDivider from="muted" to="background" variant="step" />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
