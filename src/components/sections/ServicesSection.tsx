import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Globe, PenTool, Smartphone, Zap, type LucideIcon } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Section, SectionFull } from "@/components/layout/Section";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

const serviceIcons: LucideIcon[] = [Smartphone, Globe, PenTool, Zap];

const CARD_GAP = 24;

export function ServicesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 8);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: "prev" | "next") => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("article");
    const step = (card?.offsetWidth ?? 400) + CARD_GAP;
    el.scrollBy({ left: direction === "next" ? step : -step, behavior: "smooth" });
    window.setTimeout(updateScrollState, 400);
  };

  return (
    <Section id="servicos" surface="primary">
      <SectionFull>
        <SectionHeading
          label="Serviços /"
          title="Expertise sob medida."
          description="Para startups e negócios digitais — do primeiro pixel ao deploy em produção."
          className="mb-12 md:mb-14"
        />

        <div className="relative">
          <div
            ref={scrollRef}
            onScroll={updateScrollState}
            className={cn(
              "flex gap-6 overflow-x-auto pb-4",
              "snap-x snap-mandatory scroll-smooth",
              "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            )}
          >
            {services.map((service, index) => {
              const Icon = serviceIcons[index] ?? Globe;
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -8, transition: { duration: 0.25 } }}
                  className={cn(
                    "flex w-[min(100%,340px)] shrink-0 snap-start flex-col",
                    "min-h-[300px] rounded-2xl border border-border bg-card p-8",
                    "shadow-sm transition-shadow hover:border-cyan/25 hover:shadow-md",
                    "md:w-[400px] md:min-h-[340px] md:p-9",
                    "lg:w-[440px] lg:min-h-[360px]",
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-heading text-4xl font-semibold tabular-nums text-muted-foreground/60 md:text-[2.75rem]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <Icon
                      className="size-9 shrink-0 text-cyan md:size-10"
                      strokeWidth={1.35}
                      aria-hidden
                    />
                  </div>

                  <h3 className="mt-12 font-heading text-2xl font-semibold leading-tight tracking-tight text-foreground md:mt-14 md:text-[1.65rem]">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              disabled={!canScrollLeft}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full border border-border bg-card",
                "text-foreground transition-colors hover:border-cyan/40 hover:text-cyan",
                "disabled:pointer-events-none disabled:opacity-35",
              )}
              aria-label="Serviço anterior"
            >
              <ChevronLeft className="size-5" strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              disabled={!canScrollRight}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-full bg-foreground text-background",
                "transition-transform hover:scale-105 disabled:pointer-events-none disabled:opacity-35",
              )}
              aria-label="Próximo serviço"
            >
              <ChevronRight className="size-5" strokeWidth={2} />
            </button>
          </div>
        </div>
      </SectionFull>
    </Section>
  );
}
