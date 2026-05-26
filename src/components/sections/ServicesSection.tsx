import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Section, SectionFull } from "@/components/layout/Section";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { services } from "@/data/site";
import { cn } from "@/lib/utils";

const items = services.slice(0, 4);

export function ServicesSection() {
  const [active, setActive] = useState(0);

  return (
    <Section id="servicos" surface="primary">
      <SectionFull>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              label="(SERVICES)"
              title="Service expertise"
              description="Design, desenvolvimento e motion com coerência visual — do primeiro pixel até o deploy."
              className="mb-8"
            />

            <div className="flex flex-wrap items-center gap-4">
              <InteractiveHoverButton
                className="h-12 border-border/80 bg-white/5 px-7 text-sm backdrop-blur-sm"
                onClick={() =>
                  document.querySelector("#projetos")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Ver trabalhos
              </InteractiveHoverButton>
              <InteractiveHoverButton
                className="h-12 border-accent/40 bg-accent/15 px-7 text-sm"
                onClick={() =>
                  document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Fale comigo
              </InteractiveHoverButton>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-1">
              {items.map((service, index) => {
                const isActive = index === active;
                return (
                  <motion.button
                    key={service.title}
                    type="button"
                    onMouseEnter={() => setActive(index)}
                    onFocus={() => setActive(index)}
                    onClick={() => setActive(index)}
                    initial={false}
                    animate={{
                      backgroundColor: isActive
                        ? "rgba(9, 173, 175, 1)"
                        : "rgba(255, 255, 255, 0)",
                    }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className={cn(
                      "group w-full rounded-2xl border px-6 py-6 text-left transition-shadow",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
                      isActive
                        ? "border-white/10 text-black shadow-[0_30px_110px_rgba(9,173,175,0.22)]"
                        : "border-transparent hover:bg-white/5",
                    )}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div className="min-w-0">
                        <p
                          className={cn(
                            "font-heading text-2xl font-semibold uppercase tracking-tight md:text-3xl",
                            isActive ? "text-black" : "text-foreground",
                          )}
                        >
                          {service.title}
                        </p>
                        <p
                          className={cn(
                            "mt-2 max-w-xl text-sm leading-relaxed md:text-[0.95rem]",
                            isActive ? "text-black/80" : "text-muted-foreground",
                          )}
                        >
                          {service.description}
                        </p>
                      </div>

                      <span
                        className={cn(
                          "mt-1 inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-4 text-xs font-semibold uppercase tracking-wider transition",
                          isActive
                            ? "bg-white text-black"
                            : "bg-white/5 text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        Discover <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div
                      className={cn(
                        "mt-6 h-px w-full",
                        isActive ? "bg-black/20" : "bg-white/10",
                      )}
                    />
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </SectionFull>
    </Section>
  );
}
