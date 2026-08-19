"use client";

import { ShieldIcon, SparkIcon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const benefits = [
  {
    title: "Expertise certificada",
    description:
      "Time com experiência prática em ECS, EKS, serverless e arquiteturas multi-account na AWS.",
  },
  {
    title: "Redução de custos comprovada",
    description:
      "FinOps integrado à operação com rightsizing, reservas e alertas de anomalia de spend.",
  },
  {
    title: "Segurança desde o design",
    description:
      "Landing zones, IAM least-privilege, criptografia e monitoramento com GuardDuty e Config.",
  },
  {
    title: "Operação transparente",
    description:
      "Dashboards, SLOs e runbooks compartilhados — sem caixa preta na gestão do ambiente.",
  },
];

export function AwsBenefitsSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="benefits"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className={landingLayout.eyebrow}>Por que HOUS3 na AWS</p>
            <h2 className={cn("mt-3", landingLayout.headingSection)}>
              Cloud com método, métricas e entregas previsíveis
            </h2>
            <p className={cn("mt-4", landingLayout.subheading)}>
              Operamos ambientes AWS com a mesma cadência de squads que usamos
              em produto — ciclos semanais, QA e visibilidade total.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <div className="text-brand-600 flex items-center gap-2">
                <ShieldIcon className="h-5 w-5" />
                <span className="text-body-sm font-semibold">
                  Security-first
                </span>
              </div>
              <div className="text-brand-600 flex items-center gap-2">
                <SparkIcon className="h-5 w-5" />
                <span className="text-body-sm font-semibold">
                  AI-assisted ops
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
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
      </div>
    </section>
  );
}
