"use client";

import { useMemo, useState } from "react";
import type { ApexOptions } from "apexcharts";
import { Download } from "lucide-react";
import { ApexChart } from "@/components/charts/apex-chart";
import { baseChartOptions, chartColors } from "@/components/charts/chart-theme";
import { Card } from "@/components/ui/card";
import { Segmented } from "@/components/ui/segmented";
import type { RegistrationSeries, SeriesRange } from "@/lib/dashboard/types";

const RANGES = [
  { value: "daily" as const, label: "Daily" },
  { value: "monthly" as const, label: "Monthly" },
  { value: "yearly" as const, label: "Yearly" },
];

const downloadCsv = (range: SeriesRange, series: RegistrationSeries) => {
  const rows = [
    ["Period", "New Users", "Posts"],
    ...series.categories.map((category, index) => [
      category,
      String(series.newUsers[index] ?? 0),
      String(series.posts[index] ?? 0),
    ]),
  ];

  const csv = rows.map((row) => row.join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `registrations-${range}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export function RegistrationsChart({
  data,
}: {
  data: Record<SeriesRange, RegistrationSeries>;
}) {
  const [range, setRange] = useState<SeriesRange>("yearly");
  const series = data[range];

  const options = useMemo<ApexOptions>(
    () => ({
      ...baseChartOptions,
      chart: { ...baseChartOptions.chart, type: "area", height: 300 },
      colors: [chartColors.brand, chartColors.flame],
      stroke: { curve: "smooth", width: 2.5 },
      fill: {
        type: "gradient",
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.28,
          opacityTo: 0.02,
          stops: [0, 90, 100],
        },
      },
      xaxis: { ...baseChartOptions.xaxis, categories: series.categories },
      yaxis: { ...baseChartOptions.yaxis, min: 0, tickAmount: 4 },
      legend: {
        ...baseChartOptions.legend,
        position: "top",
        horizontalAlign: "center",
        markers: { size: 5, strokeWidth: 0, shape: "circle" },
      },
      series: [
        { name: "New Users", data: series.newUsers },
        { name: "Posts", data: series.posts },
      ],
    }),
    [series],
  );

  return (
    <Card>
      <header className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5">
        <h2 className="text-base font-semibold text-ink">User Registrations &amp; Posts</h2>

        <div className="flex items-center gap-1">
          <Segmented
            options={RANGES}
            value={range}
            onChange={setRange}
            ariaLabel="Registration chart range"
          />
          <button
            type="button"
            onClick={() => downloadCsv(range, series)}
            className="rounded-lg p-1.5 text-muted transition-colors hover:bg-subtle hover:text-ink-soft"
            aria-label="Download chart data as CSV"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </header>

      <div className="px-2 pb-4 pt-2">
        <ApexChart options={options} height={300} />
      </div>
    </Card>
  );
}
