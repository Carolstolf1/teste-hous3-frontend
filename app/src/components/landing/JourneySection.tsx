"use client";

import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const steps = [
  {
    step: "01",
    title: "Mapeamento completo do negócio",
    description:
      "Em menos de duas semanas diagnosticamos tudo que trava seu crescimento com nosso time operando integrado à sua rotina.",
  },
  {
    step: "02",
    title: "Performance máxima",
    description:
      "A partir da segunda semana você passa a ter acesso aos primeiros resultados do nosso time atuante.",
  },
  {
    step: "03",
    title: "Resultados reais no primeiro mês",
    description:
      "Com apresentações em ciclos você acompanha tudo em tempo real, toma decisões e avalia a evolução.",
  },
];

export function JourneySection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="journey"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-secondary")}
    >
      <div className={landingLayout.section}>
        <div className="max-w-2xl">
          <p className={landingLayout.eyebrow}>Início rápido</p>
          <h2 className={cn("mt-3", landingLayout.headingSection)}>
            Integração rápida para gerar valor desde o início
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {steps.map((item, index) => (
            <Card
              key={item.step}
              className={cn(
                "p-6",
                visible ? "reveal-visible" : "reveal-hidden",
              )}
              style={{ animationDelay: `${index * 120}ms` }}
            >
              <span className="text-label-sm text-brand-600 font-semibold">
                {item.step}
              </span>
              <h3 className="text-heading-md text-content-primary mt-3 font-semibold">
                {item.title}
              </h3>
              <p className="text-body-md text-content-secondary mt-3">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
