export type AppEnvironment = "development" | "test" | "production";

export function getAppEnvironment(): AppEnvironment {
  const nodeEnv = process.env.NODE_ENV;

  if (nodeEnv === "production") {
    return "production";
  }

  if (nodeEnv === "test") {
    return "test";
  }

  return "development";
}

export function getServiceName(): string {
  return process.env.NEXT_PUBLIC_APP_NAME ?? "hous3-aws-front-landing-page";
}
