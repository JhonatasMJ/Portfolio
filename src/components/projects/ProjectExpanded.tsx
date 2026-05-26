import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

type ProjectExpandedProps = {
  project: Project;
  onClose: () => void;
};

export function ProjectExpanded({ project, onClose }: ProjectExpandedProps) {
  const [activeImage, setActiveImage] = useState(0);

  const images = useMemo(
    () => (project.gallery?.length ? project.gallery : [project.image]),
    [project.gallery, project.image],
  );

  useEffect(() => {
    setActiveImage(0);
  }, [project.id]);

  const bg = project.visualBg ?? "#1d4ed8";

  return (
    <div className="flex max-h-[min(92vh,900px)] w-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xl md:flex-row">
      <div
        className="relative flex min-h-[320px] flex-1 flex-col items-center justify-center overflow-hidden px-6 py-10 md:min-h-0 md:w-[56%] md:max-w-[56%] md:py-14"
        style={{ backgroundColor: bg }}
      >
        <div className="relative w-full max-w-[520px]" style={{ perspective: "1200px" }}>
          <div
            className="transform-gpu transition-transform duration-500"
            style={{ transform: "rotateY(-8deg)" }}
          >
            <img
              src={images[activeImage] ?? project.image}
              alt=""
              className="w-full rounded-xl shadow-lg ring-1 ring-border"
            />
          </div>
        </div>

        {images.length > 1 ? (
          <div className="mt-7 flex w-full max-w-[560px] justify-center gap-2 overflow-x-auto px-2">
            {images.map((src, i) => (
              <button
                key={`${src}-${i}`}
                type="button"
                onClick={() => setActiveImage(i)}
                className={cn(
                  "h-14 w-20 shrink-0 overflow-hidden rounded-lg border transition",
                  i === activeImage
                    ? "border-background ring-2 ring-background/80"
                    : "border-background/40 opacity-75 hover:opacity-100",
                )}
                aria-label={`Ver imagem ${i + 1}`}
              >
                <img src={src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="relative flex flex-1 flex-col bg-card px-6 py-8 md:px-10 md:py-10 lg:max-w-[44%]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-foreground transition hover:border-foreground/30 hover:bg-muted/80"
          aria-label="Fechar"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="pr-12 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.28em] text-accent md:text-[11px]">
          {project.caseLine}
        </p>

        <h3 className="mt-4 font-heading text-3xl font-bold uppercase leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-[2.35rem]">
          {project.title}
        </h3>

        <ul className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>

        <p className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
          {project.description}
        </p>

        <div className="mt-8 rounded-2xl border border-border bg-muted/50 p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent">
            Resultado de negócio
          </p>
          <p className="mt-2 font-heading text-xl font-semibold text-foreground md:text-2xl">
            {project.result}
          </p>
        </div>

        <div className="mt-auto flex flex-col gap-4 pt-10">
          <button
            type="button"
            className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition hover:bg-accent/90"
            onClick={() => {
              onClose();
              setTimeout(() => {
                document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
              }, 350);
            }}
          >
            Acessar case
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
          <button
            type="button"
            className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground underline-offset-4 transition hover:text-accent hover:underline"
            onClick={onClose}
          >
            Quero um resultado como este / contato
          </button>
        </div>
      </div>
    </div>
  );
}

