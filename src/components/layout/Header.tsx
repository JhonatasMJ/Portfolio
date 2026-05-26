import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Menu, X } from "lucide-react";
import DecryptedText from "@/components/DecryptedText";
import { navLinks, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";

gsap.registerPlugin(useGSAP);

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useGSAP(
    () => {
      gsap.from(headerRef.current, {
        y: -24,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
      });
    },
    { scope: headerRef },
  );

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500",
        scrolled
          ? "border-border/60 bg-background/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#inicio" className="group flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card font-mono text-sm font-bold text-accent">
            {site.name.charAt(0)}
          </span>
          <span className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground sm:inline">
            <DecryptedText
              text={`${site.name} / ${site.role}`}
              animateOn="view"
              speed={40}
              className="text-foreground"
              encryptedClassName="text-muted-foreground"
            />
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <InteractiveHoverButton
            className="border-accent/30 bg-accent/10 text-sm"
            onClick={() =>
              document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Iniciar projeto
          </InteractiveHoverButton>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-border/60 bg-background/95 px-5 py-6 backdrop-blur-xl lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-lg text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <InteractiveHoverButton
                className="w-full border-accent/30 bg-accent/10"
                onClick={() => {
                  setOpen(false);
                  document.querySelector("#contato")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Iniciar projeto
              </InteractiveHoverButton>
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
