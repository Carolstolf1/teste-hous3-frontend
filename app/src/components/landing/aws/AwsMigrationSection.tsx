"use client";

import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const steps = [
  {
    step: "01",
    title: "Assessment & discovery",
    description:
      "Mapeamos workloads, dependências e riscos em até duas semanas para definir a estratégia de migração.",
  },
  {
    step: "02",
    title: "Arquitetura & plano",
    description:
      "Desenhamos a landing zone AWS, estimativa de custos e roadmap com marcos e critérios de sucesso.",
  },
  {
    step: "03",
    title: "Build & migrate",
    description:
      "Executamos a migração em waves com testes, rollback plan e validação de performance em cada etapa.",
  },
  {
    step: "04",
    title: "Optimize & operate",
    description:
      "FinOps, observabilidade e operação contínua com ciclos semanais de melhoria e relatórios comparativos.",
  },
];

export function AwsMigrationSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="migration"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-secondary")}
    >
      <div className={landingLayout.section}>
        <div className="max-w-2xl">
          <p className={landingLayout.eyebrow}>Jornada de migração</p>
          <h2 className={cn("mt-3", landingLayout.headingSection)}>
            Da avaliação à operação, com entregas previsíveis
          </h2>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item, index) => (
            <Card
              key={item.step}
              className={cn(
                "p-6",
                visible ? "reveal-visible" : "reveal-hidden",
              )}
              style={{ animationDelay: `${index * 100}ms` }}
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
