import { getAppEnvironment, getServiceName } from "@/server/config/env";
import type { HealthStatus } from "@/types/api";

export function getHealthStatus(): HealthStatus {
  return {
    status: "ok",
    service: getServiceName(),
    timestamp: new Date().toISOString(),
    environment: getAppEnvironment(),
  };
}
