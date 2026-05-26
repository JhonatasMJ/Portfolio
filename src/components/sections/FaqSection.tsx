import { ChevronDown } from "lucide-react";
import { Accordion } from "radix-ui";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Section, SectionFull } from "@/components/layout/Section";
import { faq } from "@/data/site";
import { cn } from "@/lib/utils";

export function FaqSection() {
  return (
    <Section id="faq" surface="muted">
      <SectionFull>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              label="FAQ /"
              title="Clareza absoluta."
              description="Respostas diretas — sem jargão de agência."
              className="mb-6"
            />
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Se você quer algo premium, a diferença está no método: design, código e
              entrega andando juntos.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Accordion.Root
              type="single"
              collapsible
              defaultValue="item-0"
              className="overflow-hidden rounded-3xl border border-white/10 bg-black/35 p-2 backdrop-blur-sm md:p-3"
            >
              {faq.map((item, index) => (
                <Accordion.Item
                  key={item.q}
                  value={`item-${index}`}
                  className="border-b border-white/10 last:border-b-0"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex w-full items-start justify-between gap-5 px-4 py-5 text-left md:px-5 [&[data-state=open]>span]:border-accent/30 [&[data-state=open]>span]:bg-accent/10">
                      <span className="font-heading text-base font-semibold text-foreground md:text-lg">
                        {item.q}
                      </span>
                      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 transition">
                        <ChevronDown className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-data-[state=open]:rotate-180 group-data-[state=open]:text-accent" />
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content
                    className={cn(
                      "overflow-hidden px-4 pb-5 md:px-5",
                      "data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
                    )}
                  >
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.a}
                    </p>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </SectionFull>
    </Section>
  );
}
