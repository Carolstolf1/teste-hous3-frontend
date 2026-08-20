import { getHealthStatus } from "@/server/health/getHealthStatus";
import { jsonSuccess } from "@/server/http/response";

export async function GET(): Promise<Response> {
  return jsonSuccess(getHealthStatus());
}
