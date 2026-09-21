/**
 * The single place this app resolves the API origin.
 *
 * Nothing else may write an API host. `process.env.NEXT_PUBLIC_*` is read
 * literally here so Next.js can inline the values at build time.
 *
 * Historically this repo used two env vars with different shapes —
 * `NEXT_PUBLIC_API_URL` (origin only) and `NEXT_PUBLIC_PATH` (origin + `/api`).
 * Both are accepted so existing deployments keep working, but new code should
 * set `NEXT_PUBLIC_API_URL` and read `API_BASE_URL` from here.
 */
const RAW_API_URL = process.env.NEXT_PUBLIC_API_URL;
const RAW_API_PATH = process.env.NEXT_PUBLIC_PATH;

const stripTrailingSlash = (value: string): string => value.replace(/\/+$/, "");

/** `NEXT_PUBLIC_PATH` already ends in `/api`; reduce it back to a bare origin. */
const originFromApiPath = (value: string): string =>
  stripTrailingSlash(stripTrailingSlash(value).replace(/\/api$/, ""));

const resolveOrigin = (): string => {
  if (RAW_API_URL) return stripTrailingSlash(RAW_API_URL);
  if (RAW_API_PATH) return originFromApiPath(RAW_API_PATH);

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "NEXT_PUBLIC_API_URL is not set. Point it at the API origin, for example https://api.example.com",
    );
  }

  return "http://localhost:8000";
};

/** API origin with no trailing slash, e.g. `http://localhost:8000`. */
export const API_ORIGIN = resolveOrigin();

/**
 * Base every REST path is appended to. The backend mounts its routes under
 * `/api` — there is no version segment in this project.
 */
export const API_BASE_URL = `${API_ORIGIN}/api`;
