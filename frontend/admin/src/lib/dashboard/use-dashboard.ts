"use client";

import { useEffect, useState } from "react";
import { apiGet } from "@/lib/api/client";
import { endpoints } from "@/lib/api/endpoints";
import { sampleOverview } from "./sample-data";
import type { DashboardOverview } from "./types";

export interface DashboardState {
  data: DashboardOverview;
  /** True while the first request is in flight. */
  loading: boolean;
  /** True when the API could not be read and placeholder figures are shown. */
  usingSampleData: boolean;
}

/**
 * Reads the overview payload from the API, falling back to placeholder figures
 * while `GET /api/admin/dashboard` does not exist yet. The screen always has
 * something to render, and `usingSampleData` lets it say so.
 */
export function useDashboard(): DashboardState {
  const [state, setState] = useState<DashboardState>({
    data: sampleOverview,
    loading: true,
    usingSampleData: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    apiGet<DashboardOverview>(endpoints.dashboard.overview, { signal: controller.signal })
      .then((data) => setState({ data, loading: false, usingSampleData: false }))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setState({ data: sampleOverview, loading: false, usingSampleData: true });
      });

    return () => controller.abort();
  }, []);

  return state;
}
