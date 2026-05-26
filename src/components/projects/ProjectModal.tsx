import { ArrowUpRight, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

const Z_OVERLAY = 2147483000;
const Z_CONTENT = 2147483001;

type ProjectModalProps = {
  project: Project | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function ProjectModal({ project, open, onOpenChange }: ProjectModalProps) {
  const [activeImage, setActiveImage] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef(false);

  const images =
    project && project.gallery.length > 0
      ? project.gallery
      : project?.image
        ? [project.image]
        : [];

  useEffect(() => {
    setActiveImage(0);
  }, [project?.id]);

  useLayoutEffect(() => {
    if (!open || !project) return;
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    if (!panel) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    if (reduced) {
      gsap.set(panel, { scale: 1, opacity: 1 });
      if (overlay) gsap.set(overlay, { opacity: 1 });
      return;
    }

    // Radix monta o conteúdo no mesmo frame; garantindo que o GSAP pegue os nós já no DOM.
    const raf = requestAnimationFrame(() => {
      gsap.killTweensOf(panel);
      if (overlay) gsap.killTweensOf(overlay);

      gsap.set(panel, { scale: 0.86, opacity: 0, transformOrigin: "50% 50%" });
      if (overlay) gsap.set(overlay, { opacity: 0 });

      const tl = gsap.timeline();
      if (overlay)
        tl.to(overlay, { opacity: 1, duration: 0.28, ease: "power2.out" }, 0);
      tl.to(
        panel,
        { scale: 1, opacity: 1, duration: 0.52, ease: "power3.out" },
        0.03,
      );
    });

    return () => {
      cancelAnimationFrame(raf);
    };
  }, [open, project?.id]);

  const runCloseAnimation = (then: () => void) => {
    const panel = panelRef.current;
    const overlay = overlayRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    if (reduced || (!panel && !overlay)) {
      then();
      return;
    }

    const tl = gsap.timeline({ onComplete: then });
    if (panel) {
      tl.to(
        panel,
        { scale: 0.9, opacity: 0, duration: 0.38, ease: "power3.in" },
        0,
      );
    }
    if (overlay) {
      tl.to(overlay, { opacity: 0, duration: 0.32, ease: "power2.in" }, 0);
    }
  };

  const handleOpenChange = (next: boolean) => {
    if (next) {
      onOpenChange(true);
      return;
    }
    if (closingRef.current) return;
    closingRef.current = true;
    runCloseAnimation(() => {
      closingRef.current = false;
      onOpenChange(false);
    });
  };

  if (!project) return null;

  const bg = project.visualBg ?? "#1d4ed8";

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          ref={overlayRef}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
          style={{ zIndex: Z_OVERLAY }}
        />

        <Dialog.Content
          className="fixed top-1/2 left-1/2 max-h-[min(92vh,900px)] w-[min(1080px,calc(100vw-1.25rem))] -translate-x-1/2 -translate-y-1/2 border-0 bg-transparent p-0 shadow-none outline-none"
          style={{ zIndex: Z_CONTENT }}
          onOpenAutoFocus={(e) => e.preventDefault()}
        >
          <div
            ref={panelRef}
            className="flex max-h-[min(92vh,900px)] w-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-[#0a0a0c] shadow-[0_0_0_1px_rgba(255,255,255,0.04),0_28px_100px_rgba(0,0,0,0.75)] md:flex-row md:rounded-[28px]"
          >
            <div
              className="relative flex min-h-[320px] flex-1 flex-col items-center justify-center overflow-hidden px-6 py-10 md:min-h-0 md:w-[56%] md:max-w-[56%] md:py-14"
              style={{ backgroundColor: bg }}
            >
              <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/10 to-transparent" />
              <div
                className="relative w-full max-w-[520px]"
                style={{ perspective: "1200px" }}
              >
                <div
                  className="transform-gpu transition-transform duration-500"
                  style={{ transform: "rotateY(-8deg)" }}
                >
                  <img
                    src={images[activeImage] ?? project.image}
                    alt=""
                    className="w-full rounded-xl shadow-[0_40px_80px_rgba(0,0,0,0.45)] ring-1 ring-black/20"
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
                          ? "border-white ring-2 ring-white/50"
                          : "border-white/20 opacity-75 hover:opacity-100",
                      )}
                      aria-label={`Ver imagem ${i + 1}`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="relative flex flex-1 flex-col bg-[#0a0a0c] px-6 py-8 md:px-10 md:py-10 lg:max-w-[44%]">
              <Dialog.Close
                className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-foreground transition hover:border-accent/50 hover:bg-white/10"
                aria-label="Fechar"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>

              <p className="pr-12 font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.28em] text-accent md:text-[11px]">
                {project.caseLine}
              </p>

              <Dialog.Title className="mt-4 font-heading text-3xl font-bold uppercase leading-[1.05] tracking-tight text-foreground md:text-4xl lg:text-[2.35rem]">
                {project.title}
              </Dialog.Title>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/20 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <Dialog.Description className="mt-6 text-sm leading-relaxed text-muted-foreground md:text-base">
                {project.description}
              </Dialog.Description>

              <div className="mt-8 rounded-2xl border border-white/10 bg-white/4 p-5">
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
                  className="group flex w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-accent-foreground transition hover:brightness-110"
                  onClick={() => {
                    handleOpenChange(false);
                    setTimeout(() => {
                      document
                        .querySelector("#contato")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }, 400);
                  }}
                >
                  Acessar case
                  <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </button>
                <button
                  type="button"
                  className="text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground underline-offset-4 transition hover:text-accent hover:underline"
                  onClick={() => handleOpenChange(false)}
                >
                  Quero um resultado como este / contato
                </button>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
