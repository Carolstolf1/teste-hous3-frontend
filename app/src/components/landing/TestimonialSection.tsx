"use client";

import { Card } from "@/components/ui/Card";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";

export function TestimonialSection() {
  const [ref, visible] = useInViewOnce<HTMLElement>();

  return (
    <section
      ref={ref}
      className={cn(landingLayout.sectionY, "bg-surface-primary")}
    >
      <div className={landingLayout.section}>
        <Card
          className={cn(
            "mx-auto max-w-4xl p-8 text-center sm:p-10",
            visible ? "reveal-visible" : "reveal-hidden",
          )}
        >
          <blockquote className="text-display-md text-content-primary font-medium">
            “Entre todas experiências com empresas de tecnologia, eles com
            certeza foram a melhor.”
          </blockquote>
          <footer className="mt-6">
            <p className="text-body-md text-content-primary font-semibold">
              CEO
            </p>
            <p className="text-body-sm text-content-muted">RISE FINANCE</p>
          </footer>
        </Card>
      </div>
    </section>
  );
}
