"use client";

import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";
import { landingLayout } from "@/lib/landingLayout";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#journey", label: "Jornada" },
  { href: "#services", label: "Serviços" },
  { href: "#squads", label: "Squads" },
  { href: "#security", label: "Cibersegurança" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-border-subtle bg-surface-primary/90 backdrop-blur-md"
          : "border-transparent bg-transparent",
      )}
    >
      <div
        className={cn(
          landingLayout.section,
          "flex h-16 items-center justify-between gap-4",
        )}
      >
        <Link href="/" className="flex items-center gap-2">
          <span className="bg-brand-600 text-content-inverse flex h-9 w-9 items-center justify-center rounded-lg text-sm font-bold">
            H3
          </span>
          <span className="text-body-md text-content-primary font-semibold">
            HOUS3
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-body-sm text-content-secondary hover:text-brand-600 font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="#contact"
          className="bg-brand-600 text-body-sm text-content-inverse hover:bg-brand-700 inline-flex items-center rounded-full px-4 py-2 font-semibold transition-colors"
        >
          Falar com especialista
        </Link>
      </div>
    </header>
  );
}

export function Hero() {
  return (
    <section className="bg-surface-secondary relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(47,116,255,0.12),transparent_55%)]" />
      <div
        className={cn(
          landingLayout.section,
          "relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center",
        )}
      >
        <div className="animate-fade-up space-y-6">
          <Badge variant="accent">Beyond just software</Badge>
          <h1 className={landingLayout.headingDisplay}>
            Tecnologia que vira resultado com previsibilidade
          </h1>
          <p className={landingLayout.subheading}>
            Desenvolvemos soluções de infraestrutura, tecnologia, segurança,
            consultoria e estratégia de produtos digitais com alinhamento total
            aos objetivos do negócio.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="#contact"
              className="bg-brand-600 text-body-sm text-content-inverse hover:bg-brand-700 inline-flex items-center rounded-full px-5 py-3 font-semibold transition-colors"
            >
              Agendar conversa
            </Link>
            <Link
              href="#services"
              className="border-border-strong bg-surface-primary text-body-sm text-content-primary hover:border-brand-300 inline-flex items-center rounded-full border px-5 py-3 font-semibold transition-colors"
            >
              Conhecer serviços
            </Link>
          </div>
        </div>

        <div className="animate-fade-in border-border-subtle bg-surface-primary shadow-card rounded-2xl border p-6">
          <p className={landingLayout.eyebrow}>Tecnologia e estratégia</p>
          <h2 className="text-heading-lg text-content-primary mt-3 font-semibold">
            Estrutura operacional flexível, crescimento previsível e você no
            controle da tecnologia
          </h2>
          <p className="text-body-md text-content-secondary mt-4">
            Uma operação orientada por método, métricas e priorização para
            acelerar entregas sem perder qualidade.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {["Método", "Métricas", "Priorização", "Visibilidade"].map(
              (item) => (
                <div
                  key={item}
                  className="bg-surface-accent text-body-sm text-brand-700 rounded-lg px-4 py-3 font-medium"
                >
                  {item}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
