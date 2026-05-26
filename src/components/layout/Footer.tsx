import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/40 bg-surface-primary">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <p className="font-heading text-2xl font-semibold tracking-tight text-foreground">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 max-w-sm text-sm text-muted-foreground">
            {site.tagline}
          </p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-muted-foreground md:text-right">
          <a href={`mailto:${site.email}`} className="hover:text-accent">
            {site.email}
          </a>
          <p>{site.location}</p>
          <p className="font-mono text-[10px] uppercase tracking-widest">
            © {year} — Todos os direitos reservados
          </p>
        </div>
      </div>
    </footer>
  );
}
