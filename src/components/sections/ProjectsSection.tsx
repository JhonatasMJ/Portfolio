import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Section, SectionFull } from "@/components/layout/Section";
import type { Project } from "@/data/site";
import { projects } from "@/data/site";
import { ProjectExpanded } from "@/components/projects/ProjectExpanded";
import { cn } from "@/lib/utils";

export function ProjectsSection() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(null);
    }
    if (active) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <Section id="projetos" surface="muted">
      <SectionFull>
        <SectionHeading
          label="Portfólio /"
          title="Impacto."
          description="Cards premium com expansão (grow) e case completo."
        />

        <div className="col-span-12 mt-6">
          <AnimatePresence>
            {active ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-120 bg-black/70 backdrop-blur-sm"
              />
            ) : null}
          </AnimatePresence>

          <AnimatePresence>
            {active ? (
              <div className="fixed inset-0 z-121 grid place-items-center px-4">
                <motion.div
                  layoutId={`card-${active.id}-${id}`}
                  ref={ref}
                  className="w-full max-w-[1080px]"
                >
                  <ProjectExpanded project={active} onClose={() => setActive(null)} />
                </motion.div>
              </div>
            ) : null}
          </AnimatePresence>

          {/* Grid editorial (como a referência) */}
          <div className="grid gap-6 lg:grid-cols-12">
            {projects.slice(0, 4).map((project, idx) => {
              const area =
                idx === 0
                  ? "lg:col-span-6 lg:row-span-1"
                  : idx === 1
                    ? "lg:col-span-6 lg:row-span-1"
                    : idx === 2
                      ? "lg:col-span-7"
                      : "lg:col-span-5";

              const year = idx === 0 ? "2022" : idx === 1 ? "2023" : idx === 2 ? "2023" : "2024";

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  layoutId={`card-${project.id}-${id}`}
                  onClick={() => setActive(project)}
                  className={cn(
                    "group relative overflow-hidden rounded-3xl border border-black/15 bg-black/25 text-left shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition hover:shadow-[0_30px_90px_rgba(0,0,0,0.55)]",
                    area,
                  )}
                >
                  <div className="absolute inset-0">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-black/10" />
                  </div>

                  <div className="relative flex min-h-[260px] flex-col justify-between p-6 md:min-h-[300px] md:p-8">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/80">
                        (FEATURED WORK)
                      </p>
                      <h3 className="mt-3 font-heading text-2xl font-bold uppercase tracking-tight text-white md:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm text-white/80">
                        {project.caseLine}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs text-white/70">• {year}</span>
                      <span className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
                        Abrir →
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </SectionFull>
    </Section>
  );
}
