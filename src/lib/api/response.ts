import { NextResponse } from "next/server";
import type { ApiFailure, ApiSuccess } from "@/types";

export function ok<T>(
  data: T,
  init?: ResponseInit & { meta?: Record<string, unknown> },
) {
  const body: ApiSuccess<T> = { ok: true, data, meta: init?.meta };
  return NextResponse.json(body, { status: init?.status ?? 200, headers: init?.headers });
}

export function fail(
  code: string,
  message: string,
  status = 400,
  details?: unknown,
) {
  const body: ApiFailure = { ok: false, error: { code, message, details } };
  return NextResponse.json(body, { status });
}

export function handleRouteError(error: unknown) {
  console.error(error);
  return fail(
    "INTERNAL_SERVER_ERROR",
    "Something went wrong while processing the request.",
    500,
  );
}
