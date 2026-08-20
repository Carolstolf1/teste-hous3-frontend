"use client";

import { GlobeIcon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const benefits = [
  {
    title: "Integração à operação",
    description:
      "Departamento de alto rendimento conectado ao seu dia a dia e focado na estratégia e objetivos da empresa.",
  },
  {
    title: "Execução sem caixa preta",
    description:
      "Previsibilidade completa. Saiba quanto vai pagar e qual o roadmap desde o dia 1.",
  },
  {
    title: "A operação é sua e a tecnologia também",
    description:
      "Expertise e propriedade intelectual são sua propriedade, com código completo no seu repositório.",
  },
  {
    title: "Foco real em resultado",
    description:
      "Tecnologia visa valor e não backlog, com dados transparentes e soluções de impacto real.",
  },
];

export function BenefitsSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-secondary")}
    >
      <div className={landingLayout.section}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className={landingLayout.eyebrow}>Em breve</p>
            <h2 className={cn("mt-3", landingLayout.headingSection)}>
              Por que escolher a HOUS3
            </h2>
          </div>
          <div className="text-body-sm text-content-secondary flex items-center gap-6 font-semibold">
            <span className="inline-flex items-center gap-2">
              <GlobeIcon className="h-4 w-4" />6 países atendidos
            </span>
            <span>30+ clientes impactados</span>
          </div>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {benefits.map((benefit, index) => (
            <Card
              key={benefit.title}
              className={cn(
                "p-6",
                visible ? "reveal-visible" : "reveal-hidden",
              )}
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <h3 className="text-heading-md text-content-primary font-semibold">
                {benefit.title}
              </h3>
              <p className="text-body-md text-content-secondary mt-3">
                {benefit.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
