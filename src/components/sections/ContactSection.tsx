import { Code2, Link2, Mail } from "lucide-react";
import AnimatedContent from "@/components/AnimatedContent";
import BlurText from "@/components/BlurText";
import ScrollReveal from "@/components/ScrollReveal";
import { site } from "@/data/site";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { Section, SectionFull } from "@/components/layout/Section";

export function ContactSection() {
  return (
    <Section id="contato" surface="primary">
      <SectionFull>
        <div className="rounded-3xl border border-white/10 bg-black/40 p-8 md:p-14">
          <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
            Contato /
          </p>

          <h2 className="mt-4 max-w-3xl font-heading text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            <ScrollReveal enableBlur baseRotation={1} blurStrength={5}>
              Pronto para escalar seu próximo projeto?
            </ScrollReveal>
          </h2>

          <AnimatedContent distance={40} className="mt-6 max-w-xl">
            <BlurText
              text="Preencha o formulário ou envie um e-mail — primeira conversa sem compromisso."
              className="text-lg text-muted-foreground"
              delay={60}
              animateBy="words"
            />
          </AnimatedContent>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <form
              className="grid gap-4 lg:col-span-8 md:grid-cols-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="md:col-span-1">
                <label htmlFor="name" className="block text-sm text-foreground/90">
                  Nome
                </label>
                <input
                  id="name"
                  name="name"
                  placeholder="Seu nome"
                  className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/30 px-4 text-foreground outline-none ring-accent/30 transition focus:ring-2"
                />
              </div>
              <div className="md:col-span-1">
                <label htmlFor="email" className="block text-sm text-foreground/90">
                  E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu@email.com"
                  className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-black/30 px-4 text-foreground outline-none ring-accent/30 transition focus:ring-2"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="message" className="block text-sm text-foreground/90">
                  Mensagem
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Conte sobre seu projeto..."
                  className="mt-2 min-h-[140px] w-full rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-foreground outline-none ring-accent/30 transition focus:ring-2"
                />
              </div>
              <div className="md:col-span-2 flex flex-wrap items-center gap-4 pt-2">
                <InteractiveHoverButton
                  type="submit"
                  className="h-12 w-full border-accent/40 bg-accent/15 md:w-auto md:px-12"
                >
                  Enviar mensagem
                </InteractiveHoverButton>
                <p className="text-sm text-muted-foreground">
                  Ou envie direto para{" "}
                  <a className="text-accent underline-offset-4 hover:underline" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </p>
              </div>
            </form>

            <aside className="lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                  Disponível
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {site.location}. Respondo geralmente em até 24h.
                </p>

                <div className="mt-6 space-y-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-foreground/90 transition hover:border-accent/40"
                  >
                    <Mail className="h-4 w-4 text-accent" />
                    {site.email}
                  </a>
                  <a
                    href={site.social.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-foreground/90 transition hover:border-accent/40"
                  >
                    <Code2 className="h-4 w-4 text-accent" />
                    GitHub
                  </a>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-foreground/90 transition hover:border-accent/40"
                  >
                    <Link2 className="h-4 w-4 text-accent" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </aside>
          </div>

        </div>
      </SectionFull>
    </Section>
  );
}
