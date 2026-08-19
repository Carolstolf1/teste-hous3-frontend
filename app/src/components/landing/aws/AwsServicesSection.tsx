"use client";

import {
  CloudIcon,
  DatabaseIcon,
  GaugeIcon,
  ServerIcon,
  ShieldIcon,
} from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const services = [
  {
    icon: CloudIcon,
    title: "Migração cloud",
    description:
      "Assessment, plano de migração e execução com mínimo downtime e rollback seguro.",
  },
  {
    icon: ServerIcon,
    title: "DevOps & containers",
    description:
      "ECS, EKS, pipelines CI/CD e infraestrutura como código com Terraform e CloudFormation.",
  },
  {
    icon: ShieldIcon,
    title: "Segurança AWS",
    description:
      "IAM, WAF, GuardDuty e hardening contínuo com ciclos de pentest e compliance.",
  },
  {
    icon: GaugeIcon,
    title: "FinOps & otimização",
    description:
      "Redução de custos com rightsizing, reserved instances e monitoramento de spend.",
  },
  {
    icon: DatabaseIcon,
    title: "Dados & analytics",
    description:
      "RDS, DynamoDB, S3 e pipelines de dados com alta disponibilidade e backup.",
  },
  {
    icon: CloudIcon,
    title: "Operação gerenciada",
    description:
      "Monitoramento 24/7, incident response e SLOs com runbooks e alertas proativos.",
  },
];

const awsTags = [
  "ECS",
  "EKS",
  "LAMBDA",
  "RDS",
  "S3",
  "CLOUDFRONT",
  "ROUTE53",
  "IAM",
  "TERRAFORM",
  "CLOUDWATCH",
];

export function AwsServicesSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <div className="max-w-2xl">
          <p className={landingLayout.eyebrow}>Serviços AWS</p>
          <h2 className={cn("mt-3", landingLayout.headingSection)}>
            Cloud de ponta a ponta, do estratégico ao operacional
          </h2>
          <p className={cn("mt-4", landingLayout.subheading)}>
            Especialistas em arquitetura, migração e operação de ambientes AWS
            para empresas em crescimento.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className={cn(
                  "p-6",
                  visible ? "reveal-visible" : "reveal-hidden",
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="bg-brand-50 text-brand-600 inline-flex h-11 w-11 items-center justify-center rounded-lg">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="text-heading-md text-content-primary mt-4 font-semibold">
                  {service.title}
                </h3>
                <p className="text-body-md text-content-secondary mt-3">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="border-border-subtle bg-surface-secondary mt-12 overflow-hidden rounded-xl border py-4">
          <div className="animate-marquee flex w-max gap-4 px-4">
            {[...awsTags, ...awsTags].map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="border-border-subtle bg-surface-primary text-label-sm text-content-secondary rounded-full border px-4 py-2 font-semibold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
