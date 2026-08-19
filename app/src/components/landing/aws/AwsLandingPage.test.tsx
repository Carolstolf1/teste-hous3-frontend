import { render, screen } from "@testing-library/react";
import { AwsLandingPage } from "@/components/landing/aws/AwsLandingPage";

describe("AwsLandingPage", () => {
  it("renders AWS hero headline and CTA", () => {
    render(<AwsLandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /infraestrutura aws com previsibilidade e segurança/i,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getAllByRole("link", { name: /falar com especialista/i }).length,
    ).toBeGreaterThan(0);
  });

  it("renders core AWS landing sections", () => {
    render(<AwsLandingPage />);

    expect(
      screen.getByRole("heading", {
        name: /cloud de ponta a ponta, do estratégico ao operacional/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /da avaliação à operação, com entregas previsíveis/i,
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", {
        name: /cloud com método, métricas e entregas previsíveis/i,
      }),
    ).toBeInTheDocument();
  });
});
