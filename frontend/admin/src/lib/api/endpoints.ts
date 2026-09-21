/**
 * The single source of truth for every API path in the admin panel.
 *
 * Paths are relative to `API_BASE_URL` from `@/lib/config/env`. No component,
 * hook or page may write a URL or path literal — add it here and import it.
 *
 * Authentication is Better Auth's: it owns everything under `/auth` and is
 * reached through `authClient`, not this registry.
 */
export const endpoints = {
  dashboard: {
    /** Aggregated counters, chart series and panels for the overview screen. */
    overview: "/admin/dashboard",
  },
  users: {
    list: "/users",
  },
  marketplace: {
    posts: "/marketplace-posts",
    pending: "/marketplace-posts/admin/pending",
    approve: (id: string) => `/marketplace-posts/admin/${id}/approve`,
    categories: "/categories/marketplace",
  },
} as const;

export type Endpoints = typeof endpoints;
