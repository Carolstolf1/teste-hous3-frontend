import { AwsLandingPage } from "@/components/landing/aws/AwsLandingPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HOUS3 Digital | AWS Cloud Partner",
  description:
    "Migração, modernização e operação de workloads na AWS com arquitetura robusta, FinOps e monitoramento contínuo.",
};

export default function AwsPage() {
  return <AwsLandingPage />;
}
