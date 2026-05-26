import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";
import { headerNavLinks, navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(useGSAP);

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(headerRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.15,
      });
    },
    { scope: headerRef },
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        scrolled
          ? "border-b border-border bg-background/92 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto grid h-14 max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 md:h-[4.25rem] md:px-8">
        <a
          href="#inicio"
          className="flex items-center gap-2.5 justify-self-start"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-foreground font-mono text-xs font-bold text-background">
            {site.name.charAt(0)}
          </span>
          <span className="hidden text-sm font-medium tracking-tight text-foreground sm:inline">
            {site.name}
          </span>
        </a>

        <nav className="hidden items-center justify-center gap-8 md:flex">
          {headerNavLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center justify-self-end gap-2">
          <Button
            variant="outline"
            size="sm"
            className="hidden rounded-full border-foreground/20 bg-transparent px-5 md:inline-flex"
            onClick={() =>
              document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Fale comigo
          </Button>

          <button
            type="button"
            className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card/80 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav className="border-t border-border bg-background px-5 py-5 md:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-md px-2 py-2.5 text-base text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-3">
              <Button
                variant="accent"
                className="w-full rounded-full"
                onClick={() => {
                  setOpen(false);
                  document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Fale comigo
              </Button>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
