"use client";

import { LayersIcon, ShieldIcon, UsersIcon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const services = [
  {
    icon: UsersIcon,
    title: "Departamento de tecnologia",
    description:
      "Time multidisciplinar, nativo em inovação, focado em expansão operacional com estratégia, impacto e lucro.",
  },
  {
    icon: ShieldIcon,
    title: "Departamento de cibersegurança",
    description:
      "Engenheiros de segurança em suporte integral para análise, monitoramento e blindagem de vulnerabilidades.",
  },
  {
    icon: LayersIcon,
    title: "Squad as a Service",
    description:
      "Capacidade técnica qualificada com ciclos semanais, releases, QA e documentação com visibilidade total.",
  },
];

const tags = [
  "DOCUMENTATION",
  "DIGITAL ASSETS",
  "CIBERSEC",
  "AI NATIVE",
  "BACKEND",
  "FRONTEND",
  "UX",
  "UI",
  "DEVOPS",
];

export function ServicesSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="services"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <div className="max-w-2xl">
          <p className={landingLayout.eyebrow}>O que oferecemos</p>
          <h2 className={cn("mt-3", landingLayout.headingSection)}>
            Seu setor de tecnologia, do estratégico ao operacional
          </h2>
          <p className={cn("mt-4", landingLayout.subheading)}>
            Especialistas responsáveis por alavancar seu negócio de ponta a
            ponta.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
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
            {[...tags, ...tags].map((tag, index) => (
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
