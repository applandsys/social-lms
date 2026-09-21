import { API_BASE_URL } from "@/lib/config/env";

export class ApiError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface RequestOptions {
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

const buildUrl = (path: string): string =>
  `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/**
 * Thin fetch wrapper. Every request in the admin panel goes through here so the
 * origin, credentials and error shape are decided in one place.
 */
export async function apiGet<T>(path: string, options: RequestOptions = {}): Promise<T> {
  let response: Response;

  try {
    response = await fetch(buildUrl(path), {
      method: "GET",
      credentials: "include",
      headers: { Accept: "application/json", ...options.headers },
      signal: options.signal,
    });
  } catch (cause) {
    if (cause instanceof DOMException && cause.name === "AbortError") throw cause;
    throw new ApiError(0, "Could not reach the API.");
  }

  if (!response.ok) {
    throw new ApiError(response.status, `Request to ${path} failed (${response.status}).`);
  }

  return (await response.json()) as T;
}
