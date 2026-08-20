import { render, screen } from "@testing-library/react";
import { LandingPage } from "@/components/landing/LandingPage";

describe("LandingPage", () => {
  it("renders primary hero headline and CTA", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /tecnologia que vira resultado com previsibilidade/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("link", { name: /falar com especialista/i }).length,
    ).toBeGreaterThan(0);
  });

  it("renders core landing sections", () => {
    render(<LandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /integração rápida para gerar valor desde o início/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /seu setor de tecnologia, do estratégico ao operacional/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getAllByRole("heading", {
        name: /departamento de cibersegurança/i,
      }).length,
    ).toBeGreaterThan(0);
  });
});
