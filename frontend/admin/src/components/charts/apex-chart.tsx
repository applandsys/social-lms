"use client";

import { useEffect, useRef } from "react";
import type { ApexOptions } from "apexcharts";

/**
 * Minimal ApexCharts binding.
 *
 * `react-apexcharts` lags behind on React 19 peer ranges, and all we need is
 * mount / update / destroy — so the library is driven directly. ApexCharts
 * touches `window`, hence the dynamic import inside the effect.
 */
export function ApexChart({ options, height }: { options: ApexOptions; height: number }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chartRef = useRef<any>(null);

  useEffect(() => {
    let disposed = false;

    const render = async () => {
      const { default: ApexCharts } = await import("apexcharts");
      if (disposed || !hostRef.current) return;

      if (chartRef.current) {
        chartRef.current.updateOptions(options, true, true);
        return;
      }

      chartRef.current = new ApexCharts(hostRef.current, options);
      await chartRef.current.render();
    };

    void render();

    return () => {
      disposed = true;
    };
  }, [options]);

  // Destroy only on unmount, so option changes animate instead of remounting.
  useEffect(() => {
    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  }, []);

  return <div ref={hostRef} style={{ minHeight: height }} />;
}
