"use client";

import { ShieldIcon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

const teams = [
  {
    name: "Blue Team",
    description: "Defesa e monitoramento contínuo",
  },
  {
    name: "Red Team",
    description: "Ataque simulado e pentest",
  },
];

export function CyberSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      id="security"
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Card
            className={cn(
              "p-6 sm:p-8",
              visible ? "reveal-visible" : "reveal-hidden",
            )}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {teams.map((team) => (
                <div
                  key={team.name}
                  className="bg-surface-accent rounded-xl p-5"
                >
                  <ShieldIcon className="text-brand-600 h-6 w-6" />
                  <h3 className="text-heading-md text-content-primary mt-3 font-semibold">
                    {team.name}
                  </h3>
                  <p className="text-body-md text-content-secondary mt-2">
                    {team.description}
                  </p>
                </div>
              ))}
            </div>
          </Card>

          <div>
            <Badge variant="accent">Segurança contínua</Badge>
            <h2 className={cn("mt-4", landingLayout.headingSection)}>
              Departamento de Cibersegurança
            </h2>
            <p className={cn("mt-4", landingLayout.subheading)}>
              Ciclos programados de teste com escopo atualizado conforme a
              evolução do ambiente da empresa.
            </p>
            <div className="mt-8 space-y-4">
              <p className="text-body-md text-content-secondary">
                <strong className="text-content-primary">Para quem é?</strong>{" "}
                Operações em crescimento contínuo com novos sistemas,
                integrações e funcionalidades entregues regularmente.
              </p>
              <p className="text-body-md text-content-secondary">
                <strong className="text-content-primary">Como funciona?</strong>{" "}
                Cada rodada gera relatório comparativo para priorizar correções
                com base em risco real.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
