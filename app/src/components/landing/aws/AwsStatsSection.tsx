"use client";

import { Card } from "@/components/ui/Card";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";
import Link from "next/link";

export function AwsStatsSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();
  const projects = useAnimatedNumber(50, visible);
  const costReduction = useAnimatedNumber(40, visible);

  return (
    <section
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-secondary")}
    >
      <div className={landingLayout.section}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card
            className={cn("p-8", visible ? "reveal-visible" : "reveal-hidden")}
          >
            <p className={landingLayout.eyebrow}>Experiência</p>
            <p className="text-display-xl text-brand-600 mt-4 font-semibold">
              {projects}+
            </p>
            <p className="text-body-lg text-content-primary mt-2 font-medium">
              Projetos AWS entregues
            </p>
            <p className="text-body-md text-content-secondary mt-3">
              Migrações, modernizações e operação de workloads em produção para
              empresas de diversos setores.
            </p>
          </Card>

          <Card
            className={cn("p-8", visible ? "reveal-visible" : "reveal-hidden")}
          >
            <p className={landingLayout.eyebrow}>FinOps</p>
            <p className="text-display-xl text-brand-600 mt-4 font-semibold">
              {costReduction}%
            </p>
            <p className="text-body-lg text-content-primary mt-2 font-medium">
              Redução média de custos cloud
            </p>
            <p className="text-body-md text-content-secondary mt-3">
              Otimização contínua com rightsizing, reservas e eliminação de
              recursos ociosos.
            </p>
            <Link
              href="#contact"
              className="bg-brand-600 text-body-sm text-content-inverse hover:bg-brand-700 mt-6 inline-flex rounded-full px-4 py-2 font-semibold"
            >
              Solicitar assessment
            </Link>
          </Card>
        </div>
      </div>
    </section>
  );
}
