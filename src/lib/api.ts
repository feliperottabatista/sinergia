import { NextResponse } from "next/server";
import { HttpError } from "./session";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export function fail(status: number, message: string) {
  return NextResponse.json({ error: message }, { status });
}

export function handleError(e: unknown) {
  if (e instanceof HttpError) {
    return fail(e.status, e.message);
  }
  console.error(e);
  return fail(500, e instanceof Error ? e.message : "Erro interno.");
}
