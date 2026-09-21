"use client";

import { useMemo, useState } from "react";
import type { ApexOptions } from "apexcharts";
import { ApexChart } from "@/components/charts/apex-chart";
import { baseChartOptions, chartColors } from "@/components/charts/chart-theme";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import type { ContentActivitySeries } from "@/lib/dashboard/types";

type Mode = "grouped" | "stacked";

const MODES = [
  { value: "grouped" as const, label: "Grouped" },
  { value: "stacked" as const, label: "Stacked" },
];

export function ContentActivityChart({ data }: { data: ContentActivitySeries }) {
  const [mode, setMode] = useState<Mode>("stacked");

  const options = useMemo<ApexOptions>(
    () => ({
      ...baseChartOptions,
      chart: {
        ...baseChartOptions.chart,
        type: "bar",
        height: 300,
        stacked: mode === "stacked",
      },
      colors: [chartColors.brand, chartColors.grass],
      plotOptions: {
        bar: {
          columnWidth: mode === "stacked" ? "38%" : "58%",
          borderRadius: 4,
          borderRadiusApplication: "end",
          borderRadiusWhenStacked: "last",
        },
      },
      xaxis: { ...baseChartOptions.xaxis, categories: data.categories },
      yaxis: { ...baseChartOptions.yaxis, min: 0, tickAmount: 6 },
      legend: {
        ...baseChartOptions.legend,
        position: "bottom",
        horizontalAlign: "center",
        markers: { size: 5, strokeWidth: 0, shape: "square" },
      },
      series: [
        { name: "Comments", data: data.comments },
        { name: "Reactions", data: data.reactions },
      ],
    }),
    [data, mode],
  );

  return (
    <Card>
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5">
        <h2 className="text-base font-semibold text-ink">Content Activity (Comments &amp; Likes)</h2>
        <Segmented
          options={MODES}
          value={mode}
          onChange={setMode}
          ariaLabel="Content activity display mode"
        />
      </header>

      <div className="px-2 pb-4 pt-2">
        <ApexChart options={options} height={300} />
      </div>
    </Card>
  );
}
