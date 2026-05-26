import type { Project } from "@/data/site";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  onClick: () => void;
  className?: string;
};

export function ProjectCard({ project, onClick, className }: ProjectCardProps) {
  const previewTags = project.tags.slice(0, 2);

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/50 bg-[#0c0c0f] text-left shadow-[0_0_0_1px_rgba(255,255,255,0.04)] transition duration-300 hover:border-accent/35 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5)]",
        className,
      )}
    >
      <div className="relative aspect-16/10 overflow-hidden bg-muted">
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
          <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent">
            {project.caseLine}
          </p>
          <h3 className="mt-1.5 font-heading text-xl font-bold uppercase leading-tight tracking-tight text-white md:text-2xl">
            {project.title}
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {previewTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/25 bg-black/30 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-white/90 backdrop-blur-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>
        <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
          Ver case completo →
        </span>
      </div>
    </button>
  );
}
