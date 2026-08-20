import { describe, expect, it } from "vitest";

import { getHealthStatus } from "@/server/health/getHealthStatus";

describe("getHealthStatus", () => {
  it("returns a healthy status payload", () => {
    const status = getHealthStatus();

    expect(status.status).toBe("ok");
    expect(status.service).toBeTruthy();
    expect(status.environment).toBeTruthy();
    expect(() => new Date(status.timestamp)).not.toThrow();
  });
});
