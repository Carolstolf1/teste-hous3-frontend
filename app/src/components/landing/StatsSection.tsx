"use client";

import { Card } from "@/components/ui/Card";
import { useAnimatedNumber } from "@/hooks/useAnimatedNumber";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";
import Link from "next/link";

export function StatsSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();
  const transactions = useAnimatedNumber(500, visible);
  const roi = useAnimatedNumber(35, visible);

  return (
    <section
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <div className="grid gap-6 lg:grid-cols-2">
          <Card
            className={cn("p-8", visible ? "reveal-visible" : "reveal-hidden")}
          >
            <p className={landingLayout.eyebrow}>Impacto</p>
            <p className="text-display-xl text-brand-600 mt-4 font-semibold">
              {transactions}M+
            </p>
            <p className="text-body-lg text-content-primary mt-2 font-medium">
              De reais em transações processadas
            </p>
            <p className="text-body-md text-content-secondary mt-3">
              Em plataformas, produtos e jornadas digitais que desenhamos e
              construímos.
            </p>
          </Card>

          <Card
            className={cn("p-8", visible ? "reveal-visible" : "reveal-hidden")}
          >
            <p className={landingLayout.eyebrow}>Eficiência</p>
            <p className="text-display-xl text-brand-600 mt-4 font-semibold">
              {roi}%
            </p>
            <p className="text-body-lg text-content-primary mt-2 font-medium">
              De ROI médio alcançado
            </p>
            <p className="text-body-md text-content-secondary mt-3">
              Empresas que nos contratam alcançam eficiência financeira com
              redução de custos e segurança.
            </p>
            <Link
              href="#contact"
              className="bg-brand-600 text-body-sm text-content-inverse hover:bg-brand-700 mt-6 inline-flex rounded-full px-4 py-2 font-semibold"
            >
              Calcular meu ROI
            </Link>
          </Card>
        </div>
      </div>
    </section>
  );
}
