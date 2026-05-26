import AnimatedContent from "@/components/AnimatedContent";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Section, SectionFull } from "@/components/layout/Section";
import { about, site } from "@/data/site";

export function AboutSection() {
  return (
    <Section id="sobre" surface="muted">
      <SectionFull>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              label="Sobre /"
              title={about.title}
              description={`${site.name} · ${site.role}`}
              className="mb-0"
            />

            <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2.5">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {site.education}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-6">
              {about.paragraphs.map((paragraph, i) => (
                <AnimatedContent
                  key={i}
                  distance={32}
                  delay={i * 0.08}
                  threshold={0.12}
                >
                  <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                    {paragraph}
                  </p>
                </AnimatedContent>
              ))}
            </div>

            <AnimatedContent distance={28} delay={0.3} threshold={0.1} className="mt-10">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-accent">
                Foco de atuação
              </p>
              <ul className="flex flex-wrap gap-2">
                {about.focus.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/10 bg-black/30 px-4 py-2 text-sm text-foreground/90"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </AnimatedContent>
          </div>
        </div>
      </SectionFull>
    </Section>
  );
}
