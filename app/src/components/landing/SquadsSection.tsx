"use client";

import { SparkIcon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const squadRoles = [
  "Designer de Produto",
  "Arquiteto de Soluções",
  "Líder da Squad",
  "Engenheiros",
];

const squadTabs = ["Squad Starter", "Squad Compartilhado", "Squad Dedicado"];

export function SquadsSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="squads"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-secondary")}
    >
      <div className={landingLayout.section}>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className={landingLayout.eyebrow}>Squad as a Service</p>
            <h2 className={cn("mt-3", landingLayout.headingSection)}>
              Departamento de tecnologia
            </h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {squadTabs.map((tab, index) => (
                <Badge key={tab} variant={index === 0 ? "accent" : "default"}>
                  {tab}
                </Badge>
              ))}
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <h3 className="text-body-sm text-content-muted font-semibold tracking-wide uppercase">
                  Para quem é?
                </h3>
                <p className="text-body-md text-content-secondary mt-2">
                  Para empresas em crescimento que precisam de capacidade
                  técnica qualificada sem o compromisso de um time exclusivo.
                </p>
              </div>
              <div>
                <h3 className="text-body-sm text-content-muted font-semibold tracking-wide uppercase">
                  Como funciona?
                </h3>
                <p className="text-body-md text-content-secondary mt-2">
                  Operação organizada em ciclos semanais com diagnóstico de
                  prioridades, execução estruturada e ajustes em tempo real.
                </p>
              </div>
            </div>
          </div>

          <Card
            className={cn(
              "p-6 sm:p-8",
              visible ? "reveal-visible" : "reveal-hidden",
            )}
          >
            <div className="text-brand-600 flex items-center gap-2">
              <SparkIcon className="h-5 w-5" />
              <span className="text-label-sm font-semibold">AI Agents</span>
            </div>
            <p className="text-body-sm text-content-secondary mt-2">
              Integrados ao discovery, delivery e business
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {squadRoles.map((role) => (
                <div
                  key={role}
                  className="border-border-subtle bg-surface-secondary rounded-lg border px-4 py-3"
                >
                  <p className="text-body-sm text-content-primary font-semibold">
                    {role}
                  </p>
                  <p className="text-body-sm text-content-muted mt-1">AI</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
