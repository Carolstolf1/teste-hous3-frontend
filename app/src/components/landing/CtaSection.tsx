import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";
import Link from "next/link";

export function CtaSection() {
  return (
    <section
      id="contact"
      className={cn(
        landingLayout.sectionY,
        "bg-brand-600 text-content-inverse",
      )}
    >
      <div className={cn(landingLayout.section, "text-center")}>
        <h2 className="text-display-md font-semibold">
          Pronto para escalar sua operação com tecnologia e previsibilidade?
        </h2>
        <p className="text-body-lg text-brand-100 mx-auto mt-4 max-w-2xl">
          Converse com nossos especialistas e descubra como estruturar sua
          operação tecnológica com método, métricas e entregas previsíveis.
        </p>
        <Link
          href="mailto:contato@hous3.digital"
          className="bg-surface-primary text-body-sm text-brand-700 hover:bg-brand-50 mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-colors"
        >
          Falar com especialista
          <ArrowRightIcon className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-border-subtle bg-surface-primary border-t py-10">
      <div
        className={cn(
          landingLayout.section,
          "flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center",
        )}
      >
        <div>
          <p className="text-body-md text-content-primary font-semibold">
            HOUS3 Digital
          </p>
          <p className="text-body-sm text-content-muted mt-1">
            Strategic technology partner for your company
          </p>
        </div>
        <p className="text-body-sm text-content-muted">
          © {new Date().getFullYear()} HOUS3. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
