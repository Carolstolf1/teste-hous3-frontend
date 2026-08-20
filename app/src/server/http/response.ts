import type {
  ApiErrorResponse,
  ApiResponse,
  ApiSuccessResponse,
} from "@/types/api";

export function jsonSuccess<T>(data: T, init?: ResponseInit): Response {
  const body: ApiSuccessResponse<T> = { ok: true, data };
  return Response.json(body, { status: 200, ...init });
}

export function jsonError(
  code: string,
  message: string,
  status = 400,
  init?: ResponseInit,
): Response {
  const body: ApiErrorResponse = {
    ok: false,
    error: { code, message },
  };
  return Response.json(body, { status, ...init });
}

export function isApiSuccess<T>(
  response: ApiResponse<T>,
): response is ApiSuccessResponse<T> {
  return response.ok;
}
