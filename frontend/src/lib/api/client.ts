import type { ApiErrorBody, FieldError } from "@/types/common";

// The browser always uses the public URL. The Next.js server can be given a different
// address with API_INTERNAL_URL (in Docker it reaches the backend by its service name).
const API_URL =
  (typeof window === "undefined" ? process.env.API_INTERNAL_URL : undefined) ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8080/api";

// Thrown for every failed request, so pages and forms can show the backend's message
export class ApiError extends Error {
  readonly status: number;
  readonly fieldErrors: FieldError[];

  constructor(status: number, message: string, fieldErrors: FieldError[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

type QueryValue = string | number | boolean | string[] | undefined;

// Builds "?a=1&colors=Black,White", skipping empty values
export function toQueryString(params: Record<string, QueryValue>): string {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === "") continue;
    if (Array.isArray(value)) {
      if (value.length > 0) query.set(key, value.join(","));
    } else {
      query.set(key, String(value));
    }
  }
  const text = query.toString();
  return text ? `?${text}` : "";
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers: { "Content-Type": "application/json", ...init.headers },
      // Shop data changes (new reviews, cart updates), so it is never cached
      cache: "no-store",
    });
  } catch (error) {
    // fetch throws a TypeError when the server cannot be reached.
    // Anything else (such as Next.js's own rendering signals) is passed on unchanged.
    if (error instanceof TypeError) {
      throw new ApiError(0, "Could not reach the server. Please try again later.");
    }
    throw error;
  }

  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    throw new ApiError(
      response.status,
      body?.message ?? `Request failed with status ${response.status}`,
      body?.fieldErrors,
    );
  }

  return (await response.json()) as T;
}
